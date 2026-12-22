// LocalStorage helpers for LearnMate AI.
// All data is stored locally in the browser so the app works without a backend.

const KEYS = {
  STUDENT: 'learnmate_student',
  QUIZ_RESULTS: 'learnmate_quiz_results',
  HISTORY: 'learnmate_learning_history',
}

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function safeWrite(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getStudent() {
  return safeRead(KEYS.STUDENT, { name: '' })
}

export function saveStudentName(name) {
  const student = getStudent()
  const updated = { ...student, name: name.trim() }
  safeWrite(KEYS.STUDENT, updated)
  return updated
}

export function getQuizResults() {
  return safeRead(KEYS.QUIZ_RESULTS, [])
}

export function saveQuizResult(result) {
  const results = getQuizResults()
  const entry = {
    id: `qr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    date: new Date().toISOString(),
    ...result,
  }
  results.push(entry)
  safeWrite(KEYS.QUIZ_RESULTS, results)
  addHistoryEvent({
    type: 'quiz',
    date: entry.date,
    message: `Completed "${result.topicName}" quiz and scored ${result.percentage}% (${result.score}/${result.total}).`,
    topicId: result.topicId,
    percentage: result.percentage,
  })
  return entry
}

export function getLearningHistory() {
  return safeRead(KEYS.HISTORY, [])
}

export function addHistoryEvent(event) {
  const history = getLearningHistory()
  history.unshift({
    id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    ...event,
  })
  // keep history manageable
  safeWrite(KEYS.HISTORY, history.slice(0, 100))
}

export function getTopicScores() {
  // Returns the latest score per topic, plus an average and attempt count.
  const results = getQuizResults()
  const byTopic = {}
  for (const r of results) {
    if (!byTopic[r.topicId]) {
      byTopic[r.topicId] = {
        topicId: r.topicId,
        topicName: r.topicName,
        attempts: 0,
        totalPercentage: 0,
        latestPercentage: 0,
        latestScore: 0,
        latestTotal: 0,
        lastAttemptDate: null,
        bestPercentage: 0,
      }
    }
    const t = byTopic[r.topicId]
    t.attempts += 1
    t.totalPercentage += r.percentage
    t.latestPercentage = r.percentage
    t.latestScore = r.score
    t.latestTotal = r.total
    t.lastAttemptDate = r.date
    if (r.percentage > t.bestPercentage) t.bestPercentage = r.percentage
  }
  // add average
  Object.values(byTopic).forEach((t) => {
    t.averagePercentage = Math.round(t.totalPercentage / t.attempts)
  })
  return byTopic
}

export function getCompletedTopics() {
  // A topic is considered "completed" if the student has attempted its quiz at least once.
  const scores = getTopicScores()
  return Object.keys(scores)
}

export function getOverallStats() {
  const results = getQuizResults()
  const topicScores = getTopicScores()
  const completedTopics = Object.keys(topicScores)
  const totalQuizzes = results.length
  const averageScore =
    totalQuizzes === 0
      ? 0
      : Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / totalQuizzes)

  // weak topics: latest percentage < 60
  const weakTopics = Object.values(topicScores).filter((t) => t.latestPercentage < 60)
  const strongTopics = Object.values(topicScores).filter((t) => t.latestPercentage >= 80)

  return {
    totalQuizzes,
    averageScore,
    topicsCompleted: completedTopics.length,
    weakTopicCount: weakTopics.length,
    completedTopics,
    weakTopics,
    strongTopics,
    topicScores,
  }
}

export function resetAllData() {
  localStorage.removeItem(KEYS.STUDENT)
  localStorage.removeItem(KEYS.QUIZ_RESULTS)
  localStorage.removeItem(KEYS.HISTORY)
}
