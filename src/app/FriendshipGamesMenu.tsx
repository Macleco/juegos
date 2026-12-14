interface FriendshipGamesMenuProps {
  onBack: () => void
  onStartFriendshipSignals: () => void
}

export function FriendshipGamesMenu({ onBack, onStartFriendshipSignals }: FriendshipGamesMenuProps) {
  return (
    <main className="game-menu dinosaur-games-menu friendship-games-menu">
      <header className="game-menu-header">
        <button className="menu-back-button" onClick={onBack}>← Temáticas</button>
        <h1>Amistad</h1>
        <h2>Elige un juego</h2>
      </header>
      <section className="dinosaur-games-list friendship-games-list" aria-label="Juegos de amistad">
        <button className="game-menu-card dinosaur-game-card friendship-game-card" onClick={onStartFriendshipSignals}>
          <img src="logo_senales_amistades.webp" alt="" />
          <span><strong>Señales de mis amistades</strong><small>Clasifica situaciones para aprender a convivir.</small></span>
        </button>
      </section>
    </main>
  )
}
