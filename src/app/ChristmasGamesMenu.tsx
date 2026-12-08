interface ChristmasGamesMenuProps {
  onBack: () => void
  onStartSleighSums: () => void
}

export function ChristmasGamesMenu({ onBack, onStartSleighSums }: ChristmasGamesMenuProps) {
  return (
    <main className="game-menu dinosaur-games-menu christmas-games-menu">
      <header className="game-menu-header">
        <button className="menu-back-button" onClick={onBack}>← Temáticas</button>
        <h1>Navidad</h1>
        <h2>Elige un juego</h2>
      </header>
      <section className="dinosaur-games-list christmas-games-list" aria-label="Juegos de Navidad">
        <button className="game-menu-card dinosaur-game-card" onClick={onStartSleighSums}>
          <img src="logo_trineo_sumas.webp" alt="" />
          <span><strong>El trineo de las sumas</strong><small>Ayuda a Papá Noel a cargar regalos y practica las sumas.</small></span>
        </button>
      </section>
    </main>
  )
}
