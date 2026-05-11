import { useState } from 'react'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [key, setKey] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim()) { setError('ユーザー名を入力してください'); return }
    if (!onLogin(username.trim(), key)) setError('ログインキーが正しくありません')
  }

  const clearError = () => setError('')

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="logo">𝕏</div>
        <h2>サインイン</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="ユーザー名"
            value={username}
            onChange={e => { setUsername(e.target.value); clearError() }}
            autoFocus
          />
          <input
            type="password"
            placeholder="ログインキー"
            value={key}
            onChange={e => { setKey(e.target.value); clearError() }}
          />
          {error && <p className="error-msg">{error}</p>}
          <button type="submit">ログイン</button>
        </form>
        <p className="hint">デモ用キー: <code>demo1234</code></p>
      </div>
    </div>
  )
}
