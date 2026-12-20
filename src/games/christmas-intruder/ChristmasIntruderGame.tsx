import { useState } from 'react'
import { GameHeader } from '../../components/GameHeader'
import { Modal } from '../../components/Modal'
import { answer, createRound, images } from './game-state'

const total = 10

export function ChristmasIntruderGame({ onHome, onChristmasGames }: { onHome: () => void; onChristmasGames: () => void }) {
  const [round, setRound] = useState(() => createRound(images))
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')
  const [complete, setComplete] = useState(false)
  const [settings, setSettings] = useState(false)
  const editedImage = `christmas-intruder/${round.image}/${round.variant}.${round.image === 'arbol' ? 'png' : 'webp'}`
  const [correct, setCorrect] = useState(false)
  const [wrongIndex, setWrongIndex] = useState<number | null>(null)
  const restart = () => { setRound(createRound(images)); setCount(0); setMessage(''); setComplete(false); setSettings(false); setCorrect(false); setWrongIndex(null) }
  const choose = (index: number) => {
    if (!answer(round, index)) { setWrongIndex(index); setMessage('¡Casi! Busca la imagen diferente.'); return }
    setWrongIndex(null)
    setMessage('¡Correcto!')
    setCorrect(true)
  }
  const next = () => {
    setCorrect(false)
    setCount(count + 1)
    if (count + 1 === total) { setComplete(true); return }
    setRound(createRound(images.filter(id => id !== round.image)))
    setMessage('Busca el siguiente intruso.')
  }
  return <main className="game-shell intruder-game" style={{ backgroundImage: 'linear-gradient(#ffffffaa, #ffffffaa), url(christmas/workshop-snow.webp)' }}>
    <GameHeader title="El intruso navideño" onHome={onHome} onDinosaurGames={onChristmasGames} navigationLabel="Juegos de Navidad" onRestart={restart} onSettings={() => setSettings(true)} />
    <h2 className="intruder-instruction">¡Encuentra la imagen diferente!</h2>
    <section className="intruder-grid" aria-label="Busca el intruso">{Array.from({ length: 5 }, (_, index) => <button type="button" className={`intruder-card ${wrongIndex === index ? 'intruder-card-wrong' : ''} ${correct && index === round.intruder ? 'intruder-card-correct' : ''}`} key={index} aria-label={`Imagen ${index + 1}`} onClick={() => choose(index)} disabled={complete}>
      <img src={index === round.intruder ? editedImage : `christmas-words/${round.image}.webp`} alt="" />
    </button>)}</section>
    <div className="intruder-footer"><p role="status" aria-live="polite">{message || 'Toca la imagen que tiene un detalle distinto.'}</p><p>{count} / {total}</p></div>
    {correct && <Modal title="¡Correcto!" onClose={next}><div className="intruder-result-image"><img src={editedImage} alt="Imagen diferente" /></div><p>¡Has encontrado el intruso!</p><button className="primary-button" onClick={next}>Siguiente</button></Modal>}
    {settings && <Modal title="Configuración" onClose={() => setSettings(false)}><button className="primary-button" onClick={restart}>Reiniciar partida</button></Modal>}
    {complete && <Modal title="🎉 ¡MUY BIEN! 🎉" onClose={restart}><p>¡Has encontrado todos los intrusos!</p><button className="primary-button" onClick={restart}>Jugar otra vez</button></Modal>}
  </main>
}
