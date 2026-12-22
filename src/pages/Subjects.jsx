import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import StatusPill from '../components/StatusPill'
import { IconArrowRight, IconBook, IconChat } from '../components/Icons'
import { TOPICS } from '../data/topics'
import { getTopicScores } from '../utils/storage'
import { getStatusForScore } from '../utils/recommendations'

const topicIcons = {
  'intro-ml': '🧠',
  supervised: '🎯',
  unsupervised: '🔍',
  regression: '📈',
  classification: '🗂️',
  overfitting: '⚖️',
}

export default function Subjects() {
  const topicScores = getTopicScores()

  return (
    <Layout
      title="Subject: Machine Learning"
      subtitle="Choose a topic to assess your understanding and start learning."
    >
      <div className="mb-6 rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-600 to-violet-500 p-6 text-white shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-purple-100">Currently available subject</p>
            <h2 className="mt-1 text-2xl font-bold">Machine Learning</h2>
            <p className="mt-2 max-w-2xl text-sm text-purple-100">
              Learn the core ideas behind machine learning, from basic concepts to common problems like
              regression, classification, and model generalization.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
            <p className="text-2xl font-bold">{TOPICS.length}</p>
            <p className="text-sm text-purple-100">Topics available</p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {TOPICS.map((topic, index) => {
          const score = topicScores[topic.id]
          const status = score ? getStatusForScore(score.latestPercentage) : null
          return (
            <div
              key={topic.id}
              className="flex h-full flex-col rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 text-2xl">
                  <span aria-hidden="true">{topicIcons[topic.id] || '📘'}</span>
                </div>
                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-700">
                  Topic {index + 1}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold text-gray-900">{topic.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">{topic.description}</p>

              <div className="mt-4 flex min-h-7 items-center gap-2">
                {status ? (
                  <>
                    <StatusPill color={status.color}>{status.label}</StatusPill>
                    <span className="text-xs text-gray-500">Latest: {score.latestPercentage}%</span>
                  </>
                ) : (
                  <span className="text-xs text-gray-500">Not attempted yet</span>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={`/quiz?topic=${topic.id}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                >
                  Start Learning
                  <IconArrowRight width={16} height={16} />
                </Link>
                <Link
                  to={`/tutor?topic=${topic.id}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-semibold text-purple-700 hover:bg-purple-50"
                >
                  <IconChat width={16} height={16} />
                  Ask AI Tutor
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
              <IconBook width={20} height={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Not sure where to start?</h3>
              <p className="mt-1 text-sm text-gray-600">
                Begin with "Introduction to Machine Learning" and take the diagnostic quiz. LearnMate AI will recommend what to study next.
              </p>
            </div>
          </div>
          <Link
            to="/quiz?topic=intro-ml"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-purple-200 bg-purple-50 px-4 py-2.5 text-sm font-semibold text-purple-700 hover:bg-purple-100"
          >
            Start with Intro to ML
            <IconArrowRight width={16} height={16} />
          </Link>
        </div>
      </div>
    </Layout>
  )
}
