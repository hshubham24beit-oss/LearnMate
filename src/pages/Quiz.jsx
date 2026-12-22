import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Layout from '../components/Layout'
import StatusPill from '../components/StatusPill'
import { IconArrowLeft, IconArrowRight, IconCheck } from '../components/Icons'
import { TOPICS, getTopicById } from '../data/topics'
import { getQuestionsByTopic } from '../data/questions'
import { saveQuizResult } from '../utils/storage'
import { getStatusForScore } from '../utils/recommendations'

export default function Quiz() {
  const [searchParams, setSearchParams] = useSearchParams()
  const topicParam = searchParams.get('topic') || ''
  return <QuizInner key={topicParam} topicParam={topicParam} setSearchParams={setSearchParams} />
}

function QuizInner({ topicParam, setSearchParams }) {
  const activeTopic = getTopicById(topicParam) || null

  const [selectedTopicId, setSelectedTopicId] = useState(topicParam || TOPICS[0].id)
  const [started, setStarted] = useState(Boolean(activeTopic))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({}) // questionId -> optionIndex
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState(null)

  const topic = activeTopic || getTopicById(selectedTopicId)
  const questions = useMemo(() => (topic ? getQuestionsByTopic(topic.id) : []), [topic])

  function handleStart(e) {
    e.preventDefault()
    if (!selectedTopicId) return
    setSearchParams({ topic: selectedTopicId })
    setStarted(true)
    setCurrentIndex(0)
    setAnswers({})
    setSubmitted(false)
    setResult(null)
  }

  function handleSelect(questionId, optionIndex) {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }))
  }

  function handleNext() {
    setCurrentIndex((i) => Math.min(i + 1, questions.length - 1))
  }

  function handlePrev() {
    setCurrentIndex((i) => Math.max(i - 1, 0))
  }

  function handleSubmit() {
    // ensure all answered
    const unanswered = questions.filter((q) => answers[q.id] === undefined)
    if (unanswered.length > 0) {
      // jump to first unanswered
      const firstUnansweredIndex = questions.findIndex((q) => answers[q.id] === undefined)
      setCurrentIndex(firstUnansweredIndex)
      return
    }

    let score = 0
    const answerDetails = questions.map((q) => {
      const selected = answers[q.id]
      const correct = selected === q.answer
      if (correct) score += 1
      return {
        questionId: q.id,
        question: q.question,
        options: q.options,
        selected,
        correctAnswer: q.answer,
        isCorrect: correct,
        explanation: q.explanation,
      }
    })

    const percentage = Math.round((score / questions.length) * 100)
    const status = getStatusForScore(percentage)

    const saved = saveQuizResult({
      topicId: topic.id,
      topicName: topic.name,
      score,
      total: questions.length,
      percentage,
      level: status.level,
      source: 'assessment',
      answers: answerDetails,
    })

    setResult({ ...saved, status, answerDetails })
    setSubmitted(true)
  }

  function handleRetake() {
    setCurrentIndex(0)
    setAnswers({})
    setSubmitted(false)
    setResult(null)
  }

  // Topic selection screen
  if (!started || !topic) {
    return (
      <Layout
        title="Assessment Quiz"
        subtitle="Test your understanding and get personalized recommendations."
      >
        <div className="mx-auto max-w-3xl rounded-2xl border border-purple-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold text-gray-900">Choose a topic to assess</h2>
          <p className="mt-2 text-sm text-gray-600">
            Each quiz has 5 multiple-choice questions. Your score will be used to personalize your learning path.
          </p>

          <form onSubmit={handleStart} className="mt-6 space-y-4">
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-gray-700">
                Topic
              </label>
              <select
                id="topic"
                value={selectedTopicId}
                onChange={(e) => setSelectedTopicId(e.target.value)}
                className="mt-2 w-full rounded-xl border border-purple-200 bg-white px-4 py-3 text-sm outline-none ring-purple-300 focus:ring-2"
              >
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-xl bg-purple-50 p-4 text-sm text-purple-800">
              <p className="font-medium">What to expect</p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-purple-700">
                <li>5 questions, one at a time</li>
                <li>4 options per question</li>
                <li>Instant score and topic-wise feedback</li>
                <li>Personalized recommendations after you finish</li>
              </ul>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
            >
              Start Quiz
              <IconArrowRight width={16} height={16} />
            </button>
          </form>
        </div>
      </Layout>
    )
  }

  // Result screen
  if (submitted && result) {
    const status = result.status
    return (
      <Layout
        title="Quiz Results"
        subtitle={`Topic: ${topic.name}`}
      >
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm xl:col-span-1">
            <p className="text-sm font-medium text-gray-500">Your score</p>
            <div className="mt-4 flex items-end gap-2">
              <span className="text-5xl font-bold text-gray-900">{result.percentage}%</span>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              You answered <span className="font-semibold text-gray-900">{result.score}</span> out of{' '}
              <span className="font-semibold text-gray-900">{result.total}</span> questions correctly.
            </p>

            <div className="mt-4">
              <StatusPill color={status.color}>{status.label}</StatusPill>
            </div>

            <div className="mt-6 rounded-xl bg-purple-50 p-4">
              <p className="text-sm font-semibold text-gray-900">What this means</p>
              <p className="mt-2 text-sm leading-6 text-gray-600">{status.message}</p>
              <p className="mt-3 text-sm leading-6 text-purple-800">
                <span className="font-medium">Next step:</span> {status.action}
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                to={`/recommendations`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-700"
              >
                View Recommendations
                <IconArrowRight width={16} height={16} />
              </Link>
              <Link
                to={`/tutor?topic=${topic.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-3 text-sm font-semibold text-purple-700 hover:bg-purple-50"
              >
                Study with AI Tutor
              </Link>
              <button
                onClick={handleRetake}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Retake Quiz
              </button>
              <Link
                to="/dashboard"
                className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-gray-600 hover:text-purple-700"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm xl:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900">Answer review</h2>
            <p className="mt-1 text-sm text-gray-500">See which questions you got right and learn from the explanations.</p>

            <div className="mt-6 space-y-5">
              {result.answerDetails.map((a, idx) => (
                <div key={a.questionId} className="rounded-xl border border-gray-100 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {idx + 1}. {a.question}
                    </p>
                    <StatusPill color={a.isCorrect ? 'green' : 'red'}>
                      {a.isCorrect ? 'Correct' : 'Incorrect'}
                    </StatusPill>
                  </div>
                  <div className="mt-3 space-y-2">
                    {a.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === a.correctAnswer
                      const isSelected = optIdx === a.selected
                      let cls = 'border-gray-200 bg-white'
                      if (isCorrect) cls = 'border-emerald-300 bg-emerald-50'
                      if (isSelected && !isCorrect) cls = 'border-rose-300 bg-rose-50'
                      return (
                        <div key={optIdx} className={`rounded-lg border px-3 py-2 text-sm ${cls}`}>
                          <span className="font-medium text-gray-700">{String.fromCharCode(65 + optIdx)}.</span>{' '}
                          <span className="text-gray-700">{opt}</span>
                          {isCorrect && <span className="ml-2 text-xs font-semibold text-emerald-700">(Correct answer)</span>}
                          {isSelected && !isCorrect && <span className="ml-2 text-xs font-semibold text-rose-700">(Your answer)</span>}
                        </div>
                      )
                    })}
                  </div>
                  <p className="mt-3 text-sm text-gray-600">
                    <span className="font-medium text-gray-800">Explanation:</span> {a.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  // Quiz in progress
  const question = questions[currentIndex]
  const total = questions.length
  const selected = question ? answers[question.id] : undefined
  const answeredCount = Object.keys(answers).length
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100)

  return (
    <Layout
      title="Assessment Quiz"
      subtitle={`Topic: ${topic.name}`}
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Link to="/subjects" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-purple-700">
            <IconArrowLeft width={16} height={16} />
            Back to subjects
          </Link>
          <p className="text-sm text-gray-500">
            Question <span className="font-semibold text-gray-800">{currentIndex + 1}</span> of {total}
          </p>
        </div>

        <div className="mb-6 h-2.5 overflow-hidden rounded-full bg-purple-100">
          <div
            className="h-full rounded-full bg-purple-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">{topic.name}</p>
          <h2 className="mt-3 text-xl font-semibold leading-8 text-gray-900">
            {question.question}
          </h2>

          <div className="mt-6 space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selected === index
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSelect(question.id, index)}
                  className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition ${
                    isSelected
                      ? 'border-purple-400 bg-purple-50 ring-1 ring-purple-300'
                      : 'border-gray-200 bg-white hover:border-purple-200 hover:bg-purple-50/40'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      isSelected
                        ? 'border-purple-600 bg-purple-600 text-white'
                        : 'border-gray-300 bg-white text-gray-600'
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="text-sm leading-6 text-gray-700">{option}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">
              {answeredCount} of {total} answered
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <IconArrowLeft width={16} height={16} />
                Previous
              </button>

              {currentIndex < total - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                >
                  Next
                  <IconArrowRight width={16} height={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                >
                  Submit Quiz
                  <IconCheck width={16} height={16} />
                </button>
              )}
            </div>
          </div>

          {currentIndex === total - 1 && answeredCount < total && (
            <p className="mt-4 text-sm text-amber-700">
              Please answer all questions before submitting. You can use Previous to review.
            </p>
          )}
        </div>
      </div>
    </Layout>
  )
}
