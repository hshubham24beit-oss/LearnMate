import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import StatusPill from '../components/StatusPill'
import { IconArrowRight, IconTarget, IconSparkles, IconChat } from '../components/Icons'
import { getOverallStats } from '../utils/storage'
import { buildRecommendations } from '../utils/recommendations'
import { TOPICS } from '../data/topics'

function TopicCard({ topic, actionLink, actionLabel }) {
  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-gray-900">{topic.name}</h3>
          <p className="mt-1 text-sm text-gray-500">
            {topic.latestPercentage !== null && topic.latestPercentage !== undefined
              ? `Latest score: ${topic.latestPercentage}%${topic.averagePercentage ? ` · Average: ${topic.averagePercentage}%` : ''}`
              : 'No quiz attempted yet'}
          </p>
        </div>
        <StatusPill color={topic.status.color}>{topic.status.label}</StatusPill>
      </div>
      <p className="mt-3 text-sm leading-6 text-gray-600">{topic.status.message}</p>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        <span className="font-medium text-gray-800">Suggested action:</span> {topic.status.action}
      </p>
      {actionLink && (
        <Link
          to={actionLink}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-purple-700 hover:text-purple-800"
        >
          {actionLabel}
          <IconArrowRight width={14} height={14} />
        </Link>
      )}
    </div>
  )
}

export default function Recommendations() {
  const stats = useMemo(() => getOverallStats(), [])
  const rec = useMemo(() => buildRecommendations(stats.topicScores), [stats])

  const hasAny = stats.totalQuizzes > 0

  return (
    <Layout
      title="Personalized Recommendations"
      subtitle="See your strong and weak areas and what to study next."
    >
      <div className="mb-6 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
                <IconTarget width={18} height={18} />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">How recommendations are generated</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              LearnMate AI uses a simple, transparent <span className="font-medium text-gray-800">rule-based system</span> (not a trained machine learning model)
              to analyze your quiz scores and suggest what to study next.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <StatusPill color="green">80–100%: Good understanding</StatusPill>
              <StatusPill color="amber">60–79%: Needs more practice</StatusPill>
              <StatusPill color="red">Below 60%: Needs focused learning</StatusPill>
            </div>
          </div>
          <div className="rounded-2xl bg-purple-50 px-5 py-4">
            <p className="text-sm text-gray-500">Topics assessed</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{stats.topicsCompleted}/{TOPICS.length}</p>
          </div>
        </div>
      </div>

      {!hasAny && (
        <div className="mb-6 rounded-2xl border border-dashed border-purple-300 bg-purple-50/50 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700">
            <IconSparkles width={22} height={22} />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">No quiz results yet</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
            Take a diagnostic quiz first. Once you do, LearnMate AI will identify your strong and weak topics and recommend what to study next.
          </p>
          <Link
            to="/subjects"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
          >
            Go to Subjects
            <IconArrowRight width={16} height={16} />
          </Link>
        </div>
      )}

      {/* Next step */}
      <div className="mb-6 rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-600 to-violet-500 p-6 text-white shadow-sm">
        <p className="text-sm font-medium text-purple-100">Suggested next learning activity</p>
        <h2 className="mt-2 text-2xl font-bold">{rec.nextStep.title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-purple-100">{rec.nextStep.reason}</p>
        <p className="mt-3 text-sm text-white/95">
          <span className="font-semibold">Action:</span> {rec.nextStep.action}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to={rec.nextStep.link}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-purple-700 hover:bg-purple-50"
          >
            {rec.nextStep.cta}
            <IconArrowRight width={16} height={16} />
          </Link>
          <Link
            to="/tutor"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
          >
            <IconChat width={16} height={16} />
            Open AI Tutor
          </Link>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Weak topics (needs focused learning)</h2>
            <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">{rec.weakTopics.length}</span>
          </div>
          <div className="space-y-4">
            {rec.weakTopics.length === 0 ? (
              <div className="rounded-2xl border border-gray-100 bg-white p-5 text-sm text-gray-600 shadow-sm">
                No weak topics detected. {hasAny ? 'Great work!' : 'Take a quiz to see your results.'}
              </div>
            ) : (
              rec.weakTopics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} actionLink={`/tutor?topic=${topic.id}`} actionLabel="Study with AI Tutor" />
              ))
            )}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Strong topics (good understanding)</h2>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">{rec.strongTopics.length}</span>
          </div>
          <div className="space-y-4">
            {rec.strongTopics.length === 0 ? (
              <div className="rounded-2xl border border-gray-100 bg-white p-5 text-sm text-gray-600 shadow-sm">
                No strong topics yet. Score 80% or above on a topic to mark it as strong.
              </div>
            ) : (
              rec.strongTopics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} actionLink={`/practice?topic=${topic.id}&difficulty=Hard`} actionLabel="Try harder practice" />
              ))
            )}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Needs more practice (60–79%)</h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">{rec.moderateTopics.length}</span>
          </div>
          <div className="space-y-4">
            {rec.moderateTopics.length === 0 ? (
              <div className="rounded-2xl border border-gray-100 bg-white p-5 text-sm text-gray-600 shadow-sm">
                No topics in this range right now.
              </div>
            ) : (
              rec.moderateTopics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} actionLink={`/practice?topic=${topic.id}`} actionLabel="Practice this topic" />
              ))
            )}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Not attempted yet</h2>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">{rec.notAttempted.length}</span>
          </div>
          <div className="space-y-4">
            {rec.notAttempted.length === 0 ? (
              <div className="rounded-2xl border border-gray-100 bg-white p-5 text-sm text-gray-600 shadow-sm">
                You have attempted all available topics. Nice work!
              </div>
            ) : (
              rec.notAttempted.map((topic) => (
                <TopicCard key={topic.id} topic={topic} actionLink={`/quiz?topic=${topic.id}`} actionLabel="Take diagnostic quiz" />
              ))
            )}
          </div>
        </section>
      </div>

      <div className="mt-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Recommended topics to study next</h2>
        <p className="mt-1 text-sm text-gray-500">Priority order: needs focused learning, then needs practice, then not attempted.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {rec.recommendedTopics.length === 0 ? (
            <p className="text-sm text-gray-600">You're in great shape across all topics. Try generating harder practice questions.</p>
          ) : (
            rec.recommendedTopics.map((topic) => (
              <Link
                key={topic.id}
                to={`/quiz?topic=${topic.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-800 hover:bg-purple-100"
              >
                {topic.name}
                <span className="text-xs text-purple-600">
                  {topic.latestPercentage !== null && topic.latestPercentage !== undefined ? `${topic.latestPercentage}%` : 'New'}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </Layout>
  )
}
