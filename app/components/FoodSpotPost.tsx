import Image from 'next/image'
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react'

interface Post {
  id: string
  user: {
    username: string
    avatar: string
  }
  image: string
  caption: string
  likes: number
  comments: number
}

export default function FoodSpotPost({ post }: { post: Post }) {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="flex items-center p-4">
        <Image
          src={post.user.avatar}
          alt={post.user.username}
          width={40}
          height={40}
          className="rounded-full"
        />
        <span className="ml-3 font-semibold">{post.user.username}</span>
      </div>
      <Image
        src={post.image}
        alt="Food spot"
        width={500}
        height={500}
        className="w-full h-auto"
      />
      <div className="p-4">
        <div className="flex justify-between mb-4">
          <div className="flex space-x-4">
            <Heart className="w-6 h-6" />
            <MessageCircle className="w-6 h-6" />
            <Send className="w-6 h-6" />
          </div>
          <Bookmark className="w-6 h-6" />
        </div>
        <p className="font-semibold mb-2">{post.likes} likes</p>
        <p>
          <span className="font-semibold">{post.user.username}</span> {post.caption}
        </p>
        <p className="text-gray-500 mt-2">View all {post.comments} comments</p>
      </div>
    </div>
  )
}

