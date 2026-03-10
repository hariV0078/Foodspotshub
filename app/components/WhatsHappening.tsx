export default function WhatsHappening() {
  const trendingTopics = [
    { id: 1, topic: '#FoodieLife', tweets: '10.5K' },
    { id: 2, topic: 'MasterChef', tweets: '5,234', category: 'TV Shows' },
    { id: 3, topic: '#NewRestaurantAlert', tweets: '3,120' },
    { id: 4, topic: 'Vegan Recipes', tweets: '2,890', category: 'Food' },
    { id: 5, topic: '#WeekendBrunch', tweets: '1,543' },
  ]

  return (
    <div className="bg-gray-100 rounded-lg p-4">
      <h2 className="font-bold text-xl mb-4">What's happening</h2>
      {trendingTopics.map((topic) => (
        <div key={topic.id} className="mb-4">
          {topic.category && <p className="text-sm text-gray-500">Trending in {topic.category}</p>}
          <p className="font-bold">{topic.topic}</p>
          <p className="text-sm text-gray-500">{topic.tweets} Tweets</p>
        </div>
      ))}
    </div>
  )
}

