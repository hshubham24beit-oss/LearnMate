import { GoogleGenerativeAI } from '@google/generative-ai'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
// Use a broadly available model. Can be overridden via env if needed.
const MODEL_NAME = import.meta.env.VITE_GEMINI_MODEL || 'gemini-flash-latest'
const MODEL_FALLBACKS = ['gemini-flash-lite-latest', 'gemini-3-flash-preview']

function getModel(modelName) {
  if (!API_KEY) return null
  const genAI = new GoogleGenerativeAI(API_KEY)
  return genAI.getGenerativeModel({ model: modelName })
}

export function isGeminiConfigured() {
  return Boolean(API_KEY && API_KEY.trim() && API_KEY !== 'your_gemini_api_key_here')
}

function ensureConfigured() {
  if (!isGeminiConfigured()) {
    const err = new Error('MISSING_API_KEY')
    err.code = 'MISSING_API_KEY'
    throw err
  }
}

async function generateWithFallback(prompt) {
  const candidates = [...new Set([MODEL_NAME, ...MODEL_FALLBACKS].filter(Boolean))]
  let lastErr
  for (const name of candidates) {
    try {
      const model = getModel(name)
      const result = await model.generateContent(prompt)
      return result
    } catch (e) {
      lastErr = e
      const msg = String(e?.message || '').toLowerCase()
      // Fallback only for model availability / transient overload issues.
      const shouldFallback =
        msg.includes('404') ||
        msg.includes('503') ||
        msg.includes('not found') ||
        msg.includes('no longer available') ||
        msg.includes('high demand') ||
        msg.includes('unavailable')
      if (!shouldFallback) throw e
    }
  }
  throw lastErr
}

export async function askTutor({ question, topicName }) {
  ensureConfigured()

  const prompt = `You are LearnMate AI, a friendly tutor for college students learning Machine Learning.
The student is studying the topic: "${topicName || 'Machine Learning'}".

Student question: ${question}

Instructions:
- Explain in simple, beginner-friendly language.
- Use short paragraphs and bullet points when helpful.
- If useful, give a small real-world example.
- If the question asks for differences, show a clear comparison.
- If the question asks for steps, explain step by step.
- Keep the answer accurate but easy to understand.
- Do not mention that you are an AI model unless asked.`

  const result = await generateWithFallback(prompt)
  const text = result?.response?.text?.()
  if (!text || !text.trim()) {
    throw new Error('The AI returned an empty response. Please try again.')
  }
  return text.trim()
}

function extractJson(text) {
  // Try to pull JSON out of a fenced code block or raw text.
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const candidate = fenced ? fenced[1].trim() : text.trim()
  // Find the first [ ... ] or { ... }
  const arrayMatch = candidate.match(/\[[\s\S]*\]/)
  if (arrayMatch) return arrayMatch[0]
  const objMatch = candidate.match(/\{[\s\S]*\}/)
  if (objMatch) return objMatch[0]
  return candidate
}

function validateQuestions(raw, count) {
  if (!Array.isArray(raw)) throw new Error('AI response was not a list of questions.')

  const cleaned = raw.slice(0, count).map((q, index) => {
    const question = typeof q.question === 'string' ? q.question.trim() : ''
    const options = Array.isArray(q.options) ? q.options.map((o) => String(o).trim()) : []
    const answer = Number(q.answer)
    const explanation = typeof q.explanation === 'string' ? q.explanation.trim() : 'No explanation provided.'

    if (!question) throw new Error(`Question ${index + 1} is missing text.`)
    if (options.length !== 4 || options.some((o) => !o)) {
      throw new Error(`Question ${index + 1} must have exactly 4 answer options.`)
    }
    if (!Number.isInteger(answer) || answer < 0 || answer > 3) {
      throw new Error(`Question ${index + 1} has an invalid answer index.`)
    }

    return { question, options, answer, explanation }
  })

  if (cleaned.length < Math.min(3, count)) {
    throw new Error('The AI did not return enough valid questions. Please try again.')
  }
  return cleaned
}

export async function generateQuestions({ topicName, difficulty, count = 5 }) {
  ensureConfigured()

  const prompt = `You are creating a practice quiz for a college student learning Machine Learning.

Topic: "${topicName}"
Difficulty: "${difficulty}" (Easy = basic definitions, Medium = understanding and application, Hard = tricky scenarios and deeper reasoning)
Number of questions: ${count}

Return ONLY valid JSON (no markdown, no extra text) in this exact format:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "answer": 0,
    "explanation": "Short explanation of why this answer is correct."
  }
]

Rules:
- "answer" is the zero-based index of the correct option (0, 1, 2, or 3).
- Provide exactly 4 options per question.
- Make questions clear, accurate, and beginner-friendly.
- Do not repeat questions.
- Keep explanations short and helpful.`

  const result = await generateWithFallback(prompt)
  const text = result?.response?.text?.()
  if (!text || !text.trim()) {
    throw new Error('The AI returned an empty response. Please try again.')
  }

  let parsed
  try {
    parsed = JSON.parse(extractJson(text))
  } catch {
    throw new Error('The AI returned a response that could not be read as questions. Please try again.')
  }

  return validateQuestions(parsed, count)
}

export function getGeminiErrorMessage(error) {
  if (!error) return 'Something went wrong. Please try again.'
  if (error.code === 'MISSING_API_KEY' || error.message === 'MISSING_API_KEY') {
    return 'Gemini API key is not configured. Add your key to a local .env file (see .env.example) and restart the app.'
  }
  const msg = String(error.message || '')
  const lower = msg.toLowerCase()
  if (lower.includes('api key not valid') || lower.includes('api_key_invalid') || lower.includes('invalid api key')) {
    return 'The Gemini API key appears to be invalid. Please check your VITE_GEMINI_API_KEY in .env.'
  }
  if (lower.includes('quota') || lower.includes('rate limit') || lower.includes('rate-limit') || lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('too many requests')) {
    return 'The Gemini API quota/rate limit was reached. Please wait a moment and try again.'
  }
  if (lower.includes('503') || lower.includes('high demand') || lower.includes('overloaded') || lower.includes('unavailable')) {
    return 'The Gemini model is temporarily busy (high demand). Please try again in a moment.'
  }
  if (lower.includes('404') || lower.includes('not found') || lower.includes('no longer available')) {
    return 'The configured Gemini model is unavailable for this API key. Please use a valid Gemini API key from Google AI Studio and try again.'
  }
  if (lower.includes('network') || lower.includes('failed to fetch')) {
    return 'Network error while contacting the AI service. Check your internet connection and try again.'
  }
  return msg || 'Something went wrong while contacting the AI service. Please try again.'
}

// Predefined sample explanations used when the AI is unavailable.
export const SAMPLE_EXPLANATIONS = {
  'intro-ml': {
    title: 'Introduction to Machine Learning (Sample Explanation)',
    content: `**What is Machine Learning?**
Machine learning (ML) is a way of teaching computers to learn from data instead of giving them step-by-step rules for every situation.

**Simple example:**
If you want to detect spam emails, you could write rules like "if the email contains 'free money', mark as spam." But spammers change their words. With ML, you show the computer many examples of spam and non-spam emails, and it learns the patterns on its own.

**How it works (step by step):**
1. Collect data (examples).
2. Choose an algorithm (a learning method).
3. Train the model on the data.
4. Test the model on new data.
5. Use the model to make predictions.

**Real-world uses:** movie recommendations, voice assistants, fraud detection, and medical image analysis.`,
  },
  supervised: {
    title: 'Supervised Learning (Sample Explanation)',
    content: `**What is Supervised Learning?**
Supervised learning is a type of machine learning where the model learns from labeled data. "Labeled" means each example comes with the correct answer.

**Simple example:**
Imagine teaching a child to recognize fruits. You show an apple and say "apple", show a banana and say "banana". After enough examples, the child can identify new fruits. Supervised learning works the same way.

**Two main types:**
- **Classification:** predicts a category (spam or not spam).
- **Regression:** predicts a number (house price).

**Real-world uses:** email spam filtering, credit scoring, disease prediction.`,
  },
  unsupervised: {
    title: 'Unsupervised Learning (Sample Explanation)',
    content: `**What is Unsupervised Learning?**
Unsupervised learning works with data that has no labels. The model tries to find patterns or groups on its own.

**Simple example:**
A store has data about customer purchases but no categories. An unsupervised algorithm can group similar customers together (for example, budget shoppers and premium shoppers).

**Common tasks:**
- **Clustering:** grouping similar items (K-Means).
- **Dimensionality reduction:** simplifying data while keeping important information.

**Real-world uses:** customer segmentation, topic discovery, anomaly detection.`,
  },
  regression: {
    title: 'Regression (Sample Explanation)',
    content: `**What is Regression?**
Regression is a supervised learning technique used to predict a continuous number.

**Simple example:**
Predicting a house price based on its size. If bigger houses usually cost more, the model learns that relationship and can estimate the price of a new house.

**Key idea:**
Simple linear regression fits a straight line through data points to show the relationship between input (size) and output (price).

**Common metrics:** Mean Absolute Error (MAE), Mean Squared Error (MSE).

**Real-world uses:** price prediction, sales forecasting, temperature prediction.`,
  },
  classification: {
    title: 'Classification (Sample Explanation)',
    content: `**What is Classification?**
Classification is a supervised learning technique that assigns inputs to categories.

**Simple example:**
An email is classified as either "spam" or "not spam". The model learns from past labeled emails.

**Types:**
- **Binary classification:** two classes (yes/no).
- **Multi-class classification:** more than two classes (cat/dog/bird).

**Common algorithms:** Logistic Regression, Decision Trees, K-Nearest Neighbors.

**Real-world uses:** spam detection, disease diagnosis, image recognition.`,
  },
  overfitting: {
    title: 'Overfitting and Underfitting (Sample Explanation)',
    content: `**Overfitting**
Overfitting happens when a model learns the training data too well, including noise. It performs great on training data but poorly on new data.
*Example:* Memorizing exam answers instead of understanding the subject.

**Underfitting**
Underfitting happens when a model is too simple to learn the real pattern. It performs poorly on both training and new data.
*Example:* Studying too little and missing the main concepts.

**The goal: Good generalization**
We want a model that learns the real pattern and works well on new, unseen data.

**How to reduce overfitting:** use more data, simplify the model, use regularization, or use cross-validation.`,
  },
}
