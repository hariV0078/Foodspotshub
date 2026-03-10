import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const body = await req.json()
  const { messages } = body

  // TODO: Implement actual AI processing here
  // This is a mock response
  const aiResponse = "I'm an AI assistant. How can I help you find great food spots today?"

  return NextResponse.json({ message: aiResponse })
}

