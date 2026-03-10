'use client'

import { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
import { Button } from "../../components/ui/button"
import { Textarea } from "../../components/ui/textarea"
import { Image, MapPin, Smile, Calendar } from 'lucide-react'

export default function ComposeTweet() {
  const [tweetContent, setTweetContent] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement tweet submission
    console.log('Tweet submitted:', tweetContent)
    setTweetContent('')
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-4">
          <Avatar>
            <AvatarImage src="/images/avatars/user-avatar.jpg" alt="Your Avatar" />
            <AvatarFallback>YA</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea
              placeholder="What's happening in the food world?"
              value={tweetContent}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setTweetContent(e.target.value)}
              className="w-full mb-2 border-none focus:ring-0 text-xl"
              rows={3}
            />
            <div className="flex justify-between items-center">
              <div className="flex space-x-2 text-blue-500">
                <button type="button" className="hover:bg-blue-100 p-2 rounded-full">
                  <Image size={20} />
                </button>
                <button type="button" className="hover:bg-blue-100 p-2 rounded-full">
                  <MapPin size={20} />
                </button>
                <button type="button" className="hover:bg-blue-100 p-2 rounded-full">
                  <Smile size={20} />
                </button>
                <button type="button" className="hover:bg-blue-100 p-2 rounded-full">
                  <Calendar size={20} />
                </button>
              </div>
              <Button type="submit" disabled={!tweetContent.trim()} className="rounded-full">
                Tweet
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

