import Image from 'next/image'

const dummyStories = [
  { id: 1, username: 'user1', avatar: '/images/avatar1.jpg' },
  { id: 2, username: 'user2', avatar: '/images/avatar2.jpg' },
  { id: 3, username: 'user3', avatar: '/images/avatar3.jpg' },
  { id: 4, username: 'user4', avatar: '/images/avatar4.jpg' },
  { id: 5, username: 'user5', avatar: '/images/avatar5.jpg' },
]

export default function Stories() {
  return (
    <div className="flex space-x-4 p-4 bg-white rounded-lg shadow overflow-x-auto">
      {dummyStories.map((story) => (
        <div key={story.id} className="flex flex-col items-center space-y-1">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 to-pink-500 p-0.5">
            <div className="w-full h-full rounded-full border-2 border-white overflow-hidden">
              <Image
                src={story.avatar}
                alt={story.username}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <span className="text-xs">{story.username}</span>
        </div>
      ))}
    </div>
  )
}

