import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth-utils'
import { openai, searchSimilarContent } from '@/lib/ai-utils'

export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const authError = await requireAuth(req)
    if (authError) return authError

    const { question } = await req.json()
    
    if (!question || question.trim().length === 0) {
      return NextResponse.json(
        { error: 'Please provide a valid question' },
        { status: 400 }
      )
    }

    // Search for similar content in Pinecone
    const similarChunks = await searchSimilarContent(question, 5)
    
    if (similarChunks.length === 0) {
      return NextResponse.json({
        answer: "I couldn't find any relevant information in the uploaded PDFs to answer your question. Please make sure you've uploaded a PDF first, or try rephrasing your question.",
        sources: [],
      })
    }

    // Extract text from similar chunks
    const contextTexts = similarChunks
      .map(match => match.metadata?.text)
      .filter(text => text)
      .join('\n\n')

    // Generate answer using OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a helpful assistant that answers questions based on the provided PDF content. 
          Use only the information from the provided context to answer questions. 
          If the context doesn't contain enough information to answer the question, say so clearly.
          Be concise but thorough in your responses.`,
        },
        {
          role: 'user',
          content: `Context from PDF(s):\n${contextTexts}\n\nQuestion: ${question}`,
        },
      ],
      temperature: 0.1,
      max_tokens: 500,
    })

    const answer = completion.choices[0]?.message?.content || 'Sorry, I could not generate an answer.'

    // Prepare source information
    const sources = similarChunks.map((match, index) => ({
      id: index + 1,
      filename: match.metadata?.filename || 'Unknown',
      relevanceScore: Math.round((match.score || 0) * 100) / 100,
      textPreview: (typeof match.metadata?.text === 'string' ? match.metadata.text.substring(0, 150) + '...' : ''),
    }))

    return NextResponse.json({
      answer,
      sources,
      question,
    })

  } catch (error) {
    console.error('Question processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process your question. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST to ask questions.' },
    { status: 405 }
  )
}
