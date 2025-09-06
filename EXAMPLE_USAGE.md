# Example Usage Guide

## Testing the PDF Q&A Application

### Step 1: Environment Setup
Make sure you have set up your `.env.local` file with:
```env
NEXTAUTH_SECRET=demo-secret-key-change-in-production
NEXTAUTH_URL=http://localhost:3000

OPENAI_API_KEY=sk-your-actual-openai-api-key-here
PINECONE_API_KEY=your-actual-pinecone-api-key-here
PINECONE_ENVIRONMENT=us-west1-gcp
PINECONE_INDEX_NAME=pdf-embeddings
```

### Step 2: Start the Application
```bash
npm run dev
```

### Step 3: Login
- Navigate to http://localhost:3000
- Click "Sign In"
- Use credentials:
  - Username: admin
  - Password: password123

### Step 4: Upload a PDF
1. Click on the file input in the "Upload PDF Document" section
2. Select a PDF file from your computer
3. Click "Upload and Process PDF"
4. Wait for processing (this may take a few moments)

### Step 5: Ask Questions
1. In the "Ask a Question" section, type questions like:
   - "What is the main topic of this document?"
   - "Can you summarize the key points?"
   - "What are the conclusions mentioned?"
2. Click "Ask Question"
3. View the AI-generated answer with source references

### Example Questions to Try:
- General: "What is this document about?"
- Specific: "What data or statistics are mentioned?"
- Analytical: "What are the main arguments presented?"
- Detailed: "Can you explain [specific concept] mentioned in the document?"

### Troubleshooting:
- If upload fails, ensure the file is a valid PDF with readable text
- If questions return no results, make sure you've uploaded a PDF first
- Check browser console for any error messages
- Verify your API keys are correct in .env.local
