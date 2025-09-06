# PDF Q&A Application

A Next.js application that allows users to upload PDF documents and ask questions about their content using AI-powered retrieval and question answering.

## Features

- **User Authentication**: Simple credential-based authentication
- **PDF Upload**: Upload and process PDF documents
- **Text Extraction**: Extract text content from PDFs
- **Vector Embeddings**: Generate embeddings using OpenAI API
- **Vector Storage**: Store embeddings in Pinecone vector database
- **Question Answering**: Ask questions and get AI-powered answers based on PDF content
- **Responsive UI**: Clean and responsive user interface

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Authentication**: NextAuth.js
- **PDF Processing**: pdf-parse
- **AI**: OpenAI GPT-3.5-turbo and text-embedding-ada-002
- **Vector Database**: Pinecone
- **File Upload**: Multer

## Setup Instructions

### Prerequisites

1. Node.js (v18 or later)
2. npm or yarn
3. OpenAI API key
4. Pinecone account and API key

### Installation

1. Clone or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory with the following variables:
   ```env
   NEXTAUTH_SECRET=your-secret-key-here-replace-in-production
   NEXTAUTH_URL=http://localhost:3000
   
   OPENAI_API_KEY=your-openai-api-key-here
   PINECONE_API_KEY=your-pinecone-api-key-here
   PINECONE_ENVIRONMENT=your-pinecone-environment-here
   PINECONE_INDEX_NAME=pdf-embeddings
   ```

4. Set up Pinecone:
   - Create a Pinecone account at [https://www.pinecone.io/](https://www.pinecone.io/)
   - Create a new index with:
     - Index Name: `pdf-embeddings` (or match your env variable)
     - Dimensions: `1536` (for OpenAI text-embedding-ada-002)
     - Metric: `cosine`

## Getting Started
5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Authentication
- Default credentials:
  - Username: `admin`
  - Password: `password123`

### Uploading PDFs
1. Sign in to the application
2. Use the "Upload PDF Document" section
3. Select a PDF file and click "Upload and Process PDF"
4. Wait for the processing to complete

### Asking Questions
1. After uploading a PDF, use the "Ask a Question" section
2. Enter your question about the PDF content
3. Click "Ask Question" to get an AI-powered answer
4. View the answer along with source references

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXTAUTH_SECRET` | Secret for NextAuth.js sessions | `your-secret-key` |
| `NEXTAUTH_URL` | Base URL for authentication | `http://localhost:3000` |
| `OPENAI_API_KEY` | OpenAI API key | `sk-...` |
| `PINECONE_API_KEY` | Pinecone API key | `your-pinecone-key` |
| `PINECONE_ENVIRONMENT` | Pinecone environment | `us-west1-gcp` |
| `PINECONE_INDEX_NAME` | Pinecone index name | `pdf-embeddings` |

## Security Features

- Protected API routes with authentication
- Session-based access control
- File type validation for uploads
- Secure credential handling
