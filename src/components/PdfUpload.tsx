'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'

interface UploadResponse {
  success: boolean
  message: string
  filename: string
  chunksProcessed: number
  textPreview: string
}

export default function PdfUpload() {
  const { data: session } = useSession()
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null)
  const [error, setError] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile)
        setError('')
        setUploadResult(null)
      } else {
        setError('Please select a valid PDF file')
        setFile(null)
      }
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a PDF file first')
      return
    }

    if (!session) {
      setError('Please sign in to upload files')
      return
    }

    setUploading(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('pdf', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setUploadResult(result)
        setFile(null)
        // Reset file input
        const fileInput = document.getElementById('pdf-file') as HTMLInputElement
        if (fileInput) fileInput.value = ''
      } else {
        setError(result.error || 'Upload failed')
      }
    } catch (error) {
      setError('Network error. Please check your connection and try again.')
      console.error('Upload error:', error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Upload PDF Document</h2>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="pdf-file" className="block text-sm font-medium text-gray-700 mb-2">
            Select PDF File
          </label>
          <input
            id="pdf-file"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-md file:border-0
                      file:text-sm file:font-medium
                      file:bg-indigo-50 file:text-indigo-700
                      hover:file:bg-indigo-100"
          />
        </div>

        {file && (
          <div className="text-sm text-gray-600">
            Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={!file || uploading || !session}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? 'Processing...' : 'Upload and Process PDF'}
        </button>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {uploadResult && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            <h3 className="font-semibold">Upload Successful!</h3>
            <p className="text-sm mt-1">{uploadResult.message}</p>
            <p className="text-sm">Processed {uploadResult.chunksProcessed} text chunks</p>
            <details className="mt-2">
              <summary className="cursor-pointer text-sm font-medium">Text Preview</summary>
              <p className="text-xs mt-1 text-gray-600">{uploadResult.textPreview}</p>
            </details>
          </div>
        )}

        {!session && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
            Please sign in to upload PDF files.
          </div>
        )}
      </div>
    </div>
  )
}
