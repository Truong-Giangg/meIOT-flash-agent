# E-Commerce Web Application with AI-Powered Development Pipeline

This is a Next.js-based e-commerce web application featuring an automated development pipeline using Aider AI and Gemini Flash model. When a GitHub issue is created, the AI agent automatically analyzes the issue, fixes the code, commits changes, and deploys to Vercel.

## Features

- Product catalog with add to cart functionality
- Shopping cart management
- Responsive design with Tailwind CSS
- AI-powered code fixes via GitHub Issues
- Automatic deployment to Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.9+ (for Aider)
- GitHub repository with Actions enabled
- Vercel account for deployment

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### AI Pipeline Setup

1. **Set up GitHub Secrets:**
   - `GEMINI_API_KEY`: Your Google Gemini API key
   - `VERCEL_TOKEN`: Vercel deployment token
   - `VERCEL_ORG_ID`: Vercel organization ID
   - `VERCEL_PROJECT_ID`: Vercel project ID

2. **Configure Vercel:**
   - Connect your GitHub repository to Vercel
   - Set the build command to `npm run build`
   - Set the output directory to `.next`

3. **Create GitHub Issues:**
   - Create issues describing bugs or features
   - The AI agent will automatically process new issues and deploy fixes

## Project Structure

```
├── app/
│   ├── components/          # Reusable components
│   ├── context/            # React context providers
│   ├── data/               # Static data files
│   ├── cart/               # Cart page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── .github/
│   └── workflows/          # GitHub Actions workflows
├── .aider_history.md       # AI conversation history
└── public/                 # Static assets
```

## AI Development Workflow

1. User creates a GitHub issue with bug report or feature request
2. GitHub Action triggers on issue creation
3. Aider AI analyzes the issue using Gemini Flash model
4. AI generates and applies code fixes
5. Changes are committed with reference to the issue
6. Application is automatically deployed to Vercel
7. Context is preserved in `.aider_history.md` for future issues

## Technologies Used

- **Frontend:** Next.js 14, React, TypeScript, Tailwind CSS
- **AI:** Aider with Google Gemini Flash
- **Deployment:** Vercel
- **CI/CD:** GitHub Actions

## Contributing

Create a GitHub issue to report bugs or request features. The AI agent will assist with code fixes and improvements.
