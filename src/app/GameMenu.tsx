import { TreePine } from 'lucide-react'

interface GameMenuProps {
  onOpenChristmasGames: () => void
  onOpenDinosaurGames: () => void
  onStartFriendshipSignals: () => void
}

export function GameMenu({ onOpenChristmasGames, onOpenDinosaurGames, onStartFriendshipSignals }: GameMenuProps) {
  return (
    <main className="game-menu">
      <header className="game-menu-header">
        <h1 className="game-menu-logo">
          <img src="logo.png" alt="Juegos interactivos" />
        </h1>
        <h2>¿A qué quieres jugar hoy?</h2>
      </header>
      <section className="theme-menu-list" aria-label="Temáticas disponibles">
        <button className="theme-menu-card christmas-theme-card" onClick={onOpenChristmasGames}>
          <TreePine aria-hidden="true" className="christmas-theme-icon" strokeWidth={2.5} />
          <span>
            <strong>NAVIDAD</strong>
            <small>Juegos para aprender y disfrutar durante la Navidad</small>
            <em>Ver juegos</em>
          </span>
        </button>
        <button className="theme-menu-card dinosaur-theme-card" onClick={onOpenDinosaurGames}>
          <img src="logo_dinosaurios_no_texto.png" alt="" />
          <span>
            <strong>DINOSAURIOS</strong>
            <small>9 juegos para contar, leer y clasificar</small>
            <em>Ver 9 juegos</em>
          </span>
        </button>
        <button className="theme-menu-card friendship-theme-card" onClick={onStartFriendshipSignals}>
          <img src="amistad_no_texto.png" alt="" />
          <span>
            <strong>AMISTAD</strong>
            <small>Un juego para aprender a convivir</small>
            <em>Jugar ahora</em>
          </span>
        </button>
      </section>
    </main>
  )
}
