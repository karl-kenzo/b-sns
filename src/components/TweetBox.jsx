import { useState } from 'react'

const MAX = 280

export default function TweetBox({ user, onTweet }) {
  const [content, setContent] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!content.trim() || content.length > MAX) return
    onTweet(content.trim())
    setContent('')
  }

  const remaining = MAX - content.length

  return (
    <div className="tweet-box">
      <div className="avatar">{user.username[0].toUpperCase()}</div>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="いま何してる？"
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={3}
        />
        <div className="tweet-box-footer">
          <span className={`char-count ${remaining < 20 ? 'warn' : ''} ${remaining < 0 ? 'over' : ''}`}>
            {remaining}
          </span>
          <button type="submit" disabled={!content.trim() || content.length > MAX}>
            ポスト
          </button>
        </div>
      </form>
    </div>
  )
}
