// Sample question bank for all Machine Learning topics.
// Each topic has at least 5 multiple-choice questions.
// Used by the Assessment Quiz and as a fallback when the AI API is unavailable.

export const QUESTION_BANK = [
  // ---------- Introduction to Machine Learning ----------
  {
    id: 'intro-1',
    topicId: 'intro-ml',
    question: 'What is the best description of machine learning?',
    options: [
      'A way to manually write rules for every possible situation',
      'A field of AI where systems learn patterns from data to make decisions',
      'A programming language used only for building websites',
      'A database system for storing large files',
    ],
    answer: 1,
    explanation:
      'Machine learning enables systems to learn patterns from data instead of being explicitly programmed with fixed rules for every case.',
  },
  {
    id: 'intro-2',
    topicId: 'intro-ml',
    question: 'Which of the following is a common real-world application of machine learning?',
    options: [
      'Printing a document',
      'Email spam filtering',
      'Turning on a light switch',
      'Saving a file to a USB drive',
    ],
    answer: 1,
    explanation:
      'Spam filters learn from examples of spam and non-spam emails to automatically classify new messages.',
  },
  {
    id: 'intro-3',
    topicId: 'intro-ml',
    question: 'How is machine learning different from traditional programming?',
    options: [
      'Traditional programming uses data; machine learning does not',
      'Machine learning learns rules from data, while traditional programming relies on hand-written rules',
      'Machine learning only works without computers',
      'There is no difference between them',
    ],
    answer: 1,
    explanation:
      'In traditional programming, humans write explicit rules. In machine learning, the model discovers rules by learning from data.',
  },
  {
    id: 'intro-4',
    topicId: 'intro-ml',
    question: 'Which of these is NOT typically needed to build a machine learning model?',
    options: [
      'Data',
      'A learning algorithm',
      'A way to evaluate performance',
      'A physical robot arm',
    ],
    answer: 3,
    explanation:
      'Machine learning needs data, an algorithm, and evaluation. A physical robot arm is only needed for specific robotics tasks, not ML in general.',
  },
  {
    id: 'intro-5',
    topicId: 'intro-ml',
    question: 'What does "training" a model mean?',
    options: [
      'Physically exercising the computer',
      'Feeding data to an algorithm so it can learn patterns',
      'Deleting old files from the system',
      'Writing the user interface of an app',
    ],
    answer: 1,
    explanation:
      'Training is the process where an algorithm looks at data and adjusts its internal parameters to learn useful patterns.',
  },

  // ---------- Supervised Learning ----------
  {
    id: 'sup-1',
    topicId: 'supervised',
    question: 'What makes supervised learning "supervised"?',
    options: [
      'A human watches the computer screen at all times',
      'The model is trained on data that includes correct labels (answers)',
      'The model has no data to learn from',
      'The algorithm supervises other algorithms',
    ],
    answer: 1,
    explanation:
      'Supervised learning uses labeled data, meaning each training example comes with the correct output so the model can learn the mapping.',
  },
  {
    id: 'sup-2',
    topicId: 'supervised',
    question: 'Which problem is a supervised learning task?',
    options: [
      'Grouping customers into unknown segments',
      'Predicting house prices based on past sales with known prices',
      'Finding hidden topics in a set of articles without labels',
      'Compressing an image',
    ],
    answer: 1,
    explanation:
      'Predicting house prices uses historical data where the price (label) is known, which is a supervised regression problem.',
  },
  {
    id: 'sup-3',
    topicId: 'supervised',
    question: 'In supervised learning, what is a "label"?',
    options: [
      'The name of the project folder',
      'The correct output or answer associated with an input',
      'The brand of the computer',
      'A type of chart',
    ],
    answer: 1,
    explanation:
      'A label is the known correct output for a training example, such as "spam" or "not spam" for an email.',
  },
  {
    id: 'sup-4',
    topicId: 'supervised',
    question: 'Which of the following is a common supervised learning algorithm?',
    options: [
      'K-Means Clustering',
      'Linear Regression',
      'Apriori',
      'Principal Component Analysis',
    ],
    answer: 1,
    explanation:
      'Linear Regression is a supervised algorithm used to predict continuous values. The others are unsupervised techniques.',
  },
  {
    id: 'sup-5',
    topicId: 'supervised',
    question: 'Supervised learning is commonly divided into which two types of problems?',
    options: [
      'Sorting and searching',
      'Classification and regression',
      'Clustering and compression',
      'Design and testing',
    ],
    answer: 1,
    explanation:
      'Classification predicts categories (like spam/not spam) and regression predicts continuous values (like price). Both use labeled data.',
  },

  // ---------- Unsupervised Learning ----------
  {
    id: 'unsup-1',
    topicId: 'unsupervised',
    question: 'What is the main goal of unsupervised learning?',
    options: [
      'To predict a known label for each input',
      'To find patterns or structure in data without labeled answers',
      'To make the computer run faster',
      'To label data manually',
    ],
    answer: 1,
    explanation:
      'Unsupervised learning works with unlabeled data and tries to discover hidden patterns, groupings, or structure on its own.',
  },
  {
    id: 'unsup-2',
    topicId: 'unsupervised',
    question: 'Which task is an example of unsupervised learning?',
    options: [
      'Predicting whether an email is spam',
      'Grouping similar customers based on shopping behavior',
      'Forecasting tomorrow\'s temperature using past labeled data',
      'Recognizing handwritten digits with labeled images',
    ],
    answer: 1,
    explanation:
      'Customer segmentation groups similar customers without predefined labels, which is a classic clustering (unsupervised) task.',
  },
  {
    id: 'unsup-3',
    topicId: 'unsupervised',
    question: 'Which algorithm is commonly used for clustering?',
    options: [
      'K-Means',
      'Logistic Regression',
      'Decision Tree (for labeled classification)',
      'Linear Regression',
    ],
    answer: 0,
    explanation:
      'K-Means is a popular unsupervised algorithm that groups data points into K clusters based on similarity.',
  },
  {
    id: 'unsup-4',
    topicId: 'unsupervised',
    question: 'What does "unlabeled data" mean?',
    options: [
      'Data that has no correct answer or category provided',
      'Data that is missing from the dataset',
      'Data stored without a file name',
      'Data that cannot be used by computers',
    ],
    answer: 0,
    explanation:
      'Unlabeled data means we have the inputs but no predefined output or category attached to them.',
  },
  {
    id: 'unsup-5',
    topicId: 'unsupervised',
    question: 'Dimensionality reduction is used to:',
    options: [
      'Add more features to a dataset',
      'Reduce the number of features while keeping important information',
      'Increase the size of images',
      'Label every data point',
    ],
    answer: 1,
    explanation:
      'Dimensionality reduction simplifies data by reducing features, which can make patterns easier to see and models faster to train.',
  },

  // ---------- Regression ----------
  {
    id: 'reg-1',
    topicId: 'regression',
    question: 'What does a regression model predict?',
    options: [
      'A category like "cat" or "dog"',
      'A continuous numerical value',
      'The color of a website button',
      'A random password',
    ],
    answer: 1,
    explanation:
      'Regression is used to predict continuous numbers, such as price, temperature, or score.',
  },
  {
    id: 'reg-2',
    topicId: 'regression',
    question: 'Which of these is a regression problem?',
    options: [
      'Predicting whether a loan will be approved or rejected',
      'Predicting the price of a house',
      'Identifying the type of fruit in an image',
      'Grouping news articles by topic',
    ],
    answer: 1,
    explanation:
      'House price is a continuous number, so predicting it is a regression task. The others are classification or clustering.',
  },
  {
    id: 'reg-3',
    topicId: 'regression',
    question: 'In simple linear regression, the relationship between input and output is modeled as:',
    options: [
      'A straight line',
      'A circle',
      'A random scatter with no pattern',
      'A pie chart',
    ],
    answer: 0,
    explanation:
      'Simple linear regression fits a straight line that best describes how the input relates to the output.',
  },
  {
    id: 'reg-4',
    topicId: 'regression',
    question: 'Which metric is commonly used to evaluate a regression model?',
    options: [
      'Mean Absolute Error (MAE)',
      'Accuracy percentage of categories',
      'Number of clusters',
      'Font size',
    ],
    answer: 0,
    explanation:
      'MAE measures the average size of prediction errors in the same units as the target value, making it easy to interpret.',
  },
  {
    id: 'reg-5',
    topicId: 'regression',
    question: 'What is the "target variable" in regression?',
    options: [
      'The value we want to predict',
      'The keyboard used for typing',
      'The name of the algorithm',
      'The folder where data is saved',
    ],
    answer: 0,
    explanation:
      'The target variable (also called the dependent variable) is the output value the model is trying to predict.',
  },

  // ---------- Classification ----------
  {
    id: 'cls-1',
    topicId: 'classification',
    question: 'What does a classification model do?',
    options: [
      'Predicts a continuous number',
      'Assigns inputs to predefined categories or classes',
      'Sorts files alphabetically on your computer',
      'Creates a database table',
    ],
    answer: 1,
    explanation:
      'Classification predicts which class an input belongs to, such as "spam" or "not spam".',
  },
  {
    id: 'cls-2',
    topicId: 'classification',
    question: 'Which of these is a classification problem?',
    options: [
      'Predicting the exact salary of an employee',
      'Detecting whether a transaction is fraudulent or legitimate',
      'Estimating the weight of a package',
      'Predicting rainfall in millimeters',
    ],
    answer: 1,
    explanation:
      'Fraud detection assigns a transaction to a category (fraudulent or legitimate), which is classification.',
  },
  {
    id: 'cls-3',
    topicId: 'classification',
    question: 'Which algorithm is commonly used for classification?',
    options: [
      'Logistic Regression',
      'K-Means Clustering',
      'Apriori',
      'Principal Component Analysis',
    ],
    answer: 0,
    explanation:
      'Despite its name, Logistic Regression is widely used for classification problems, especially binary classification.',
  },
  {
    id: 'cls-4',
    topicId: 'classification',
    question: 'What is "binary classification"?',
    options: [
      'Classification with exactly two possible classes',
      'Classification using only binary numbers in code',
      'A model that runs on two computers',
      'Classification with ten classes',
    ],
    answer: 0,
    explanation:
      'Binary classification means there are two possible outcomes, such as yes/no, spam/not spam, or positive/negative.',
  },
  {
    id: 'cls-5',
    topicId: 'classification',
    question: 'Which metric tells you the percentage of correct predictions out of all predictions?',
    options: [
      'Accuracy',
      'File size',
      'Learning rate',
      'Cluster count',
    ],
    answer: 0,
    explanation:
      'Accuracy measures how many predictions the model got right compared to the total number of predictions.',
  },

  // ---------- Overfitting and Underfitting ----------
  {
    id: 'over-1',
    topicId: 'overfitting',
    question: 'What is overfitting?',
    options: [
      'When a model performs well on training data but poorly on new, unseen data',
      'When a model is too simple to learn the pattern',
      'When a model trains very quickly',
      'When a dataset has too many rows',
    ],
    answer: 0,
    explanation:
      'An overfit model memorizes the training data, including noise, so it fails to generalize to new data.',
  },
  {
    id: 'over-2',
    topicId: 'overfitting',
    question: 'What is underfitting?',
    options: [
      'When a model memorizes the training data perfectly',
      'When a model is too simple and fails to capture the underlying pattern',
      'When the computer runs out of memory',
      'When there is too much training data',
    ],
    answer: 1,
    explanation:
      'An underfit model is not complex enough to learn the real pattern, so it performs poorly on both training and new data.',
  },
  {
    id: 'over-3',
    topicId: 'overfitting',
    question: 'Which situation is a sign of overfitting?',
    options: [
      'High accuracy on training data but low accuracy on test data',
      'Low accuracy on both training and test data',
      'High accuracy on both training and test data',
      'The model cannot be trained at all',
    ],
    answer: 0,
    explanation:
      'A big gap between training performance and test performance usually indicates the model memorized the training set instead of learning general patterns.',
  },
  {
    id: 'over-4',
    topicId: 'overfitting',
    question: 'Which technique can help reduce overfitting?',
    options: [
      'Using more training data or applying regularization',
      'Making the model much more complex',
      'Removing the test set',
      'Ignoring evaluation',
    ],
    answer: 0,
    explanation:
      'More data, regularization, and simpler models can help prevent the model from memorizing noise in the training set.',
  },
  {
    id: 'over-5',
    topicId: 'overfitting',
    question: 'What does "good generalization" mean?',
    options: [
      'The model performs well on new, unseen data',
      'The model is very large',
      'The model only works on the training examples',
      'The model uses many colors in charts',
    ],
    answer: 0,
    explanation:
      'A model that generalizes well has learned the real patterns and can make accurate predictions on data it has not seen before.',
  },
]

export function getQuestionsByTopic(topicId) {
  return QUESTION_BANK.filter((q) => q.topicId === topicId)
}

export function getAllTopicIds() {
  return [...new Set(QUESTION_BANK.map((q) => q.topicId))]
}
