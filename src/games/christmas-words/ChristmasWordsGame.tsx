import { DndContext, PointerSensor, useDraggable, useDroppable, useSensor, useSensors } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { useState } from 'react'
import { GameHeader } from '../../components/GameHeader'
import { Modal } from '../../components/Modal'
import { ProgressIndicator } from '../../components/ProgressIndicator'
import { createGameState, matchWord, selectRound } from './game-state'

const words = [
  { id: 'belen', name: 'BELÉN' }, { id: 'galleta', name: 'GALLETA' },
  { id: 'baston', name: 'BASTÓN' }, { id: 'camello', name: 'CAMELLO' },
  { id: 'trineo', name: 'TRINEO' },
  { id: 'papa-noel', name: 'PAPÁ NOEL' }, { id: 'bola', name: 'BOLA' },
  { id: 'corona', name: 'CORONA' }, { id: 'guirnalda', name: 'GUIRNALDA' },
  { id: 'reno', name: 'RENO' }, { id: 'carta', name: 'CARTA' },
  { id: 'vela', name: 'VELA' }, { id: 'gorro', name: 'GORRO' },
  { id: 'turron', name: 'TURRÓN' }, { id: 'saco', name: 'SACO' },
  { id: 'luces', name: 'LUCES' }, { id: 'elfo', name: 'ELFO' },
  { id: 'campana', name: 'CAMPANA' }, { id: 'calcetin', name: 'CALCETÍN' },
  { id: 'arbol', name: 'ÁRBOL' }, { id: 'muneco', name: 'MUÑECO DE NIEVE' },
  { id: 'regalo', name: 'REGALO' }, { id: 'estrella', name: 'ESTRELLA' },
  { id: 'reyes-magos', name: 'REYES MAGOS' },
]
function Picture({ word, resolved, onMatch }: { word: typeof words[number]; resolved: boolean; onMatch: (id: string) => void }) {
  const drop = useDroppable({ id: word.id })
  return <button ref={drop.setNodeRef} type="button" className={`dinosaur-photo-zone christmas-word-picture ${drop.isOver ? 'over' : ''} ${resolved ? 'resolved' : ''}`} onClick={() => onMatch(word.id)} aria-label={`Imagen: ${word.name}`} disabled={resolved}>
    <img src={`christmas-words/${word.id}.webp`} alt="" />
    {resolved && <span className="resolved-badge">✓ ¡Correcto!</span>}
  </button>
}
function WordCard({ name, wrong }: { name: string; wrong: boolean }) {
  const drag = useDraggable({ id: 'word' })
  return <div ref={drag.setNodeRef} {...drag.listeners} {...drag.attributes} className={`dinosaur-name-card ${wrong ? 'wrong' : ''}`} style={{ transform: CSS.Translate.toString(drag.transform), touchAction: 'none' }}>{name}</div>
}
export function ChristmasWordsGame({ onHome, onChristmasGames }: { onHome: () => void; onChristmasGames: () => void }) {
  const [round, setRound] = useState(() => selectRound(words.map(w => w.id)))
  const [state, setState] = useState(() => createGameState([...round.slice(1), ...round.slice(0, 1)]))
  const [wrong, setWrong] = useState(false)
  const [settings, setSettings] = useState(false)
  const [showComplete, setShowComplete] = useState(true)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))
  const restart = () => {
    const next = selectRound(words.map(w => w.id), round)
    setRound(next)
    setState(createGameState([...next.slice(1), ...next.slice(0, 1)]))
    setWrong(false); setSettings(false); setShowComplete(true)
  }
  const match = (id: string) => {
    const result = matchWord(state, id)
    if (!result.accepted) { setWrong(true); window.setTimeout(() => setWrong(false), 450); return }
    setWrong(false); setState(result.state)
  }
  const visibleWords = round.map(id => words.find(word => word.id === id)!)
  const current = words.find(w => w.id === state.pending[0])
  return <main className="game-shell dinosaur-name-game christmas-words-game" style={{ backgroundImage: 'linear-gradient(#ffffff80, #ffffff80), url(christmas/workshop-snow.webp)' }}>
    <GameHeader title="Palabras Navideñas" onHome={onHome} onDinosaurGames={onChristmasGames} navigationLabel="Juegos de Navidad" onRestart={restart} onSettings={() => setSettings(true)} />
    <DndContext sensors={sensors} onDragEnd={({ over }) => { if (typeof over?.id === 'string') match(over.id) }}>
      <section className="dinosaur-photo-grid christmas-word-grid" aria-label="Imágenes navideñas">{visibleWords.map(word => <Picture key={word.id} word={word} resolved={state.resolved.includes(word.id)} onMatch={match} />)}</section>
      <div className="name-game-bottom"><aside className="drag-instruction">ARRASTRA LA PALABRA<br />O TOCA LA IMAGEN</aside><section className="name-deck" aria-label="Palabra actual">{current && <WordCard name={current.name} wrong={wrong} />}</section><ProgressIndicator current={state.resolved.length} total={round.length} label="palabras resueltas" /></div>
    </DndContext>
    {settings && <Modal title="Configuración" onClose={() => setSettings(false)}><button className="primary-button" onClick={restart}>Reiniciar partida</button></Modal>}
    {state.completed && showComplete && <Modal title="🎉 ¡MUY BIEN! 🎉" onClose={() => setShowComplete(false)}><p>¡Has encontrado todas las palabras navideñas!</p><button className="primary-button" onClick={restart}>Jugar otra vez</button></Modal>}
  </main>
}
