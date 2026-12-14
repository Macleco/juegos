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
  it('offers difficulty in settings and restarts with the chosen level', () => {
    const makeRound = vi.fn(() => createRoundForValues(3, 2, 5))
    render(<SleighSumsGame createRound={makeRound} />)
    expect(screen.getByText('3 + 2 = ?')).toBeInTheDocument()
    expect(makeRound).toHaveBeenLastCalledWith('medium')
    expect(screen.queryByRole('button', { name: /empezar a jugar/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('group', { name: /nivel de dificultad/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /fácil/i })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    fireEvent.click(screen.getByRole('button', { name: /configuración/i }))
    const settings = screen.getByRole('dialog', { name: /configuración/i })
    expect(within(settings).getByRole('button', { name: /medio/i })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(within(settings).getByRole('button', { name: /difícil/i }))
    expect(makeRound).toHaveBeenLastCalledWith('hard')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByText('Reto 1 de 5 · Nivel difícil')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Trineo' }).querySelectorAll('.gift-box')).toHaveLength(3)
  })

  it('loads gifts by touch before enabling exactly three results', () => {
    render(<SleighSumsGame createRound={() => createRoundForValues(3, 2, 5)} />)
    expect(screen.getByText('3 + 2 = ?')).toBeInTheDocument()
    expect(screen.queryByText(/añade.*regalos/i)).not.toBeInTheDocument()
    expect(screen.getByText('Arrastra el regalo del almacén al trineo.')).toBeInTheDocument()
    const answers = within(screen.getByRole('group', { name: /resultados posibles/i })).getAllByRole('button')
    expect(answers).toHaveLength(3)
    expect(answers.every((button) => (button as HTMLButtonElement).disabled)).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    expect(answers.every((button) => !(button as HTMLButtonElement).disabled)).toBe(true)
  })

  it('adds one gift for a tap without adding it again on the subsequent click', () => {
    render(<SleighSumsGame createRound={() => createRoundForValues(3, 2, 5)} />)
    const gift = screen.getByRole('button', { name: /añadir un regalo/i })
    const sleigh = screen.getByRole('region', { name: 'Trineo' })
    const pointerDown = new Event('pointerdown', { bubbles: true })
    Object.assign(pointerDown, { pointerType: 'touch', pointerId: 1, clientX: 10, clientY: 10 })
    const pointerUp = new Event('pointerup', { bubbles: true })
    Object.assign(pointerUp, { pointerType: 'touch', pointerId: 1, clientX: 10, clientY: 10 })
    fireEvent(gift, pointerDown)
    fireEvent(gift, pointerUp)
    expect(sleigh.querySelectorAll('.gift-box')).toHaveLength(4)
    fireEvent.click(gift, { detail: 1 })
    expect(sleigh.querySelectorAll('.gift-box')).toHaveLength(4)
  })

  it('keeps the round after a wrong result and advances after the right one', () => {
    vi.useFakeTimers()
    render(<SleighSumsGame createRound={() => createRoundForValues(3, 2, 5)} />)
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    fireEvent.click(screen.getByRole('button', { name: /añadir un regalo/i }))
    fireEvent.click(screen.getByRole('button', { name: '4' }))
    expect(screen.getByText('3 + 2 = ?')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Inténtalo de nuevo')
    fireEvent.click(screen.getByRole('button', { name: '5' }))
    expect(screen.getByText(/¡correcto! el trineo está listo/i)).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(700))
    expect(screen.getByText('Reto 2 de 5 · Nivel medio')).toBeInTheDocument()
  })

  it('loads a gift when it is dropped over the sleigh', () => {
    render(<SleighSumsGame createRound={() => createRoundForValues(3, 2, 5)} />)
    fireEvent.click(screen.getByRole('button', { name: /soltar regalo en el trineo/i }))
    const sleigh = screen.getByRole('region', { name: 'Trineo' })
    expect(sleigh.querySelectorAll('.gift-box')).toHaveLength(4)
    expect(within(sleigh).getAllByRole('img', { name: 'Regalo' })).toHaveLength(4)
    expect(within(sleigh).queryByText('4 regalos')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /soltar regalo en el trineo/i }))
    expect(sleigh.querySelectorAll('.gift-box')).toHaveLength(5)
    expect(within(sleigh).queryByText('5 regalos')).not.toBeInTheDocument()
    const gift = screen.getByRole('button', { name: /añadir un regalo/i })
    expect(gift).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: /soltar regalo en el trineo/i }))
    fireEvent.click(gift)
    expect(sleigh.querySelectorAll('.gift-box')).toHaveLength(5)
  })
})
