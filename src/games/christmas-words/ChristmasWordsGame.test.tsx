import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { ChristmasWordsGame } from './ChristmasWordsGame'

it('permite corregir errores, completar la partida y jugar con otro conjunto', () => {
  render(<ChristmasWordsGame onHome={vi.fn()} onChristmasGames={vi.fn()} />)
  const grid = screen.getByRole('region', { name: 'Imágenes navideñas' })
  const names = () => within(grid).getAllByRole('button').map(button => button.getAttribute('aria-label'))
  const initial = names()
  expect(initial).toHaveLength(5)
  const current = () => within(screen.getByRole('region', { name: 'Palabra actual' })).getByRole('button').textContent!
  const first = current()
  fireEvent.click(screen.getByRole('button', { name: initial.find(name => name !== `Imagen: ${first}`)! }))
  expect(current()).toBe(first)
  for (let i = 0; i < 5; i++) fireEvent.click(screen.getByRole('button', { name: `Imagen: ${current()}` }))
  expect(screen.getByText('¡Has encontrado todas las palabras navideñas!')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Jugar otra vez' }))
  expect(new Set(names())).not.toEqual(new Set(initial))
})
