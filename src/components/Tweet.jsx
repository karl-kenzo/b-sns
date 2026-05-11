function timeAgo(iso) {
  const diff = Date.now() - new Date(iso)
  if (diff < 60000) return 'たった今'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分前`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}時間前`
  return new Date(iso).toLocaleDateString('ja-JP')
}

export default function Tweet({ tweet, currentUser, onDelete, onLike }) {
  return (
    <article className="tweet">
      <div className="tweet-avatar">{tweet.username[0].toUpperCase()}</div>
      <div className="tweet-body">
        <div className="tweet-header">
          <span className="tweet-name">@{tweet.username}</span>
          <span className="tweet-time">{timeAgo(tweet.createdAt)}</span>
        </div>
        <p className="tweet-content">{tweet.content}</p>
        <div className="tweet-actions">
          <button className="action like" onClick={() => onLike(tweet.id)}>
            ♡ {tweet.likes}
          </button>
          {tweet.username === currentUser.username && (
            <button className="action delete" onClick={() => onDelete(tweet.id)}>
              🗑 削除
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
