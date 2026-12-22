export const TOPICS = [
  {
    id: 'intro-ml',
    name: 'Introduction to Machine Learning',
    shortName: 'Intro to ML',
    description:
      'Learn what machine learning is, how it differs from traditional programming, and where it is used in the real world.',
    icon: 'brain',
    color: '#7c3aed',
  },
  {
    id: 'supervised',
    name: 'Supervised Learning',
    shortName: 'Supervised',
    description:
      'Understand how models learn from labeled data to make predictions, including common algorithms and use cases.',
    icon: 'target',
    color: '#8b5cf6',
  },
  {
    id: 'unsupervised',
    name: 'Unsupervised Learning',
    shortName: 'Unsupervised',
    description:
      'Explore how algorithms find hidden patterns and groups in unlabeled data, such as clustering and dimensionality reduction.',
    icon: 'cluster',
    color: '#a78bfa',
  },
  {
    id: 'regression',
    name: 'Regression',
    shortName: 'Regression',
    description:
      'Learn how regression models predict continuous values like prices or scores, and how to evaluate them.',
    icon: 'trend',
    color: '#6366f1',
  },
  {
    id: 'classification',
    name: 'Classification',
    shortName: 'Classification',
    description:
      'Discover how models assign inputs to categories, from spam detection to medical diagnosis.',
    icon: 'layers',
    color: '#ec4899',
  },
  {
    id: 'overfitting',
    name: 'Overfitting and Underfitting',
    shortName: 'Over/Underfitting',
    description:
      'Understand why models sometimes memorize data or fail to learn enough, and how to find the right balance.',
    icon: 'balance',
    color: '#f59e0b',
  },
]

export function getTopicById(id) {
  return TOPICS.find((t) => t.id === id)
}
