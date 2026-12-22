// Rule-based recommendation engine for LearnMate AI.
// This is a simple, transparent rule-based system (not a trained ML model).
// It analyzes quiz scores to identify weak topics and suggest what to study next.

import { TOPICS } from '../data/topics'

export function getStatusForScore(percentage) {
  if (percentage >= 80) {
    return {
      level: 'strong',
      label: 'Good understanding',
      message: 'You have a strong grasp of this topic. Keep it up!',
      color: 'green',
      action: 'Review occasionally and try harder practice questions.',
    }
  }
  if (percentage >= 60) {
    return {
      level: 'moderate',
      label: 'Needs more practice',
      message: 'You understand the basics, but more practice will help.',
      color: 'amber',
      action: 'Review the concept and take another practice quiz.',
    }
  }
  return {
    level: 'weak',
    label: 'Needs focused learning',
    message: 'This topic needs more attention. Start with the basics.',
    color: 'red',
    action: 'Ask the AI Tutor to explain this topic step by step, then retake the quiz.',
  }
}

export function buildRecommendations(topicScores) {
  // topicScores: { [topicId]: { latestPercentage, averagePercentage, attempts, ... } }
  const strongTopics = []
  const weakTopics = []
  const moderateTopics = []
  const notAttempted = []

  for (const topic of TOPICS) {
    const score = topicScores[topic.id]
    if (!score) {
      notAttempted.push({
        ...topic,
        status: {
          level: 'not_attempted',
          label: 'Not attempted',
          message: 'You have not taken a quiz for this topic yet.',
          color: 'gray',
          action: 'Take a diagnostic quiz to assess your understanding.',
        },
        latestPercentage: null,
        averagePercentage: null,
        attempts: 0,
      })
      continue
    }

    const status = getStatusForScore(score.latestPercentage)
    const entry = {
      ...topic,
      ...score,
      status,
    }

    if (status.level === 'strong') strongTopics.push(entry)
    else if (status.level === 'moderate') moderateTopics.push(entry)
    else weakTopics.push(entry)
  }

  // Suggested next learning activity (priority: weak > not attempted > moderate > strong)
  let nextStep = null
  if (weakTopics.length > 0) {
    const target = weakTopics[0]
    nextStep = {
      topicId: target.id,
      topicName: target.name,
      title: `Focus on ${target.name}`,
      reason: `Your latest score was ${target.latestPercentage}%, which indicates this topic needs focused learning.`,
      action: 'Open the AI Tutor for a simple explanation, then retake the quiz.',
      cta: 'Study with AI Tutor',
      link: `/tutor?topic=${target.id}`,
    }
  } else if (notAttempted.length > 0) {
    const target = notAttempted[0]
    nextStep = {
      topicId: target.id,
      topicName: target.name,
      title: `Take the ${target.name} quiz`,
      reason: 'You have not assessed this topic yet. A quick quiz will help personalize your learning path.',
      action: 'Take a 5-question diagnostic quiz.',
      cta: 'Start Quiz',
      link: `/quiz?topic=${target.id}`,
    }
  } else if (moderateTopics.length > 0) {
    const target = moderateTopics[0]
    nextStep = {
      topicId: target.id,
      topicName: target.name,
      title: `Practice ${target.name}`,
      reason: `You scored ${target.latestPercentage}%. A bit more practice can move you to a strong understanding.`,
      action: 'Generate practice questions and try again.',
      cta: 'Generate Practice Questions',
      link: `/practice?topic=${target.id}`,
    }
  } else {
    nextStep = {
      topicId: null,
      topicName: 'All topics',
      title: 'Great work! You are doing well across all topics.',
      reason: 'You scored 80% or above in every topic you attempted.',
      action: 'Challenge yourself with harder practice questions or review any topic for mastery.',
      cta: 'Generate Hard Questions',
      link: '/practice?difficulty=Hard',
    }
  }

  // Recommended topics list: weak first, then moderate, then not attempted
  const recommendedTopics = [...weakTopics, ...moderateTopics, ...notAttempted]

  return {
    strongTopics,
    weakTopics,
    moderateTopics,
    notAttempted,
    recommendedTopics,
    nextStep,
  }
}
