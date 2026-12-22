# LearnMate AI – Personalized Learning and Assessment Platform

LearnMate AI is a beginner-friendly, AI-powered web application that helps students identify weak Machine Learning topics, get personalized study recommendations, understand concepts with an AI tutor, generate practice questions, and track learning progress.

This project was built as an **Artificial Intelligence capstone project** aligned with **United Nations Sustainable Development Goal 4 (SDG 4): Quality Education**.

## Project Objective

LearnMate AI supports students by helping them:

- Identify weak academic topics through diagnostic quizzes
- Get personalized learning recommendations based on performance
- Understand difficult concepts using an AI learning assistant
- Generate practice questions by topic and difficulty
- Track learning progress over time

## Key Features

- **Homepage** with project overview and learning workflow
- **Student Dashboard** with learning stats and charts
- **Subject & Topic Selection** (Machine Learning, 6 topics)
- **Diagnostic Assessment Quiz** (5 MCQs per topic)
- **Personalized Recommendations** using transparent rule-based logic
- **AI Learning Assistant** powered by Google Gemini (with graceful fallback)
- **AI Question Generator** (topic + difficulty, 5 MCQs) with response validation
- **Progress Tracking** with quiz history and Recharts visualizations
- **LocalStorage persistence** so progress remains after refresh

## Personalization Logic (Rule-Based)

LearnMate AI uses a simple, transparent **rule-based recommendation system** (not a trained machine learning model):

- **80–100%**: Good understanding
- **60–79%**: Needs more practice
- **Below 60%**: Needs focused learning

Based on this, the app recommends which topics to study next.

## Tech Stack

- **React.js** (Vite)
- **Tailwind CSS**
- **JavaScript**
- **Google Gemini API** (`@google/generative-ai`)
- **React Router** (navigation)
- **Recharts** (charts)
- **LocalStorage** (progress persistence)

No backend, database, or complex server setup is required.

## Project Structure

```text
learnmate-ai/
  public/
  src/
    components/      # Reusable UI components (layout, sidebar, cards, icons)
    data/            # Topics and sample question bank
    pages/           # App pages (Home, Dashboard, Quiz, Tutor, etc.)
    utils/           # LocalStorage, recommendations, Gemini API helpers
    App.jsx
    main.jsx
    index.css
  .env.example
  .gitignore
  package.json
  README.md
```

## Getting Started (Run Locally)

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18+ recommended)
- npm (comes with Node.js)

### 1. Install dependencies

```bash
npm install
```

### 2. (Optional but recommended) Configure Gemini API key

The app works without an API key (sample questions and sample explanations are included).  
To enable live AI tutor and AI question generation:

1. Create a `.env` file in the project root (same folder as `package.json`)
2. Copy the contents of `.env.example`
3. Add your Gemini API key:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

You can get an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

> **Important:** Never commit your `.env` file or API key to GitHub. The `.gitignore` is configured to exclude `.env` files.

### 3. Start the development server

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### 4. Build for production (optional)

```bash
npm run build
npm run preview
```

## How to Use (Demo Workflow)

1. Open the homepage and click **Get Started**
2. Go to the **Dashboard** and enter your name
3. Open **Subjects** and select **Machine Learning**
4. Take a **diagnostic quiz** for a topic
5. View your score and topic-wise performance
6. Check **Recommendations** to see strong/weak topics and what to study next
7. Use the **AI Tutor** to ask for explanations/examples
8. Use **Practice Questions** to generate more MCQs
9. Take another quiz and watch the **Dashboard/Progress** update

## Machine Learning Topics Included

1. Introduction to Machine Learning
2. Supervised Learning
3. Unsupervised Learning
4. Regression
5. Classification
6. Overfitting and Underfitting

## Notes

- Progress is saved in your browser using **LocalStorage**.
- If the Gemini API key is missing or the API fails, the app shows a clear message and uses local sample content/questions where appropriate.
- This is a functional prototype designed for demonstration and learning.

## License

This project is created for educational/capstone demonstration purposes.
