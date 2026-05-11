import { useState, useEffect } from 'react'
import TweetBox from './TweetBox'
import Tweet from './Tweet'

const STORAGE_KEY = 'xclone_tweets'

export default function Feed({ user, onLogout }) {
  const [tweets, setTweets] = useState([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setTweets(JSON.parse(saved))
    } catch { /* ストレージエラーは無視 */ }
  }, [])

  const save = (next) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setTweets(next)
  }

  const addTweet = (content) => {
    save([{ id: Date.now().toString(), content, username: user.username, createdAt: new Date().toISOString(), likes: 0 }, ...tweets])
  }

  const deleteTweet = (id) => save(tweets.filter(t => t.id !== id))

  const likeTweet = (id) => save(tweets.map(t => t.id === id ? { ...t, likes: t.likes + 1 } : t))

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">𝕏</div>
        <nav>
          <div className="nav-item">🏠 ホーム</div>
        </nav>
        <div className="user-card">
          <div className="avatar">{user.username[0].toUpperCase()}</div>
          <div className="user-meta">
            <span className="user-display">@{user.username}</span>
            <button className="logout-btn" onClick={onLogout}>ログアウト</button>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="main-header">
          <h1>ホーム</h1>
        </header>
        <TweetBox user={user} onTweet={addTweet} />
        <div className="feed">
          {tweets.length === 0
            ? <p className="empty">まだ投稿がありません。最初のつぶやきをどうぞ！</p>
            : tweets.map(t => (
                <Tweet key={t.id} tweet={t} currentUser={user} onDelete={deleteTweet} onLike={likeTweet} />
              ))
          }
        </div>
      </main>
    </div>
  )
}
