import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Layout from '../components/Layout'
import LoadingSpinner from '../components/LoadingSpinner'
import { IconSend, IconSparkles, IconInfo } from '../components/Icons'
import { TOPICS, getTopicById } from '../data/topics'
import { askTutor, getGeminiErrorMessage, isGeminiConfigured, SAMPLE_EXPLANATIONS } from '../utils/gemini'

// Very small formatter: supports **bold**, `code`, bullet lines (- or *), and paragraphs.
function formatMessage(text) {
  const lines = String(text || '').split('\n')
  const blocks = []
  let list = []

  function flushList() {
    if (list.length > 0) {
      blocks.push({ type: 'list', items: [...list] })
      list = []
    }
  }

  for (const raw of lines) {
    const line = raw.trimEnd()
    const trimmed = line.trim()
    if (!trimmed) {
      flushList()
      continue
    }
    const bullet = trimmed.match(/^[-*]\s+(.*)/)
    if (bullet) {
      list.push(bullet[1])
      continue
    }
    const numbered = trimmed.match(/^\d+\.\s+(.*)/)
    if (numbered) {
      list.push(numbered[1])
      continue
    }
    flushList()
    blocks.push({ type: 'p', text: trimmed })
  }
  flushList()
  return blocks
}

function InlineFormat({ text }) {
  // handle **bold** and `code`
  const parts = []
  let remaining = text
  let key = 0
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/
  while (remaining) {
    const match = remaining.match(regex)
    if (!match) {
      parts.push(<span key={key++}>{remaining}</span>)
      break
    }
    const idx = match.index
    if (idx > 0) parts.push(<span key={key++}>{remaining.slice(0, idx)}</span>)
    const token = match[0]
    if (token.startsWith('**')) {
      parts.push(<strong key={key++} className="font-semibold text-gray-900">{token.slice(2, -2)}</strong>)
    } else {
      parts.push(<code key={key++} className="rounded bg-purple-50 px-1 py-0.5 text-[0.9em] text-purple-800">{token.slice(1, -1)}</code>)
    }
    remaining = remaining.slice(idx + token.length)
  }
  return <>{parts}</>
}

function MessageContent({ text }) {
  const blocks = formatMessage(text)
  return (
    <div className="space-y-2 text-sm leading-6 text-gray-700">
      {blocks.map((block, i) => {
        if (block.type === 'list') {
          return (
            <ul key={i} className="list-disc space-y-1 pl-5">
              {block.items.map((item, j) => (
                <li key={j}><InlineFormat text={item} /></li>
              ))}
            </ul>
          )
        }
        return <p key={i}><InlineFormat text={block.text} /></p>
      })}
    </div>
  )
}

const quickPrompts = [
  'Explain this topic in simple terms.',
  'Give me a real-world example.',
  'What is the difference between supervised and unsupervised learning?',
  'Explain this step by step.',
  'What are the most important points to remember?',
]

export default function AITutor() {
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topic') || 'intro-ml'
  const [topicId, setTopicId] = useState(getTopicById(initialTopic) ? initialTopic : 'intro-ml')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hi! I'm LearnMate AI. Ask me anything about Machine Learning — I can explain concepts, give real-world examples, compare ideas, or walk you through a topic step by step.",
    },
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const bottomRef = useRef(null)

  const topic = getTopicById(topicId)
  const configured = isGeminiConfigured()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const suggestions = useMemo(() => {
    const base = quickPrompts.map((p) => p)
    // make the first prompt topic-aware
    base[0] = `Explain ${topic?.name || 'this topic'} in simple terms.`
    return base
  }, [topic])

  async function sendMessage(text) {
    const question = (text ?? input).trim()
    if (!question || loading) return
    setError('')
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: question }])
    setLoading(true)

    try {
      const answer = await askTutor({ question, topicName: topic?.name })
      setMessages((prev) => [...prev, { role: 'assistant', content: answer }])
    } catch (err) {
      const msg = getGeminiErrorMessage(err)
      setError(msg)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "I couldn't reach the AI service right now. " + msg + (configured ? '' : ' You can also use the sample explanations below.'),
          isError: true,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    sendMessage()
  }

  function showSample(topicKey) {
    const sample = SAMPLE_EXPLANATIONS[topicKey]
    if (!sample) return
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: `Show me a sample explanation for: ${getTopicById(topicKey)?.name || topicKey}` },
      { role: 'assistant', content: `${sample.title}\n\n${sample.content}` },
    ])
  }

  return (
    <Layout
      title="AI Learning Assistant"
      subtitle="Ask questions and get beginner-friendly explanations."
    >
      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
            <label htmlFor="tutor-topic" className="block text-sm font-medium text-gray-700">
              Topic focus
            </label>
            <select
              id="tutor-topic"
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              className="mt-2 w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm outline-none ring-purple-300 focus:ring-2"
            >
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
            <p className="mt-3 text-xs leading-5 text-gray-500">
              The tutor will tailor explanations to this topic, but you can ask any Machine Learning question.
            </p>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-gray-900">Quick prompts</p>
            <div className="mt-3 flex flex-col gap-2">
              {suggestions.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="rounded-xl border border-purple-100 bg-purple-50/50 px-3 py-2 text-left text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-800"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className={`rounded-2xl border p-5 shadow-sm ${configured ? 'border-emerald-100 bg-emerald-50/50' : 'border-amber-200 bg-amber-50'}`}>
            <div className="flex items-start gap-3">
              <div className={`mt-0.5 ${configured ? 'text-emerald-700' : 'text-amber-700'}`}>
                <IconInfo width={18} height={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {configured ? 'Gemini AI is configured' : 'Gemini API key not configured'}
                </p>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  {configured
                    ? 'Your questions will be answered by Gemini. Your API key is read from a local environment variable.'
                    : 'Add your key to a local .env file as VITE_GEMINI_API_KEY and restart the app. Until then, you can use the sample explanations below.'}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-gray-900">Sample explanations (no API needed)</p>
            <p className="mt-1 text-xs text-gray-500">Useful when API access is unavailable.</p>
            <div className="mt-3 flex flex-col gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => showSample(t.id)}
                  className="rounded-lg px-2 py-1.5 text-left text-sm text-purple-700 hover:bg-purple-50"
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-[600px] flex-col rounded-2xl border border-purple-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-purple-100 px-5 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
              <IconSparkles width={20} height={20} />
            </div>
            <div>
              <p className="font-semibold text-gray-900">LearnMate AI Tutor</p>
              <p className="text-xs text-gray-500">Focused on: {topic?.name}</p>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'bg-purple-600 text-white'
                      : msg.isError
                        ? 'border border-rose-200 bg-rose-50'
                        : 'border border-purple-100 bg-purple-50/50'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <p className="whitespace-pre-wrap text-sm leading-6">{msg.content}</p>
                  ) : (
                    <MessageContent text={msg.content} />
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-purple-100 bg-purple-50/50 px-4 py-3">
                  <LoadingSpinner label="Thinking..." />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {error && !loading && (
            <div className="mx-5 mb-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="border-t border-purple-100 p-4">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question... (e.g., What is overfitting?)"
                className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm outline-none ring-purple-300 focus:ring-2"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <IconSend width={16} height={16} />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Tip: ask for a real-world example, a comparison, or a step-by-step explanation.
            </p>
          </form>
        </div>
      </div>
    </Layout>
  )
}
