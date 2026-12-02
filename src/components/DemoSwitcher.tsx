
import { RotateCcw } from 'lucide-react'
import { useApp } from '../context/useApp'

import '../styles/demo-switcher.css'

export default function DemoSwitcher() {
  const {
    users,
    currentUser,
    switchUser,
    resetDemo,
  } = useApp()

  function handleReset() {
    const confirmed = window.confirm(
      'Haluatko varmasti palauttaa demon alkutilaan?',
    )

    if (confirmed) {
      resetDemo()
    }
  }

  return (
    <section
      className="demo-switcher"
      aria-label="Demo-käyttäjän vaihtaminen"
    >
      <p className="demo-label">
        DEMO-KÄYTTÄJÄ
      </p>

      <div className="demo-users">
        {users.map((user) => (
          <button
            key={user.id}
            type="button"
            className={`demo-user-btn ${
              currentUser.id === user.id
                ? 'active'
                : ''
            }`}
            aria-pressed={
              currentUser.id === user.id
            }
            onClick={() => switchUser(user.id)}
          >
            <span className="demo-user-name">
              {user.name}
            </span>

            <span className="demo-user-role">
              {user.role === 'manager'
                ? 'Palveluvastaava'
                : 'Työntekijä'}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="demo-reset-btn"
        onClick={handleReset}
      >
        <RotateCcw size={14} />
        Palauta demo alkutilaan
      </button>
    </section>
  )
}
