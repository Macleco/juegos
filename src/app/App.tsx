import { ChristmasIntruderGame } from '../games/christmas-intruder/ChristmasIntruderGame'
import { ChristmasWordsGame } from '../games/christmas-words/ChristmasWordsGame'
import { useEffect, useState } from 'react'
import { DinosaurDietGame } from '../games/dinosaur-diet/DinosaurDietGame'
import { DinosaurNameGame } from '../games/dinosaur-name/DinosaurNameGame'
import { JurassicSumsGame } from '../games/jurassic-sums/JurassicSumsGame'
import { JurassicMemoryGame } from '../games/jurassic-memory/JurassicMemoryGame'
import { FriendshipSignalsGame } from '../games/friendship-signals/FriendshipSignalsGame'
import { JurassicSyllablesGame } from '../games/jurassic-syllables/JurassicSyllablesGame'
import { JurassicLostLettersGame } from '../games/jurassic-lost-letters/JurassicLostLettersGame'
import { MathEggsGame } from '../games/math-eggs/MathEggsGame'
import { JurassicSeriesGame } from '../games/jurassic-series/JurassicSeriesGame'
import { DinosaurSizesGame } from '../games/dinosaur-sizes/DinosaurSizesGame'
import { SleighSubtractionsGame } from '../games/sleigh-subtractions/SleighSubtractionsGame'
import { SleighSumsGame } from '../games/sleigh-sums/SleighSumsGame'
import { DinosaurGamesMenu } from './DinosaurGamesMenu'
import { ChristmasGamesMenu } from './ChristmasGamesMenu'
import { GameMenu } from './GameMenu'
import { FriendshipGamesMenu } from './FriendshipGamesMenu'

const CHRISTMAS_INTRUDER_HASH = '#/christmas-intruder'
const CHRISTMAS_WORDS_HASH = '#/christmas-words'
const DINOSAUR_DIET_HASH = '#/dinosaur-diet'
const DINOSAUR_NAME_HASH = '#/dinosaur-name'
const DINOSAUR_SUMS_HASH = '#/jurassic-sums'
const JURASSIC_MEMORY_HASH = '#/jurassic-memory'
const DINOSAUR_GAMES_HASH = '#/dinosaur-games'
const FRIENDSHIP_GAMES_HASH = '#/friendship-games'
const FRIENDSHIP_SIGNALS_HASH = '#/friendship-signals'
const JURASSIC_SYLLABLES_HASH = '#/jurassic-syllables'
const JURASSIC_LOST_LETTERS_HASH = '#/jurassic-lost-letters'
const MATH_EGGS_HASH = '#/math-eggs'
const JURASSIC_SERIES_HASH = '#/jurassic-series'
const DINOSAUR_SIZES_HASH = '#/dinosaur-sizes'
const CHRISTMAS_GAMES_HASH = '#/christmas-games'
const SLEIGH_SUBTRACTIONS_HASH = '#/sleigh-subtractions'
const SLEIGH_SUMS_HASH = '#/sleigh-sums'

const PAGE_TITLES: Record<string, string> = {
  [CHRISTMAS_INTRUDER_HASH]: 'El intruso navideño',
  [CHRISTMAS_WORDS_HASH]: 'Palabras Navideñas',
  [DINOSAUR_DIET_HASH]: '¿Qué comía cada dinosaurio?',
  [DINOSAUR_NAME_HASH]: '¿Cómo se llama el dinosaurio?',
  [DINOSAUR_SUMS_HASH]: 'Sumas jurásicas',
  [JURASSIC_MEMORY_HASH]: 'Memory Jurásico',
  [DINOSAUR_GAMES_HASH]: 'Dinosaurios',
  [FRIENDSHIP_GAMES_HASH]: 'Amistad',
  [FRIENDSHIP_SIGNALS_HASH]: 'Señales de mis amistades',
  [JURASSIC_SYLLABLES_HASH]: 'Sílabas jurásicas',
  [JURASSIC_LOST_LETTERS_HASH]: 'Letras jurásicas',
  [MATH_EGGS_HASH]: 'Huevos prehistóricos',
  [JURASSIC_SERIES_HASH]: 'Series jurásicas',
  [DINOSAUR_SIZES_HASH]: 'Tamaños jurásicos',
  [CHRISTMAS_GAMES_HASH]: 'Navidad',
  [SLEIGH_SUBTRACTIONS_HASH]: 'El trineo de las restas',
  [SLEIGH_SUMS_HASH]: 'El trineo de las sumas',
}

function currentRoute() {
  return window.location.hash
}

export function App() {
  const [route, setRoute] = useState(currentRoute)

  useEffect(() => {
    document.title = PAGE_TITLES[route] ?? 'Juegos interactivos'
  }, [route])

  useEffect(() => {
    const syncRoute = () => setRoute(currentRoute())
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  const openDinosaurDiet = () => {
    window.location.hash = DINOSAUR_DIET_HASH
    setRoute(DINOSAUR_DIET_HASH)
  }
  const openChristmasGames = () => {
    window.location.hash = CHRISTMAS_GAMES_HASH
    setRoute(CHRISTMAS_GAMES_HASH)
  }
  const openSleighSubtractions = () => {
    window.location.hash = SLEIGH_SUBTRACTIONS_HASH
    setRoute(SLEIGH_SUBTRACTIONS_HASH)
  }
  const openSleighSums = () => {
    window.location.hash = SLEIGH_SUMS_HASH
    setRoute(SLEIGH_SUMS_HASH)
  }
  const openDinosaurGames = () => {
    window.location.hash = DINOSAUR_GAMES_HASH
    setRoute(DINOSAUR_GAMES_HASH)
  }
  const openDinosaurName = () => {
    window.location.hash = DINOSAUR_NAME_HASH
    setRoute(DINOSAUR_NAME_HASH)
  }
  const openJurassicSums = () => {
    window.location.hash = DINOSAUR_SUMS_HASH
    setRoute(DINOSAUR_SUMS_HASH)
  }
  const openJurassicMemory = () => {
    window.location.hash = JURASSIC_MEMORY_HASH
    setRoute(JURASSIC_MEMORY_HASH)
  }
  const openFriendshipGames = () => {
    window.location.hash = FRIENDSHIP_GAMES_HASH
    setRoute(FRIENDSHIP_GAMES_HASH)
  }
  const openFriendshipSignals = () => {
    window.location.hash = FRIENDSHIP_SIGNALS_HASH
    setRoute(FRIENDSHIP_SIGNALS_HASH)
  }
  const openJurassicSyllables = () => {
    window.location.hash = JURASSIC_SYLLABLES_HASH
    setRoute(JURASSIC_SYLLABLES_HASH)
  }
  const openJurassicLostLetters = () => {
    window.location.hash = JURASSIC_LOST_LETTERS_HASH
    setRoute(JURASSIC_LOST_LETTERS_HASH)
  }
  const openMathEggs = () => {
    window.location.hash = MATH_EGGS_HASH
    setRoute(MATH_EGGS_HASH)
  }
  const openJurassicSeries = () => {
    window.location.hash = JURASSIC_SERIES_HASH
    setRoute(JURASSIC_SERIES_HASH)
  }
  const openDinosaurSizes = () => {
    window.location.hash = DINOSAUR_SIZES_HASH
    setRoute(DINOSAUR_SIZES_HASH)
  }
  const returnToMenu = () => {
    window.location.hash = ''
    setRoute('')
  }

  if (route === CHRISTMAS_INTRUDER_HASH) return <ChristmasIntruderGame onHome={returnToMenu} onChristmasGames={openChristmasGames} />
  if (route === CHRISTMAS_WORDS_HASH) return <ChristmasWordsGame onHome={returnToMenu} onChristmasGames={openChristmasGames} />
  if (route === DINOSAUR_DIET_HASH) return <DinosaurDietGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === DINOSAUR_NAME_HASH) return <DinosaurNameGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === DINOSAUR_SUMS_HASH) return <JurassicSumsGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === JURASSIC_MEMORY_HASH) return <JurassicMemoryGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === JURASSIC_SYLLABLES_HASH) return <JurassicSyllablesGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === JURASSIC_LOST_LETTERS_HASH) return <JurassicLostLettersGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === MATH_EGGS_HASH) return <MathEggsGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === JURASSIC_SERIES_HASH) return <JurassicSeriesGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === DINOSAUR_SIZES_HASH) return <DinosaurSizesGame onHome={returnToMenu} onDinosaurGames={openDinosaurGames} />
  if (route === SLEIGH_SUBTRACTIONS_HASH) return <SleighSubtractionsGame onHome={returnToMenu} onChristmasGames={openChristmasGames} />
  if (route === SLEIGH_SUMS_HASH) return <SleighSumsGame onHome={returnToMenu} onChristmasGames={openChristmasGames} />
  if (route === CHRISTMAS_GAMES_HASH) return <ChristmasGamesMenu onStartChristmasIntruder={() => { window.location.hash = CHRISTMAS_INTRUDER_HASH; setRoute(CHRISTMAS_INTRUDER_HASH) }} onStartChristmasWords={() => { window.location.hash = CHRISTMAS_WORDS_HASH; setRoute(CHRISTMAS_WORDS_HASH) }} onBack={returnToMenu} onStartSleighSums={openSleighSums} onStartSleighSubtractions={openSleighSubtractions} />
  if (route === DINOSAUR_GAMES_HASH) {
    return <DinosaurGamesMenu onBack={returnToMenu} onStartDinosaurDiet={openDinosaurDiet} onStartDinosaurName={openDinosaurName} onStartJurassicSums={openJurassicSums} onStartJurassicMemory={openJurassicMemory} onStartJurassicSyllables={openJurassicSyllables} onStartJurassicLostLetters={openJurassicLostLetters} onStartMathEggs={openMathEggs} onStartJurassicSeries={openJurassicSeries} onStartDinosaurSizes={openDinosaurSizes} />
  }
  if (route === FRIENDSHIP_GAMES_HASH) return <FriendshipGamesMenu onBack={returnToMenu} onStartFriendshipSignals={openFriendshipSignals} />
  if (route === FRIENDSHIP_SIGNALS_HASH) return <FriendshipSignalsGame onHome={returnToMenu} onFriendshipGames={openFriendshipGames} />
  return <GameMenu onOpenChristmasGames={openChristmasGames} onOpenDinosaurGames={openDinosaurGames} onOpenFriendshipGames={openFriendshipGames} />
}
