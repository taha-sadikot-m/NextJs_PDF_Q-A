import OpenAI from 'openai'
import { Pinecone } from '@pinecone-database/pinecone'

// Initialize OpenAI
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Initialize Pinecone
export const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY!,
})

export const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME!)

// Function to generate embeddings
export async function generateEmbeddings(text: string) {
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-ada-002',
      input: text,
    })
    return response.data[0].embedding
  } catch (error) {
    console.error('Error generating embeddings:', error)
    throw error
  }
}

// Function to chunk text into smaller pieces
export function chunkText(text: string, chunkSize: number = 1000): string[] {
  const sentences = text.split('. ')
  const chunks: string[] = []
  let currentChunk = ''

  for (const sentence of sentences) {
    if (currentChunk.length + sentence.length < chunkSize) {
      currentChunk += sentence + '. '
    } else {
      if (currentChunk) {
        chunks.push(currentChunk.trim())
      }
      currentChunk = sentence + '. '
    }
  }

  if (currentChunk) {
    chunks.push(currentChunk.trim())
  }

  return chunks
}

// Function to search similar content
export async function searchSimilarContent(query: string, topK: number = 5) {
  try {
    const queryEmbedding = await generateEmbeddings(query)
    
    const searchResult = await pineconeIndex.query({
      vector: queryEmbedding,
      topK,
      includeMetadata: true,
    })

    return searchResult.matches || []
  } catch (error) {
    console.error('Error searching similar content:', error)
    throw error
  }
}
