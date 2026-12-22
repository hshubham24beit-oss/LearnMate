import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import Layout from '../components/Layout'
import StatCard from '../components/StatCard'
import StatusPill from '../components/StatusPill'
import {
  IconQuiz,
  IconChart,
  IconBook,
  IconTarget,
  IconArrowRight,
  IconSparkles,
} from '../components/Icons'
import { getStudent, saveStudentName, getOverallStats, getQuizResults } from '../utils/storage'
import { buildRecommendations } from '../utils/recommendations'
import { TOPICS } from '../data/topics'

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

function scoreColor(pct) {
  if (pct >= 80) return '#10b981'
  if (pct >= 60) return '#f59e0b'
  return '#f43f5e'
}

export default function Dashboard() {
  const [name, setName] = useState(() => getStudent().name || '')
  const [editingName, setEditingName] = useState(() => !getStudent().name)

  const stats = useMemo(() => getOverallStats(), [])
  const results = useMemo(() => getQuizResults(), [])
  const recommendations = useMemo(() => buildRecommendations(stats.topicScores), [stats])

  const chartData = useMemo(() => {
    return TOPICS.map((t) => {
      const score = stats.topicScores[t.id]
      return {
        name: t.shortName,
        score: score ? score.latestPercentage : 0,
        attempted: Boolean(score),
      }
    })
  }, [stats])

  const recentResults = useMemo(() => {
    return [...results].reverse().slice(0, 5)
  }, [results])

  function handleSaveName(e) {
    e.preventDefault()
    if (!name.trim()) return
    saveStudentName(name)
    setEditingName(false)
  }

  const displayName = getStudent().name?.trim() || 'Student'

  return (
    <Layout
      title={`Welcome, ${displayName}!`}
      subtitle="Here is your personalized learning overview."
      actions={
        <Link
          to="/subjects"
          className="hidden items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-purple-700 sm:inline-flex"
        >
          Start Learning
          <IconArrowRight width={16} height={16} />
        </Link>
      }
    >
      {/* Name prompt */}
      {editingName && (
        <div className="mb-6 rounded-2xl border border-purple-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900">What should we call you?</h2>
          <p className="mt-1 text-sm text-gray-600">
            Your name is saved locally on this device so we can personalize your dashboard.
          </p>
          <form onSubmit={handleSaveName} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm outline-none ring-purple-300 focus:ring-2 sm:max-w-xs"
              maxLength={40}
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
              >
                Save name
              </button>
              {getStudent().name && (
                <button
                  type="button"
                  onClick={() => {
                    setName(getStudent().name || '')
                    setEditingName(false)
                  }}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {!editingName && (
        <button
          onClick={() => setEditingName(true)}
          className="mb-6 text-sm font-medium text-purple-700 hover:text-purple-800 hover:underline"
        >
          Change name
        </button>
      )}

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Quizzes Completed"
          value={stats.totalQuizzes}
          subtitle={stats.totalQuizzes === 1 ? 'quiz attempted' : 'quizzes attempted'}
          color="purple"
          icon={<IconQuiz width={22} height={22} />}
        />
        <StatCard
          title="Average Quiz Score"
          value={`${stats.averageScore}%`}
          subtitle="across all attempts"
          color="green"
          icon={<IconChart width={22} height={22} />}
        />
        <StatCard
          title="Topics Completed"
          value={`${stats.topicsCompleted}/${TOPICS.length}`}
          subtitle="topics attempted at least once"
          color="blue"
          icon={<IconBook width={22} height={22} />}
        />
        <StatCard
          title="Weak Topics"
          value={stats.weakTopicCount}
          subtitle={stats.weakTopicCount === 1 ? 'topic needs focus' : 'topics need focus'}
          color="rose"
          icon={<IconTarget width={22} height={22} />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        {/* Chart */}
        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Learning progress</h2>
              <p className="mt-1 text-sm text-gray-500">Latest quiz score for each Machine Learning topic.</p>
            </div>
            <Link to="/progress" className="text-sm font-medium text-purple-700 hover:underline">
              View details
            </Link>
          </div>

          <div className="mt-6 h-80">
            {stats.totalQuizzes === 0 ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-purple-200 bg-purple-50/40 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  <IconChart width={22} height={22} />
                </div>
                <p className="mt-4 font-medium text-gray-900">No quiz data yet</p>
                <p className="mt-1 max-w-sm text-sm text-gray-500">
                  Take your first diagnostic quiz to see your topic-wise performance here.
                </p>
                <Link
                  to="/subjects"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                >
                  Choose a topic
                  <IconArrowRight width={16} height={16} />
                </Link>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ede9fe" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: '#f5f3ff' }}
                    formatter={(value, name, props) => [`${value}%`, props.payload.attempted ? 'Latest score' : 'Not attempted']}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #ede9fe', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]} maxBarSize={56}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.attempted ? scoreColor(entry.score) : '#ddd6fe'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Good (80%+)</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Needs practice (60-79%)</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /> Needs focus (&lt;60%)</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-purple-200" /> Not attempted</span>
          </div>
        </div>

        {/* Next step / recommendations */}
        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
              <IconSparkles width={18} height={18} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Recommended next step</h2>
          </div>

          <div className="mt-5 rounded-2xl bg-purple-50 p-4">
            <p className="font-semibold text-gray-900">{recommendations.nextStep.title}</p>
            <p className="mt-2 text-sm leading-6 text-gray-600">{recommendations.nextStep.reason}</p>
            <p className="mt-3 text-sm text-purple-800">
              <span className="font-medium">Suggested action:</span> {recommendations.nextStep.action}
            </p>
            <Link
              to={recommendations.nextStep.link}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
            >
              {recommendations.nextStep.cta}
              <IconArrowRight width={16} height={16} />
            </Link>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-900">Recommended topics</h3>
            <div className="mt-3 space-y-3">
              {recommendations.recommendedTopics.length === 0 ? (
                <p className="text-sm text-gray-500">All topics look strong. Keep practicing!</p>
              ) : (
                recommendations.recommendedTopics.slice(0, 3).map((topic) => (
                  <div key={topic.id} className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-900">{topic.name}</p>
                      <p className="text-xs text-gray-500">
                        {topic.latestPercentage !== null && topic.latestPercentage !== undefined
                          ? `Latest score: ${topic.latestPercentage}%`
                          : 'Not attempted yet'}
                      </p>
                    </div>
                    <StatusPill color={topic.status.color}>{topic.status.label}</StatusPill>
                  </div>
                ))
              )}
            </div>
            <Link to="/recommendations" className="mt-4 inline-block text-sm font-medium text-purple-700 hover:underline">
              See all recommendations
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        {/* Weak topics */}
        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Topics that need attention</h2>
              <p className="mt-1 text-sm text-gray-500">Based on your latest quiz scores.</p>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {recommendations.weakTopics.length === 0 && recommendations.moderateTopics.length === 0 ? (
              <div className="rounded-xl border border-dashed border-purple-200 bg-purple-50/40 p-5 text-sm text-gray-600">
                {stats.totalQuizzes === 0
                  ? 'No quiz results yet. Take a quiz to identify your weak areas.'
                  : 'No weak topics detected right now. Great job!'}
              </div>
            ) : (
              [...recommendations.weakTopics, ...recommendations.moderateTopics].map((topic) => (
                <div key={topic.id} className="flex flex-col gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-gray-900">{topic.name}</p>
                      <StatusPill color={topic.status.color}>{topic.status.label}</StatusPill>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">Latest score: {topic.latestPercentage}% &middot; {topic.status.action}</p>
                  </div>
                  <Link
                    to={`/tutor?topic=${topic.id}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-purple-700 hover:text-purple-800"
                  >
                    Study <IconArrowRight width={14} height={14} />
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent activity */}
        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Recent quiz activity</h2>
              <p className="mt-1 text-sm text-gray-500">Your latest quiz attempts.</p>
            </div>
            <Link to="/progress" className="text-sm font-medium text-purple-700 hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-4">
            {recentResults.length === 0 ? (
              <div className="rounded-xl border border-dashed border-purple-200 bg-purple-50/40 p-5 text-sm text-gray-600">
                No quiz activity yet. Your completed quizzes will appear here.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-500">
                      <th className="py-3 pr-4 font-semibold">Topic</th>
                      <th className="py-3 pr-4 font-semibold">Score</th>
                      <th className="py-3 pr-4 font-semibold">Result</th>
                      <th className="py-3 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {recentResults.map((r) => {
                      const status = r.percentage >= 80 ? { label: 'Good', color: 'green' } : r.percentage >= 60 ? { label: 'Practice', color: 'amber' } : { label: 'Focus', color: 'red' }
                      return (
                        <tr key={r.id}>
                          <td className="py-3 pr-4 font-medium text-gray-800">{r.topicName}</td>
                          <td className="py-3 pr-4 text-gray-600">{r.score}/{r.total} ({r.percentage}%)</td>
                          <td className="py-3 pr-4"><StatusPill color={status.color}>{status.label}</StatusPill></td>
                          <td className="py-3 text-gray-500">{formatDate(r.date)}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
