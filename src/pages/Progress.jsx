import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LineChart,
  Line,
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
import { IconChart, IconQuiz, IconBook, IconArrowRight } from '../components/Icons'
import { getOverallStats, getQuizResults, resetAllData } from '../utils/storage'
import { getStatusForScore } from '../utils/recommendations'
import { TOPICS } from '../data/topics'

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  } catch {
    return ''
  }
}

function formatDateLong(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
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

export default function Progress() {
  const [refreshKey, setRefreshKey] = useState(0)
  const { stats, results } = useMemo(() => {
    // refreshKey is included so data reloads after a reset.
    void refreshKey
    return { stats: getOverallStats(), results: getQuizResults() }
  }, [refreshKey])

  const topicRows = useMemo(() => {
    return TOPICS.map((t) => {
      const s = stats.topicScores[t.id]
      if (!s) {
        return {
          ...t,
          attempted: false,
          attempts: 0,
          latestPercentage: null,
          averagePercentage: null,
          bestPercentage: null,
          status: null,
        }
      }
      return {
        ...t,
        ...s,
        attempted: true,
        status: getStatusForScore(s.latestPercentage),
      }
    })
  }, [stats])

  const topicChartData = useMemo(() => {
    return TOPICS.map((t) => {
      const s = stats.topicScores[t.id]
      return {
        name: t.shortName,
        score: s ? s.latestPercentage : 0,
        attempted: Boolean(s),
      }
    })
  }, [stats])

  const improvementData = useMemo(() => {
    // Show scores over time (all quizzes in chronological order)
    return results.map((r, index) => ({
      name: `#${index + 1}`,
      score: r.percentage,
      topic: r.topicName,
      date: formatDate(r.date),
    }))
  }, [results])

  const completedTopics = topicRows.filter((t) => t.attempted)
  const history = [...results].reverse()

  function handleReset() {
    const ok = window.confirm('This will clear your name, quiz results, and learning history from this browser. Continue?')
    if (!ok) return
    resetAllData()
    setRefreshKey((k) => k + 1)
  }

  return (
    <Layout
      title="Progress Tracking"
      subtitle="Track your quiz history, topic-wise scores, and improvement over time."
      actions={
        <button
          onClick={handleReset}
          className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-50"
        >
          Reset data
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Quizzes"
          value={stats.totalQuizzes}
          subtitle="attempts completed"
          color="purple"
          icon={<IconQuiz width={22} height={22} />}
        />
        <StatCard
          title="Average Performance"
          value={`${stats.averageScore}%`}
          subtitle="overall average score"
          color="green"
          icon={<IconChart width={22} height={22} />}
        />
        <StatCard
          title="Completed Topics"
          value={`${stats.topicsCompleted}/${TOPICS.length}`}
          subtitle="topics attempted at least once"
          color="blue"
          icon={<IconBook width={22} height={22} />}
        />
        <StatCard
          title="Best Topic Score"
          value={`${completedTopics.length > 0 ? Math.max(...completedTopics.map((t) => t.bestPercentage)) : 0}%`}
          subtitle="highest score achieved"
          color="amber"
          icon={<IconChart width={22} height={22} />}
        />
      </div>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-purple-300 bg-purple-50/40 p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700">
            <IconChart width={22} height={22} />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-gray-900">No progress data yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
            Complete a quiz to start tracking your scores, improvement, and learning history.
          </p>
          <Link
            to="/subjects"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
          >
            Start a quiz
            <IconArrowRight width={16} height={16} />
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">Improvement over time</h2>
              <p className="mt-1 text-sm text-gray-500">Your quiz scores in the order you completed them.</p>
              <div className="mt-6 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={improvementData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ede9fe" />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#6b7280' }} />
                    <Tooltip
                      formatter={(value) => [`${value}%`, 'Score']}
                      labelFormatter={(label, payload) => {
                        const p = payload?.[0]?.payload
                        return p ? `${label} · ${p.topic} (${p.date})` : label
                      }}
                      contentStyle={{ borderRadius: '12px', border: '1px solid #ede9fe' }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4, fill: '#7c3aed' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">Topic-wise latest scores</h2>
              <p className="mt-1 text-sm text-gray-500">Your most recent score for each topic.</p>
              <div className="mt-6 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topicChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ede9fe" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(value, name, props) => [`${value}%`, props.payload.attempted ? 'Latest score' : 'Not attempted']}
                      contentStyle={{ borderRadius: '12px', border: '1px solid #ede9fe' }}
                    />
                    <Bar dataKey="score" radius={[8, 8, 0, 0]} maxBarSize={52}>
                      {topicChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.attempted ? scoreColor(entry.score) : '#ddd6fe'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">Topic-wise performance</h2>
              <p className="mt-1 text-sm text-gray-500">Latest, average, and best score for each topic.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-500">
                      <th className="py-3 pr-4 font-semibold">Topic</th>
                      <th className="py-3 pr-4 font-semibold">Attempts</th>
                      <th className="py-3 pr-4 font-semibold">Latest</th>
                      <th className="py-3 pr-4 font-semibold">Average</th>
                      <th className="py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {topicRows.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 pr-4 font-medium text-gray-800">{row.name}</td>
                        <td className="py-3 pr-4 text-gray-600">{row.attempts}</td>
                        <td className="py-3 pr-4 text-gray-600">{row.attempted ? `${row.latestPercentage}%` : '—'}</td>
                        <td className="py-3 pr-4 text-gray-600">{row.attempted ? `${row.averagePercentage}%` : '—'}</td>
                        <td className="py-3">
                          {row.status ? (
                            <StatusPill color={row.status.color}>{row.status.label}</StatusPill>
                          ) : (
                            <StatusPill color="gray">Not attempted</StatusPill>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">Completed topics</h2>
              <p className="mt-1 text-sm text-gray-500">Topics you have attempted at least once.</p>
              <div className="mt-4 space-y-3">
                {completedTopics.length === 0 ? (
                  <p className="text-sm text-gray-600">No topics completed yet.</p>
                ) : (
                  completedTopics.map((t) => (
                    <div key={t.id} className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-4">
                      <div>
                        <p className="font-medium text-gray-900">{t.name}</p>
                        <p className="text-xs text-gray-500">Best score: {t.bestPercentage}% · Attempts: {t.attempts}</p>
                      </div>
                      <StatusPill color={t.status.color}>{t.latestPercentage}%</StatusPill>
                    </div>
                  ))
                )}
              </div>

              {TOPICS.length - completedTopics.length > 0 && (
                <div className="mt-5 rounded-xl bg-purple-50 p-4">
                  <p className="text-sm font-medium text-gray-900">
                    {TOPICS.length - completedTopics.length} topic{TOPICS.length - completedTopics.length === 1 ? '' : 's'} left to attempt
                  </p>
                  <p className="mt-1 text-sm text-gray-600">Try a quiz for the remaining topics to complete your learning profile.</p>
                  <Link to="/subjects" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-purple-700 hover:text-purple-800">
                    Go to subjects <IconArrowRight width={14} height={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">Quiz history</h2>
            <p className="mt-1 text-sm text-gray-500">A record of all your quiz attempts.</p>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-500">
                    <th className="py-3 pr-4 font-semibold">Date</th>
                    <th className="py-3 pr-4 font-semibold">Topic</th>
                    <th className="py-3 pr-4 font-semibold">Score</th>
                    <th className="py-3 pr-4 font-semibold">Percentage</th>
                    <th className="py-3 font-semibold">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {history.map((r) => {
                    const status = getStatusForScore(r.percentage)
                    return (
                      <tr key={r.id}>
                        <td className="py-3 pr-4 text-gray-600">{formatDateLong(r.date)}</td>
                        <td className="py-3 pr-4 font-medium text-gray-800">{r.topicName}</td>
                        <td className="py-3 pr-4 text-gray-600">{r.score}/{r.total}</td>
                        <td className="py-3 pr-4 text-gray-600">{r.percentage}%</td>
                        <td className="py-3">
                          <StatusPill color={status.color}>{status.label}</StatusPill>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </Layout>
  )
}
