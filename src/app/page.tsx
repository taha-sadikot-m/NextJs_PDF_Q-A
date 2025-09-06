'use client'

import { useSession, signIn, signOut } from 'next-auth/react'
import PdfUpload from '@/components/PdfUpload'
import QuestionForm from '@/components/QuestionForm'

export default function Home() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">PDF Q&A Application</h1>
            <div className="flex items-center space-x-4">
              {session ? (
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Welcome, {session.user?.name}!</span>
                  <button
                    onClick={() => signOut()}
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => signIn()}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {session ? (
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
              <PdfUpload />
              <QuestionForm />
            </div>
          ) : (
            <div className="text-center py-12">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                Welcome to PDF Q&A
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Upload PDF documents and ask questions about their content using AI-powered 
                retrieval and question answering. Sign in to get started.
              </p>
              <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
                <h3 className="text-lg font-semibold mb-4">How it works:</h3>
                <ol className="text-left list-decimal list-inside space-y-2 text-gray-700">
                  <li>Sign in to your account</li>
                  <li>Upload a PDF document</li>
                  <li>The system extracts and processes the text</li>
                  <li>Ask questions about the content</li>
                  <li>Get AI-powered answers based on the document</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
