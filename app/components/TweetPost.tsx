import Image from 'next/image'
import { MessageCircle, Repeat2, Heart, Upload, MoreHorizontal } from 'lucide-react'

interface Tweet {
  id: string
  user: {
    name: string
    username: string
    avatar: string
  }
  content: string
  image?: string
  timestamp: string
  retweets: number
  likes: number
  replies: number
}

export default function TweetPost({ tweet }: { tweet: Tweet }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:bg-gray-50 transition-colors duration-200">
      <div className="flex space-x-3">
        <Image
          src={tweet.user.avatar}
          alt={tweet.user.name}
          width={48}
          height={48}
          className="rounded-full"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-bold hover:underline">{tweet.user.name}</span>
              <span className="text-gray-500">@{tweet.user.username}</span>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500 hover:underline">{tweet.timestamp}</span>
            </div>
            <button className="text-gray-500 hover:text-blue-500">
              <MoreHorizontal size={18} />
            </button>
          </div>
          <p className="mt-2 text-gray-900">{tweet.content}</p>
          {tweet.image && (
            <div className="mt-3 rounded-lg overflow-hidden">
              <Image
                src={tweet.image}
                alt="Tweet image"
                width={500}
                height={300}
                className="w-full h-auto"
              />
            </div>
          )}
          <div className="flex justify-between mt-3 text-gray-500 max-w-md">
            <button className="flex items-center space-x-2 hover:text-blue-500 group">
              <div className="p-2 rounded-full group-hover:bg-blue-100">
                <MessageCircle size={18} />
              </div>
              <span>{tweet.replies}</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-green-500 group">
              <div className="p-2 rounded-full group-hover:bg-green-100">
                <Repeat2 size={18} />
              </div>
              <span>{tweet.retweets}</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-red-500 group">
              <div className="p-2 rounded-full group-hover:bg-red-100">
                <Heart size={18} />
              </div>
              <span>{tweet.likes}</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-blue-500 group">
              <div className="p-2 rounded-full group-hover:bg-blue-100">
                <Upload size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

