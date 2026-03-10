import Image from 'next/image'
import { Button } from "../../components/ui/button"
import { dummyUsers } from '../data/dummyData'

export default function WhoToFollow() {
  return (
    <div className="bg-gray-100 rounded-lg p-4">
      <h2 className="font-bold text-xl mb-4">Who to follow</h2>
      {dummyUsers.map((user) => (
        <div key={user.id} className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Image
              src={user.avatar}
              alt={user.name}
              width={48}
              height={48}
              className="rounded-full mr-3"
            />
            <div>
              <p className="font-bold">{user.name}</p>
              <p className="text-gray-500">@{user.username}</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            Follow
          </Button>
        </div>
      ))}
    </div>
  )
}

