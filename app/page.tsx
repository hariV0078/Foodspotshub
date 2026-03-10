import TweetPost from './components/TweetPost'
import WhatsHappening from './components/WhatsHappening'
import ComposeTweet from './components/ComposeTweet'
import { dummyTweets } from './data/dummyData'
import WhoToFollow from './components/WhoToFollow'

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto flex">
      <div className="flex-grow max-w-2xl">
        <ComposeTweet />
        <div className="space-y-4">
          {dummyTweets.map((tweet) => (
            <TweetPost key={tweet.id} tweet={tweet} />
          ))}
        </div>
      </div>
      <div className="ml-8 w-80 hidden lg:block">
        <div className="sticky top-20">
          <WhatsHappening />
          <div className="mt-4">
            <WhoToFollow />
          </div>
        </div>
      </div>
    </div>
  )
}

