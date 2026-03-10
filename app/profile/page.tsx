import Image from 'next/image'
import { Settings, LogOut } from 'lucide-react'

export default function Profile() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Image
          src="/images/avatar.jpg"
          alt="User Avatar"
          width={80}
          height={80}
          className="rounded-full"
        />
        <div>
          <h1 className="text-2xl font-bold">John Doe</h1>
          <p className="text-gray-600">Food Lover</p>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Account Settings</h2>
        <ul className="space-y-4">
          <li>
            <button className="flex items-center text-gray-700 hover:text-orange-500">
              <Settings size={20} className="mr-2" />
              <span>Edit Profile</span>
            </button>
          </li>
          <li>
            <button className="flex items-center text-gray-700 hover:text-orange-500">
              <LogOut size={20} className="mr-2" />
              <span>Log Out</span>
            </button>
          </li>
        </ul>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">My Reviews</h2>
        {/* Add a list of user's reviews here */}
      </div>
    </div>
  )
}

