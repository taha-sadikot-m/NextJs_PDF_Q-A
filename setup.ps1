# Development Setup Script

Write-Host "Setting up PDF Q&A Application..." -ForegroundColor Green

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "Node.js version: $nodeVersion" -ForegroundColor Blue
} catch {
    Write-Host "Node.js is not installed. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "Dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Check if .env.local exists
if (Test-Path ".env.local") {
    Write-Host ".env.local file exists" -ForegroundColor Green
} else {
    Write-Host "Creating .env.local template..." -ForegroundColor Yellow
    @"
NEXTAUTH_SECRET=demo-secret-key-change-in-production
NEXTAUTH_URL=http://localhost:3000

OPENAI_API_KEY=your-openai-api-key-here
PINECONE_API_KEY=your-pinecone-api-key-here
PINECONE_ENVIRONMENT=your-pinecone-environment-here
PINECONE_INDEX_NAME=pdf-embeddings
"@ | Out-File -FilePath ".env.local" -Encoding UTF8
    
    Write-Host "Please update the .env.local file with your actual API keys" -ForegroundColor Red
}

Write-Host "Setup complete!" -ForegroundColor Green
Write-Host "Run 'npm run dev' to start the development server" -ForegroundColor Blue
