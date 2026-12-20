interface ChristmasGamesMenuProps {
  onStartChristmasIntruder: () => void
  onStartChristmasWords: () => void
  onBack: () => void
  onStartSleighSums: () => void
  onStartSleighSubtractions: () => void
}

export function ChristmasGamesMenu({ onStartChristmasIntruder, onStartChristmasWords, onBack, onStartSleighSums, onStartSleighSubtractions }: ChristmasGamesMenuProps) {
  return (
    <main className="game-menu dinosaur-games-menu christmas-games-menu">
      <header className="game-menu-header">
        <button className="menu-back-button" onClick={onBack}>← Temáticas</button>
        <h1>Navidad</h1>
        <h2>Elige un juego</h2>
      </header>
      <section className="dinosaur-games-list christmas-games-list" aria-label="Juegos de Navidad">
        <button className="game-menu-card dinosaur-game-card" onClick={onStartChristmasIntruder}><img src="logo_intruso.png" alt="" /><span><strong>El intruso navideño</strong><small>Encuentra la imagen diferente.</small></span></button>
        <button className="game-menu-card dinosaur-game-card" onClick={onStartChristmasWords}><img src="logo_palabras_navidenas.webp" alt="" /><span><strong>Palabras Navideñas</strong><small>Relaciona cada palabra con su imagen.</small></span></button>
        <button className="game-menu-card dinosaur-game-card" onClick={onStartSleighSums}>
          <img src="logo_trineo_sumas.webp" alt="" />
          <span><strong>El trineo de las sumas</strong><small>Ayuda a Papá Noel a cargar regalos y practica las sumas.</small></span>
        </button>
        <button className="game-menu-card dinosaur-game-card" onClick={onStartSleighSubtractions}>
          <img src="logo_trineo_restas.png" alt="" />
          <span><strong>El trineo de las restas</strong><small>Ayuda a Papá Noel a quitar regalos y practica las restas.</small></span>
        </button>
      </section>
    </main>
  )
}
