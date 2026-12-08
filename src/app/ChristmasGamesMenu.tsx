import { Gift, TreePine } from 'lucide-react'

interface ChristmasGamesMenuProps {
  onBack: () => void
}

export function ChristmasGamesMenu({ onBack }: ChristmasGamesMenuProps) {
  return (
    <main className="game-menu christmas-games-menu">
      <header className="game-menu-header">
        <button className="menu-back-button" onClick={onBack}>← Temáticas</button>
        <TreePine aria-hidden="true" className="christmas-menu-icon" strokeWidth={2.5} />
        <h1>Navidad</h1>
        <h2>Juegos de Navidad</h2>
      </header>
      <section className="christmas-empty-state" aria-label="Juegos de Navidad">
        <Gift aria-hidden="true" strokeWidth={2.5} />
        <p>Muy pronto añadiremos nuevos juegos para celebrar la Navidad.</p>
      </section>
    </main>
  )
}
