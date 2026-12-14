import { DndContext, PointerSensor, useDraggable, useDroppable, useSensor, useSensors } from '@dnd-kit/core'
import { useEffect, useRef, useState, type ReactNode } from 'react'

import { GameHeader } from '../../components/GameHeader'
import { Modal } from '../../components/Modal'
import { answerRemaining, createGameState, createRound, removeGift, type SleighLevel, type SleighRound } from './game-state'

const ROUNDS_PER_GAME = 5
const CORRECT_FEEDBACK_DURATION = 700

const LEVEL_COPY: Record<SleighLevel, { title: string; detail: string }> = {
  easy: { title: 'Fácil', detail: 'Restas hasta 3' },
  medium: { title: 'Medio', detail: 'Restas hasta 6' },
  hard: { title: 'Difícil', detail: 'Restas hasta 10' },
}

function GiftButton({ onLoad, disabled }: { onLoad: () => void; disabled: boolean }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: 'sleigh-gift', disabled })
  const touch = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null)
  const ignoreClick = useRef(false)
  return <button ref={setNodeRef} className={`gift-box sleigh-gift warehouse-gift ${isDragging ? 'dragging' : ''}`} style={transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined} disabled={disabled} aria-label="Quitar un regalo del trineo" {...listeners} {...attributes}
    onPointerDownCapture={(event) => {
      ignoreClick.current = false
      if (event.pointerType === 'touch' || event.pointerType === 'pen') touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false }
    }}
    onPointerMove={(event) => {
      const start = touch.current
      if (start && start.id === event.pointerId && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) start.moved = true
    }}
    onPointerUp={(event) => {
      const start = touch.current
      touch.current = null
      if (start && start.id === event.pointerId && !start.moved && Math.hypot(event.clientX - start.x, event.clientY - start.y) <= 8 && !isDragging) {
        ignoreClick.current = true
        onLoad()
      }
    }}
    onPointerCancel={() => { touch.current = null }}
    onClick={(event) => {
      if (ignoreClick.current && event.detail !== 0) { ignoreClick.current = false; return }
      ignoreClick.current = false
      onLoad()
    }}>
    <img src="christmas/gift-green.svg" alt="" />
  </button>
}

function WarehouseDrop({ children }: { children: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: 'warehouse' })
  return <aside ref={setNodeRef} className={`gift-warehouse ${isOver ? 'over' : ''}`} aria-label="Almacén"><h2>Almacén</h2>{children}</aside>
}

interface SleighSubtractionsGameProps {
  onHome?: () => void
  onChristmasGames?: () => void
  createRound?: (level: SleighLevel) => SleighRound
}

export function SleighSubtractionsGame({ onHome = () => {}, onChristmasGames = () => {}, createRound: makeRound = createRound }: SleighSubtractionsGameProps) {
  const [level, setLevel] = useState<SleighLevel>('medium')
  const [state, setState] = useState(() => createGameState(makeRound('medium')))
  const [roundIndex, setRoundIndex] = useState(1)
  const [settings, setSettings] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const [wrongAnswer, setWrongAnswer] = useState<number | null>(null)
  const [correctAnswer, setCorrectAnswer] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  useEffect(() => () => { if (timer.current !== undefined) window.clearTimeout(timer.current) }, [])

  const start = (selectedLevel = level) => {
    if (timer.current !== undefined) window.clearTimeout(timer.current)
    setLevel(selectedLevel)
    setState(createGameState(makeRound(selectedLevel)))
    setRoundIndex(1)
    setSettings(false)
    setCelebrate(false)
    setWrongAnswer(null)
    setCorrectAnswer(null)
  }
  const addGift = () => setState((current) => removeGift(current))
  const checkAnswer = (value: number) => {
    const result = answerRemaining(state, value)
    if (!result.accepted) {
      setWrongAnswer(value)
      if (timer.current !== undefined) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setWrongAnswer(null), 500)
      return
    }
    setCorrectAnswer(value)
    timer.current = window.setTimeout(() => {
      setCorrectAnswer(null)
      if (roundIndex === ROUNDS_PER_GAME) setCelebrate(true)
      else {
        setRoundIndex((index) => index + 1)
        setState(createGameState(makeRound(level)))
      }
    }, CORRECT_FEEDBACK_DURATION)
  }

  const loadedTotal = state.round.initialGifts - state.removedGifts
  const allGifts = Array.from({ length: loadedTotal })
  const readyToAnswer = state.removedGifts === state.round.giftsToRemove
  return <main className="game-shell sleigh-sums-game" style={{ backgroundImage: 'url(christmas/workshop-snow.webp)' }}>
    <GameHeader title="El trineo de las restas" onHome={onHome} onDinosaurGames={onChristmasGames} navigationLabel="Juegos de Navidad" onRestart={() => start()} onSettings={() => setSettings(true)} />
    <p className="sleigh-progress">Reto {roundIndex} de {ROUNDS_PER_GAME} · Nivel {LEVEL_COPY[level].title.toLowerCase()}</p>
    <DndContext sensors={sensors} onDragEnd={({ over }) => { if (over?.id === 'warehouse') addGift() }}>
      <section className="sleigh-workspace" aria-label="Quitar regalos del trineo">
        <WarehouseDrop><p>Deja aquí los regalos</p><div className="removed-gifts">{Array.from({ length: state.removedGifts }, (_, index) => <img className="gift-box" src="christmas/gift-green.svg" alt="" key={index} />)}</div></WarehouseDrop>
        <section className="sleigh-task"><p className="sleigh-equation">{state.round.initialGifts} − {state.round.giftsToRemove} = ?</p><p className="sleigh-instruction">{readyToAnswer ? '¡Ahora elige cuántos quedan!' : 'Arrastra un regalo del trineo al almacén o tócalo para quitarlo.'}</p><section className="sleigh-drop" aria-label="Trineo"><div className="sleigh-scene"><img className="sleigh-base" src="christmas/sleigh-open-platform.webp" alt="" /><div className="sleigh-gifts">{allGifts.map((_, index) => index === allGifts.length - 1 && !readyToAnswer ? <GiftButton key={index} onLoad={addGift} disabled={false} /> : <img className="gift-box" src={`christmas/gift-${index % 3 === 0 ? 'red' : index % 3 === 1 ? 'green' : 'blue'}.svg`} alt="Regalo" key={index} />)}</div></div></section></section>
      </section>
    </DndContext>
    <section className="sleigh-answer-area" aria-label="Elegir el resultado">
      <p className="sleigh-feedback" role="status">{correctAnswer !== null ? '¡Correcto! El trineo está listo.' : wrongAnswer !== null ? 'Inténtalo de nuevo.' : ''}</p>
      <div className="sleigh-options" role="group" aria-label="Resultados posibles">{state.round.options.map((option) => <button key={option} disabled={!readyToAnswer || correctAnswer !== null} className={`${wrongAnswer === option ? 'wrong' : ''} ${correctAnswer === option ? 'correct' : ''}`} onClick={() => checkAnswer(option)}>{option}</button>)}</div>
    </section>
    {settings && <Modal title="Configuración" onClose={() => setSettings(false)}><p>Elige el nivel de dificultad. La partida comenzará de nuevo.</p><div className="difficulty-options" role="group" aria-label="Nivel de dificultad">
      {(Object.keys(LEVEL_COPY) as SleighLevel[]).map((item) => <button key={item} className={level === item ? 'selected' : ''} aria-pressed={level === item} onClick={() => start(item)}><strong>{LEVEL_COPY[item].title}</strong><small>{LEVEL_COPY[item].detail}</small></button>)}
    </div></Modal>}
    {celebrate && <Modal title="¡Trineo preparado!" onClose={() => setCelebrate(false)}><p>¡Has ayudado a Papá Noel con todos los retos!</p><button className="primary-button" onClick={() => start()}>Jugar otra vez</button></Modal>}
  </main>
}
