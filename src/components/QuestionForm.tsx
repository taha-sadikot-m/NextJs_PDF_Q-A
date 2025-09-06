'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'

interface Source {
  id: number
  filename: string
  relevanceScore: number
  textPreview: string
}

interface QuestionResponse {
  answer: string
  sources: Source[]
  question: string
}

export default function QuestionForm() {
  const { data: session } = useSession()
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<QuestionResponse | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!question.trim()) {
      setError('Please enter a question')
      return
    }

    if (!session) {
      setError('Please sign in to ask questions')
      return
    }

    setLoading(true)
    setError('')
    setResponse(null)

    try {
      const res = await fetch('/api/question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: question.trim() }),
      })

      const result = await res.json()

      if (res.ok) {
        setResponse(result)
      } else {
        setError(result.error || 'Failed to get answer')
      }
    } catch (error) {
      setError('Network error. Please check your connection and try again.')
      console.error('Question error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Ask a Question</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
            Your Question
          </label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a question about the uploaded PDF content..."
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            rows={4}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !session || !question.trim()}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Getting Answer...' : 'Ask Question'}
        </button>
      </form>

      {error && (
        <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {response && (
        <div className="mt-6 space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Question:</h3>
            <p className="text-blue-800">{response.question}</p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-900 mb-2">Answer:</h3>
            <p className="text-green-800 whitespace-pre-wrap">{response.answer}</p>
          </div>

          {response.sources && response.sources.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Sources:</h3>
              <div className="space-y-2">
                {response.sources.map((source) => (
                  <div key={source.id} className="border-l-4 border-gray-400 pl-3">
                    <div className="flex justify-between items-start">
                      <span className="text-sm font-medium text-gray-700">
                        {source.filename}
                      </span>
                      <span className="text-xs text-gray-500">
                        Relevance: {Math.round(source.relevanceScore * 100)}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      {source.textPreview}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!session && (
        <div className="mt-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
          Please sign in to ask questions.
        </div>
      )}
    </div>
  )
}
