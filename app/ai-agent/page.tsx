'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'

export default function AIAgentPage() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([])
  const [input, setInput] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMessages = [
      ...messages,
      { role: 'user', content: input },
    ]
    setMessages(newMessages)
    setInput('')

    // TODO: Implement actual API call to AI agent
    const response = await fetch('/api/ai-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: newMessages }),
    })

    const data = await response.json()
    setMessages([...newMessages, { role: 'assistant', content: data.message }])
  }

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col">
      <h1 className="text-2xl font-bold mb-4">AI Food Spot Assistant</h1>
      <div className="flex-1 overflow-y-auto mb-4 bg-gray-100 rounded-lg p-4">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block p-2 rounded-lg ${msg.role === 'user' ? 'bg-orange-100' : 'bg-white'}`}>
              {msg.content}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about food spots..."
          className="flex-1 p-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <button
          type="submit"
          className="bg-orange-500 text-white p-2 rounded-r-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  )
}

