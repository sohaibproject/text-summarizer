'use client'

import { useState } from 'react'

interface SummaryResponse {
  summary: string
  wordCount: {
    original: number
    summary: number
  }
}

interface ErrorResponse {
  error: string
}

export default function Home() {
  const [text, setText] = useState('')
  const [summary, setSummary] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [wordCount, setWordCount] = useState<{ original: number; summary: number } | null>(null)

  const handleSummarize = async () => {
    // Reset previous state
    setError('')
    setSummary('')
    setWordCount(null)

    // Validate input
    if (!text.trim()) {
      setError('Please enter some text to summarize.')
      return
    }

    if (text.length > 50000) {
      setError('Text is too long. Please limit to 50,000 characters.')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      })

      const data: SummaryResponse | ErrorResponse = await response.json()

      if (!response.ok) {
        const errorData = data as ErrorResponse
        throw new Error(errorData.error || 'Failed to summarize text')
      }

      const successData = data as SummaryResponse
      setSummary(successData.summary)
      setWordCount(successData.wordCount)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setText('')
    setSummary('')
    setError('')
    setWordCount(null)
  }

  const currentWordCount = text.trim() ? text.trim().split(/\s+/).length : 0

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Text Summarizer
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transform lengthy text into concise, meaningful summaries using advanced AI. 
            Perfect for articles, documents, and research papers.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          {/* Input Section */}
          <div className="mb-6">
            <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-2">
              Enter or paste your text below:
            </label>
            <textarea
              id="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your text here... (up to 50,000 characters)"
              className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              disabled={isLoading}
            />
            <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
              <span>Words: {currentWordCount.toLocaleString()}</span>
              <span>Characters: {text.length.toLocaleString()} / 50,000</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={handleSummarize}
              disabled={isLoading || !text.trim()}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Summarizing...
                </span>
              ) : (
                'Summarize Text'
              )}
            </button>
            <button
              onClick={handleClear}
              disabled={isLoading}
              className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Clear
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex">
                <svg className="h-5 w-5 text-red-400 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}

          {/* Summary Results */}
          {summary && (
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Summary</h2>
                {wordCount && (
                  <div className="text-sm text-gray-600">
                    Reduced from {wordCount.original.toLocaleString()} to {wordCount.summary.toLocaleString()} words
                    ({Math.round(((wordCount.original - wordCount.summary) / wordCount.original) * 100)}% reduction)
                  </div>
                )}
              </div>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{summary}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <button
                  onClick={() => navigator.clipboard.writeText(summary)}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
                >
                  Copy Summary to Clipboard
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by OpenAI GPT-4 • Built with Next.js 15 and Tailwind CSS</p>
        </div>
      </div>
    </main>
  )
}