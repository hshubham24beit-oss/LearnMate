import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Layout from '../components/Layout'
import LoadingSpinner from '../components/LoadingSpinner'
import StatusPill from '../components/StatusPill'
import { IconSparkles, IconInfo } from '../components/Icons'
import { TOPICS, getTopicById } from '../data/topics'
import { getQuestionsByTopic } from '../data/questions'
import { generateQuestions, getGeminiErrorMessage, isGeminiConfigured } from '../utils/gemini'

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

function shuffle(array) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function QuestionGenerator() {
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topic') || TOPICS[0].id
  const initialDifficulty = DIFFICULTIES.includes(searchParams.get('difficulty'))
    ? searchParams.get('difficulty')
    : 'Easy'

  const [topicId, setTopicId] = useState(getTopicById(initialTopic) ? initialTopic : TOPICS[0].id)
  const [difficulty, setDifficulty] = useState(initialDifficulty)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [source, setSource] = useState('') // 'ai' | 'sample'

  const topic = getTopicById(topicId)
  const configured = isGeminiConfigured()

  const score = useMemo(() => {
    if (!submitted) return null
    let correct = 0
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct += 1
    })
    return { correct, total: questions.length, percentage: Math.round((correct / questions.length) * 100) }
  }, [submitted, questions, answers])

  function loadSampleQuestions() {
    const bank = getQuestionsByTopic(topicId)
    const picked = shuffle(bank).slice(0, 5).map((q) => ({
      question: q.question,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
    }))
    setQuestions(picked)
    setAnswers({})
    setSubmitted(false)
    setSource('sample')
  }

  async function handleGenerate(e) {
    e.preventDefault()
    setError('')
    setNotice('')
    setLoading(true)
    setQuestions([])
    setAnswers({})
    setSubmitted(false)
    setSource('')

    if (!configured) {
      // Graceful fallback
      loadSampleQuestions()
      setNotice('Gemini API key is not configured, so sample questions from the local question bank were loaded instead. Add VITE_GEMINI_API_KEY to a local .env file to generate new AI questions.')
      setLoading(false)
      return
    }

    try {
      const generated = await generateQuestions({
        topicName: topic?.name || topicId,
        difficulty,
        count: 5,
      })
      setQuestions(generated)
      setSource('ai')
    } catch (err) {
      setError(getGeminiErrorMessage(err))
      // Offer fallback
      loadSampleQuestions()
      setNotice('AI generation failed, so sample questions were loaded instead. You can try generating again.')
      setSource('sample')
    } finally {
      setLoading(false)
    }
  }

  function handleSelect(questionIndex, optionIndex) {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }))
  }

  function handleSubmit() {
    const unanswered = questions.findIndex((_, i) => answers[i] === undefined)
    if (unanswered !== -1) {
      setError(`Please answer all questions before submitting. Question ${unanswered + 1} is unanswered.`)
      return
    }
    setError('')
    setSubmitted(true)
  }

  function handleReset() {
    setAnswers({})
    setSubmitted(false)
    setError('')
  }

  return (
    <Layout
      title="AI Question Generator"
      subtitle="Generate practice questions by topic and difficulty."
    >
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">Generate practice questions</h2>
            <p className="mt-1 text-sm text-gray-600">
              Choose a topic and difficulty level. Gemini AI will generate 5 MCQs for practice.
            </p>

            <form onSubmit={handleGenerate} className="mt-5 space-y-4">
              <div>
                <label htmlFor="gen-topic" className="block text-sm font-medium text-gray-700">Topic</label>
                <select
                  id="gen-topic"
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm outline-none ring-purple-300 focus:ring-2"
                >
                  {TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="gen-difficulty" className="block text-sm font-medium text-gray-700">Difficulty</label>
                <select
                  id="gen-difficulty"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm outline-none ring-purple-300 focus:ring-2"
                >
                  {DIFFICULTIES.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <IconSparkles width={16} height={16} />
                {loading ? 'Generating...' : 'Generate 5 Questions'}
              </button>
            </form>
          </div>

          <div className={`rounded-2xl border p-5 shadow-sm ${configured ? 'border-emerald-100 bg-emerald-50/50' : 'border-amber-200 bg-amber-50'}`}>
            <div className="flex items-start gap-3">
              <div className={configured ? 'text-emerald-700' : 'text-amber-700'}>
                <IconInfo width={18} height={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {configured ? 'Gemini AI is configured' : 'No API key detected'}
                </p>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  {configured
                    ? 'Questions will be generated using Gemini and validated before display.'
                    : 'Without an API key, the generator will load sample questions from the local question bank so you can still practice.'}
                </p>
              </div>
            </div>
          </div>

          {submitted && score && (
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-gray-500">Practice result</p>
              <p className="mt-2 text-4xl font-bold text-gray-900">{score.percentage}%</p>
              <p className="mt-1 text-sm text-gray-600">{score.correct} out of {score.total} correct</p>
              <div className="mt-3">
                <StatusPill color={score.percentage >= 80 ? 'green' : score.percentage >= 60 ? 'amber' : 'red'}>
                  {score.percentage >= 80 ? 'Good understanding' : score.percentage >= 60 ? 'Needs more practice' : 'Needs focused learning'}
                </StatusPill>
              </div>
              <button
                onClick={handleReset}
                className="mt-5 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Try these questions again
              </button>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Practice questions</h2>
              <p className="mt-1 text-sm text-gray-500">
                {topic?.name} {questions.length > 0 ? `· ${difficulty} · ${questions.length} questions` : ''}
              </p>
            </div>
            {source && (
              <StatusPill color={source === 'ai' ? 'purple' : 'amber'}>
                {source === 'ai' ? 'AI generated' : 'Sample questions'}
              </StatusPill>
            )}
          </div>

          {notice && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              {notice}
            </div>
          )}
          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          {loading && (
            <div className="mt-8 flex justify-center py-10">
              <LoadingSpinner label="Generating questions..." />
            </div>
          )}

          {!loading && questions.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-purple-200 bg-purple-50/40 p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                <IconSparkles width={22} height={22} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">No questions generated yet</h3>
              <p className="mt-2 text-sm text-gray-600">
                Pick a topic and difficulty, then click "Generate 5 Questions".
              </p>
            </div>
          )}

          {!loading && questions.length > 0 && (
            <div className="mt-6 space-y-6">
              {questions.map((q, qIndex) => (
                <div key={qIndex} className="rounded-xl border border-gray-100 p-5">
                  <p className="font-medium text-gray-900">
                    {qIndex + 1}. {q.question}
                  </p>
                  <div className="mt-4 space-y-2">
                    {q.options.map((option, optIndex) => {
                      const isSelected = answers[qIndex] === optIndex
                      const isCorrect = q.answer === optIndex
                      let cls = 'border-gray-200 bg-white hover:border-purple-200 hover:bg-purple-50/40'
                      if (submitted) {
                        if (isCorrect) cls = 'border-emerald-300 bg-emerald-50'
                        else if (isSelected) cls = 'border-rose-300 bg-rose-50'
                        else cls = 'border-gray-200 bg-white'
                      } else if (isSelected) {
                        cls = 'border-purple-400 bg-purple-50 ring-1 ring-purple-300'
                      }

                      return (
                        <button
                          key={optIndex}
                          type="button"
                          onClick={() => handleSelect(qIndex, optIndex)}
                          disabled={submitted}
                          className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${cls} ${submitted ? 'cursor-default' : ''}`}
                        >
                          <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${isSelected && !submitted ? 'border-purple-600 bg-purple-600 text-white' : 'border-gray-300 bg-white text-gray-600'}`}>
                            {String.fromCharCode(65 + optIndex)}
                          </span>
                          <span className="text-gray-700">
                            {option}
                            {submitted && isCorrect && <span className="ml-2 text-xs font-semibold text-emerald-700">(Correct)</span>}
                            {submitted && isSelected && !isCorrect && <span className="ml-2 text-xs font-semibold text-rose-700">(Your answer)</span>}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  {submitted && (
                    <div className="mt-4 rounded-lg bg-purple-50 px-4 py-3 text-sm text-gray-700">
                      <span className="font-semibold text-gray-900">Explanation:</span> {q.explanation}
                    </div>
                  )}
                </div>
              ))}

              {!submitted && (
                <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-5">
                  <p className="mr-auto text-sm text-gray-500">{Object.keys(answers).length} of {questions.length} answered</p>
                  <button
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                  >
                    Check Answers
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
