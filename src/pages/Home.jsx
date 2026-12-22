import { Link } from 'react-router-dom'
import {
  IconSparkles,
  IconArrowRight,
  IconBook,
  IconQuiz,
  IconTarget,
  IconChat,
  IconChart,
  IconBrain,
} from '../components/Icons'

const features = [
  {
    title: 'Diagnostic Assessments',
    description: 'Take topic-wise quizzes to discover what you already know and where you need help.',
    icon: IconQuiz,
    color: 'bg-purple-100 text-purple-700',
  },
  {
    title: 'Personalized Recommendations',
    description: 'Get clear guidance on which topics to focus on based on your quiz performance.',
    icon: IconTarget,
    color: 'bg-pink-100 text-pink-700',
  },
  {
    title: 'AI Learning Assistant',
    description: 'Ask questions and get simple, beginner-friendly explanations powered by Gemini AI.',
    icon: IconChat,
    color: 'bg-violet-100 text-violet-700',
  },
  {
    title: 'Practice Question Generator',
    description: 'Generate fresh practice MCQs by topic and difficulty to strengthen your understanding.',
    icon: IconSparkles,
    color: 'bg-amber-100 text-amber-700',
  },
  {
    title: 'Progress Tracking',
    description: 'See your scores, improvement, and learning history in one visual dashboard.',
    icon: IconChart,
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    title: 'Beginner-Friendly Learning',
    description: 'Concepts are explained in plain language with examples so you can learn with confidence.',
    icon: IconBook,
    color: 'bg-blue-100 text-blue-700',
  },
]

const steps = [
  {
    step: '1',
    title: 'Choose a topic',
    description: 'Pick a Machine Learning topic you want to learn or assess.',
  },
  {
    step: '2',
    title: 'Take a quick quiz',
    description: 'Answer a few questions so LearnMate AI can understand your current level.',
  },
  {
    step: '3',
    title: 'Get a personalized plan',
    description: 'See your strong and weak areas with clear recommendations on what to study next.',
  },
  {
    step: '4',
    title: 'Learn and improve',
    description: 'Use the AI Tutor, practice questions, and progress tracking to keep improving.',
  },
]

const YEAR = new Date().getFullYear()

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf8ff] text-gray-900">
      {/* Navigation */}
      <header className="sticky top-0 z-30 border-b border-purple-100/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white shadow-sm">
              <IconSparkles width={22} height={22} />
            </div>
            <div>
              <p className="text-lg font-bold leading-tight text-gray-900">
                LearnMate <span className="text-purple-600">AI</span>
              </p>
              <p className="hidden text-[11px] font-medium tracking-wide text-gray-500 sm:block">
                Personalized Learning &amp; Assessment
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-gray-600 md:flex">
            <a href="#features" className="hover:text-purple-700">Features</a>
            <a href="#how-it-works" className="hover:text-purple-700">How it works</a>
            <a href="#about" className="hover:text-purple-700">About</a>
          </nav>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-700"
          >
            Get Started
            <IconArrowRight width={16} height={16} />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(124,58,237,0.12),_transparent_45%),radial-gradient(circle_at_bottom_left,_rgba(167,139,250,0.18),_transparent_40%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-3 py-1 text-xs font-semibold text-purple-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-purple-600" />
              Aligned with UN SDG 4: Quality Education
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Learn smarter with{' '}
              <span className="text-purple-600">personalized AI</span> guidance.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              LearnMate AI helps students identify weak topics, understand difficult concepts,
              practice with smart questions, and track progress &mdash; all in one simple platform.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-700"
              >
                Get Started
                <IconArrowRight width={16} height={16} />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-6 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
              >
                See how it works
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Free to use locally
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                Beginner friendly
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                AI-powered support
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/50 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Your learning snapshot</p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">Machine Learning</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                  <IconBrain width={26} height={26} />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  { name: 'Introduction to ML', score: 90, color: 'bg-emerald-500' },
                  { name: 'Supervised Learning', score: 72, color: 'bg-amber-400' },
                  { name: 'Regression', score: 55, color: 'bg-rose-400' },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-700">{item.name}</span>
                      <span className="text-gray-500">{item.score}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-purple-100">
                      <div className={`h-2.5 rounded-full ${item.color}`} style={{ width: `${item.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-purple-50 p-4">
                <p className="text-sm font-semibold text-purple-900">Recommended next step</p>
                <p className="mt-1 text-sm text-purple-700">
                  Focus on <span className="font-medium">Regression</span>. Review the basics with the AI Tutor and try a practice quiz.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-purple-100 bg-white p-3 text-center">
                  <p className="text-xl font-bold text-gray-900">6</p>
                  <p className="text-[11px] text-gray-500">Topics</p>
                </div>
                <div className="rounded-xl border border-purple-100 bg-white p-3 text-center">
                  <p className="text-xl font-bold text-gray-900">5</p>
                  <p className="text-[11px] text-gray-500">Qs / quiz</p>
                </div>
                <div className="rounded-xl border border-purple-100 bg-white p-3 text-center">
                  <p className="text-xl font-bold text-purple-700">AI</p>
                  <p className="text-[11px] text-gray-500">Tutor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-y border-purple-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">How it works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Personalized learning in four simple steps
            </h2>
            <p className="mt-4 text-gray-600">
              LearnMate AI turns your quiz results into a clear learning path so you always know what to study next.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div key={item.step} className="rounded-2xl border border-purple-100 bg-[#faf8ff] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-sm font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">Key features</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to learn better
            </h2>
            <p className="mt-4 text-gray-600">
              A simple platform that combines assessment, AI support, and progress tracking.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}>
                    <Icon width={22} height={22} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About / SDG */}
      <section id="about" className="border-t border-purple-100 bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">About the project</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Built to support Quality Education
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              LearnMate AI is an Artificial Intelligence capstone project inspired by the United Nations
              Sustainable Development Goal 4 (Quality Education). The goal is to make learning more personal,
              accessible, and effective by helping students understand where they struggle and what to do next.
            </p>
            <p className="mt-4 leading-7 text-gray-600">
              Instead of giving every student the same path, LearnMate AI uses quiz performance to recommend
              focus areas and provides an AI tutor that explains concepts in simple language.
            </p>
            <div className="mt-8">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-700"
              >
                Start learning
                <IconArrowRight width={16} height={16} />
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-600 to-violet-500 p-8 text-white shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-wider text-purple-100">Why it matters</p>
            <h3 className="mt-3 text-2xl font-bold">Every student learns differently.</h3>
            <ul className="mt-6 space-y-4 text-sm text-purple-50">
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">✓</span>
                <span>Identify weak topics early before they become bigger gaps.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">✓</span>
                <span>Get explanations in simple language, anytime you need them.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">✓</span>
                <span>Practice with questions tailored to the topic and difficulty.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">✓</span>
                <span>Track progress and stay motivated with visible improvement.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-100 bg-[#faf8ff] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-gray-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-600 text-white">
              <IconSparkles width={16} height={16} />
            </div>
            <span className="font-semibold text-gray-700">LearnMate AI</span>
          </div>
          <p>AI Capstone Project &middot; SDG 4: Quality Education</p>
          <p>&copy; {YEAR} LearnMate AI</p>
        </div>
      </footer>
    </div>
  )
}
