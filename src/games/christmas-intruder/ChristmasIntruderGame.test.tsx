import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ChristmasIntruderGame } from './ChristmasIntruderGame'

describe('El intruso navideño', () => {
  it('lets the player retry an incorrect answer and advances on the intruder', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    render(<ChristmasIntruderGame onHome={() => {}} onChristmasGames={() => {}} />)
    const grid = screen.getByRole('region', { name: 'Busca el intruso' })
    const cards = within(grid).getAllByRole('button')
    expect(cards).toHaveLength(5)
    expect(grid.querySelectorAll('.intruder-detail')).toHaveLength(0)
    expect(cards[0].querySelector('img')?.getAttribute('src')).toMatch(/christmas-intruder\/.+\/0\.png$/)
    fireEvent.click(cards[1])
    expect(screen.getByRole('status')).toHaveTextContent('¡Casi!')
    expect(cards[1]).toHaveClass('intruder-card-wrong')
    expect(within(cards[1]).getByText('✕')).toBeInTheDocument()
    expect(screen.getByText('0 / 10')).toBeInTheDocument()
    fireEvent.click(cards[0])
    const dialog = screen.getByRole('dialog', { name: /correcto/i })
    expect(within(dialog).getByRole('img', { name: /imagen original/i })).toHaveAttribute('src', 'christmas-words/arbol.webp')
    expect(within(dialog).getByRole('img', { name: /imagen intrusa/i })).toHaveAttribute('src', 'christmas-intruder/arbol/0.png')
    expect(within(dialog).getByText('Original')).toBeInTheDocument()
    expect(within(dialog).getByText('Intrusa')).toBeInTheDocument()
    expect(screen.getByText('0 / 10')).toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole('button', { name: /siguiente/i }))
    expect(screen.getByText('1 / 10')).toBeInTheDocument()
    vi.restoreAllMocks()
  })
})

 it('uses the edited image for the tree intruder without a symbol', () => {
    const values = [0, 0, 0]
    vi.spyOn(Math, 'random').mockImplementation(() => values.shift() ?? 0)
    render(<ChristmasIntruderGame onHome={() => {}} onChristmasGames={() => {}} />)
    const grid = screen.getByRole('region', { name: 'Busca el intruso' })
    expect(grid.querySelectorAll('.intruder-detail')).toHaveLength(0)
    expect(within(grid).getAllByRole('button')[0].querySelector('img')).toHaveAttribute('src', 'christmas-intruder/arbol/0.png')
    vi.restoreAllMocks()
  })

it('loads the optimized variant for other illustrations', () => {
  vi.spyOn(Math, 'random').mockImplementationOnce(() => 0.1).mockReturnValue(0)
  render(<ChristmasIntruderGame onHome={() => {}} onChristmasGames={() => {}} />)
  const grid = screen.getByRole('region', { name: 'Busca el intruso' })
  expect(within(grid).getAllByRole('button')[0].querySelector('img')?.getAttribute('src')).toMatch(/christmas-intruder\/.*\/0\.webp$/)
  vi.restoreAllMocks()
})

it('shows feedback again when the same incorrect image is tapped twice', () => {
  vi.useFakeTimers()
  vi.spyOn(Math, 'random').mockReturnValue(0)
  render(<ChristmasIntruderGame onHome={() => {}} onChristmasGames={() => {}} />)
  const card = screen.getByRole('button', { name: 'Imagen 2' })
  fireEvent.click(card)
  expect(within(card).getByText('✕')).toBeInTheDocument()
  act(() => vi.advanceTimersByTime(700))
  expect(within(card).getByText('✕')).toBeInTheDocument()
  fireEvent.click(card)
  act(() => vi.advanceTimersByTime(700))
  expect(within(card).getByText('✕')).toBeInTheDocument()
  act(() => vi.advanceTimersByTime(600))
  expect(within(card).queryByText('✕')).not.toBeInTheDocument()
  vi.useRealTimers()
  vi.restoreAllMocks()
})
