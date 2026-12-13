import { act, fireEvent, render, screen, within } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@dnd-kit/core', async () => {
  const actual = await vi.importActual<typeof import('@dnd-kit/core')>('@dnd-kit/core')
  return {
    ...actual,
    DndContext: ({ children, onDragEnd }: { children: ReactNode; onDragEnd: (event: { over: { id: string } }) => void }) => <>{children}<button aria-label="Soltar regalo en el trineo" onClick={() => onDragEnd({ over: { id: 'sleigh' } })} /></>,
  }
})

import { SleighSumsGame } from './SleighSumsGame'
import { createRoundForValues } from './game-state'

describe('SleighSumsGame', () => {
  afterEach(() => vi.useRealTimers())
  it('loads gifts by touch before enabling exactly three results', () => {
    render(<SleighSumsGame createRound={() => createRoundForValues(3, 2, 5)} />)
    fireEvent.click(screen.getByRole('button', { name: /empezar a jugar/i }))
    expect(screen.getByText('3 + 2 = ?')).toBeInTheDocument()
    const answers = within(screen.getByRole('group', { name: /resultados posibles/i })).getAllByRole('button')
    expect(answers).toHaveLength(3)
    expect(answers.every((button) => (button as HTMLButtonElement).disabled)).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    expect(answers.every((button) => !(button as HTMLButtonElement).disabled)).toBe(true)
  })

  it('keeps the round after a wrong result and advances after the right one', () => {
    vi.useFakeTimers()
    render(<SleighSumsGame createRound={() => createRoundForValues(3, 2, 5)} />)
    fireEvent.click(screen.getByRole('button', { name: /empezar a jugar/i }))
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    fireEvent.click(screen.getByRole('button', { name: '4' }))
    expect(screen.getByText('3 + 2 = ?')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '5' }))
    expect(screen.getByText(/¡correcto! el trineo está listo/i)).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(700))
    expect(screen.getByText('Reto 2 de 5 · Nivel fácil')).toBeInTheDocument()
  })

  it('loads a gift when it is dropped over the sleigh', () => {
    render(<SleighSumsGame createRound={() => createRoundForValues(3, 2, 5)} />)
    fireEvent.click(screen.getByRole('button', { name: /empezar a jugar/i }))
    fireEvent.click(screen.getByRole('button', { name: /soltar regalo en el trineo/i }))
    const sleigh = screen.getByRole('region', { name: 'Trineo' })
    expect(sleigh.querySelectorAll('.gift-box')).toHaveLength(4)
    expect(within(sleigh).queryByText('4 regalos')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /soltar regalo en el trineo/i }))
    expect(sleigh.querySelectorAll('.gift-box')).toHaveLength(5)
    expect(within(sleigh).queryByText('5 regalos')).not.toBeInTheDocument()
  })
})
