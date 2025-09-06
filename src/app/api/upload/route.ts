import { NextRequest, NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import path from 'path'
import pdf from 'pdf-parse'
import { requireAuth } from '@/lib/auth-utils'
import { generateEmbeddings, chunkText, pineconeIndex } from '@/lib/ai-utils'

export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const authError = await requireAuth(req)
    if (authError) return authError

    const formData = await req.formData()
    const file = formData.get('pdf') as File
    
    if (!file) {
      return NextResponse.json(
        { error: 'No PDF file provided' },
        { status: 400 }
      )
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      return NextResponse.json(
        { error: 'Please upload a valid PDF file' },
        { status: 400 }
      )
    }

    // Save file to uploads directory
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const filename = `${Date.now()}-${file.name}`
    const filepath = path.join(process.cwd(), 'uploads', filename)
    
    await writeFile(filepath, buffer)

    // Extract text from PDF
    const pdfData = await pdf(buffer)
    const extractedText = pdfData.text

    if (!extractedText || extractedText.trim().length === 0) {
      return NextResponse.json(
        { error: 'Could not extract text from PDF. Please ensure the PDF contains readable text.' },
        { status: 400 }
      )
    }

    // Chunk the text
    const textChunks = chunkText(extractedText)
    
    // Generate embeddings and store in Pinecone
    const vectors = []
    for (let i = 0; i < textChunks.length; i++) {
      const chunk = textChunks[i]
      const embedding = await generateEmbeddings(chunk)
      
      vectors.push({
        id: `${filename}-chunk-${i}`,
        values: embedding,
        metadata: {
          text: chunk,
          filename: filename,
          chunkIndex: i,
        },
      })
    }

    // Store embeddings in Pinecone
    await pineconeIndex.upsert(vectors)

    return NextResponse.json({
      success: true,
      message: 'PDF processed and stored successfully',
      filename: filename,
      chunksProcessed: textChunks.length,
      textPreview: extractedText.substring(0, 200) + '...',
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to process PDF. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST to upload PDF files.' },
    { status: 405 }
  )
}
