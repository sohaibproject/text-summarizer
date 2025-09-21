import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

// Initialize OpenAI client
// Make sure to set OPENAI_API_KEY in your .env.local file
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const { text } = await request.json()

    // Validate input
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text content is required and cannot be empty' },
        { status: 400 }
      )
    }

    // Check text length (OpenAI has token limits)
    if (text.length > 50000) {
      return NextResponse.json(
        { error: 'Text is too long. Please limit to 50,000 characters.' },
        { status: 400 }
      )
    }

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured' },
        { status: 500 }
      )
    }

    // Call OpenAI API to generate summary
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Using GPT-4 Omni Mini for cost efficiency
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that creates concise, accurate summaries of text. Create a summary that captures the main points and key information while being significantly shorter than the original text. Use clear, professional language.'
        },
        {
          role: 'user',
          content: `Please summarize the following text:\n\n${text}`
        }
      ],
      max_tokens: 1000,
      temperature: 0.3, // Lower temperature for more consistent summaries
    })

    const summary = completion.choices[0]?.message?.content

    if (!summary) {
      return NextResponse.json(
        { error: 'Failed to generate summary' },
        { status: 500 }
      )
    }

    // Return the summary
    return NextResponse.json({ 
      summary: summary.trim(),
      wordCount: {
        original: text.split(/\s+/).length,
        summary: summary.trim().split(/\s+/).length
      }
    })

  } catch (error) {
    console.error('Error in summarize API route:', error)
    
    // Handle specific OpenAI errors
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        return NextResponse.json(
          { error: 'Invalid OpenAI API key. Please check your configuration.' },
          { status: 401 }
        )
      }
      if (error.message.includes('quota')) {
        return NextResponse.json(
          { error: 'OpenAI API quota exceeded. Please try again later.' },
          { status: 429 }
        )
      }
    }

    // Generic error response
    return NextResponse.json(
      { error: 'An error occurred while generating the summary. Please try again.' },
      { status: 500 }
    )
  }
}

// Handle unsupported HTTP methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST to summarize text.' },
    { status: 405 }
  )
}