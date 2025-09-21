# AI Text Summarizer

A modern, production-ready web application that uses OpenAI's GPT-4 to summarize text content. Built with Next.js 15, TypeScript, and Tailwind CSS.

## ✨ Features

- **Clean, Modern UI**: Beautiful and responsive design with Tailwind CSS
- **AI-Powered Summarization**: Uses OpenAI GPT-4 for high-quality text summaries
- **Real-time Analytics**: Shows word count reduction and processing statistics
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Visual feedback during API processing
- **Copy to Clipboard**: Easy sharing of generated summaries
- **Production Ready**: Optimized for deployment on Vercel

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17.0 or higher
- An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### 1. Clone and Install

```bash
# Clone the repository (if using git)
git clone <your-repo-url>
cd ai-text-summarizer

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy the environment template
copy .env.example .env.local

# Edit .env.local and add your OpenAI API key
# OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Dependencies

This project uses the latest versions of:

- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript 5.6** - Type safety and development experience
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **OpenAI SDK 4.67** - Official OpenAI API client

### Install Dependencies

```bash
# Core dependencies
npm install next@^15.0.3 react@^19.0.0 react-dom@^19.0.0 openai@^4.67.3

# Development dependencies
npm install -D @types/node@^22.9.0 @types/react@^19.0.1 @types/react-dom@^19.0.1 typescript@^5.6.3 eslint@^8.57.1 eslint-config-next@^15.0.3 tailwindcss@^3.4.14 autoprefixer@^10.4.20 postcss@^8.4.48
```

## 🛠️ Project Structure

```
ai-text-summarizer/
├── app/
│   ├── api/
│   │   └── summarize/
│   │       └── route.ts          # OpenAI API integration
│   ├── globals.css               # Tailwind CSS imports
│   ├── layout.tsx                # Root layout component
│   └── page.tsx                  # Main page component
├── .env.example                  # Environment variables template
├── .env.local                    # Your environment variables (create this)
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies and scripts
├── postcss.config.js            # PostCSS configuration
├── README.md                    # Project documentation
├── tailwind.config.js           # Tailwind CSS configuration
└── tsconfig.json                # TypeScript configuration
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Required: Your OpenAI API key
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### OpenAI Configuration

The app uses GPT-4 Omni Mini for cost efficiency while maintaining quality. You can modify the model in `app/api/summarize/route.ts`:

```typescript
const completion = await openai.chat.completions.create({
  model: 'gpt-4o-mini', // Change model here if needed
  // ... other configuration
})
```

Available models:
- `gpt-4o-mini` (recommended - cost efficient)
- `gpt-4o` (higher quality, more expensive)
- `gpt-4-turbo` (alternative option)

## 🚀 Deployment to Vercel

### Method 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel

# Follow the prompts to connect your project
```

### Method 2: GitHub Integration

1. Push your code to a GitHub repository
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project" and select your repository
4. Vercel will automatically detect Next.js and configure build settings

### Environment Variables on Vercel

After deployment, add your environment variables:

1. Go to your Vercel dashboard
2. Select your project
3. Navigate to **Settings** → **Environment Variables**
4. Add:
   - **Name**: `OPENAI_API_KEY`
   - **Value**: `sk-your-actual-api-key-here`
   - **Environment**: Production (and Preview if desired)

### Vercel Configuration

The project includes optimized settings for Vercel:

- **Framework Preset**: Next.js (auto-detected)
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)
- **Install Command**: `npm install` (default)

## 🎨 Customization

### Styling

The app uses Tailwind CSS for styling. Key customization points:

```css
/* app/globals.css - Customize CSS variables */
:root {
  --background: #ffffff;
  --foreground: #171717;
}
```

### UI Components

Main components are in `app/page.tsx`:
- Textarea for input
- Loading spinner animation
- Error message display
- Summary results with statistics

### API Behavior

Modify `app/api/summarize/route.ts` to:
- Change summarization prompts
- Adjust token limits
- Modify error handling
- Add rate limiting

## 📊 Usage Limits

- **Text Input**: Up to 50,000 characters
- **API Calls**: Limited by your OpenAI API quota
- **Rate Limiting**: Implement as needed for production

## 🔒 Security Features

- Environment variables for API keys
- Input validation and sanitization
- Error handling without exposing sensitive data
- Security headers configured in `next.config.js`
- No client-side API key exposure

## 🐛 Troubleshooting

### Common Issues

1. **"OpenAI API key is not configured"**
   - Ensure `.env.local` exists with valid `OPENAI_API_KEY`
   - Restart the development server after adding environment variables

2. **TypeScript errors during development**
   - Run `npm install` to ensure all dependencies are installed
   - The errors should resolve after dependencies are installed

3. **Build failures on Vercel**
   - Ensure environment variables are set in Vercel dashboard
   - Check build logs for specific error messages

4. **API quota exceeded**
   - Check your OpenAI account usage and billing
   - Consider implementing rate limiting for production

### Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📝 API Usage

The summarization API endpoint accepts POST requests:

```javascript
// Example API call
const response = await fetch('/api/summarize', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ text: 'Your text to summarize...' }),
})

const data = await response.json()
```

**Response format:**
```json
{
  "summary": "Generated summary text...",
  "wordCount": {
    "original": 500,
    "summary": 125
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment Documentation](https://vercel.com/docs)

---

**Built with ❤️ using Next.js 15, React 19, and OpenAI GPT-4**