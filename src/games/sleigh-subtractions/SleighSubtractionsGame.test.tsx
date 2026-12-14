import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SleighSubtractionsGame } from './SleighSubtractionsGame'
import { createRoundForValues } from './game-state'

vi.mock('@dnd-kit/core', () => ({
  DndContext: ({ children, onDragEnd }: { children: React.ReactNode; onDragEnd: (event: { over: { id: string } | null }) => void }) => <>{children}<button onClick={() => onDragEnd({ over: { id: 'warehouse' } })}>Soltar en almacén</button><button onClick={() => onDragEnd({ over: null })}>Soltar fuera</button></>,
  PointerSensor: class {}, useSensor: () => ({}), useSensors: () => ({}),
  useDraggable: () => ({ attributes: {}, listeners: {}, setNodeRef: () => {}, transform: null, isDragging: false }),
  useDroppable: () => ({ setNodeRef: () => {}, isOver: false }),
}))

describe('El trineo de las restas', () => {
  it('quita regalos solo al soltarlos en el almacén y permite corregir la respuesta', () => {
    render(<SleighSubtractionsGame createRound={() => createRoundForValues(2, 2, 3)} />)
    expect(screen.getByText('2 − 2 = ?')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /quitar un regalo/i })).toHaveLength(2)
    fireEvent.click(screen.getByText('Soltar fuera'))
    expect(screen.getByLabelText('Trineo').querySelectorAll('.gift-box')).toHaveLength(2)
    fireEvent.click(screen.getByText('Soltar en almacén'))
    fireEvent.click(screen.getByRole('button', { name: /quitar un regalo/i }))
    expect(screen.getByLabelText('Trineo').querySelectorAll('.gift-box')).toHaveLength(0)
    fireEvent.click(screen.getByRole('button', { name: '1' }))
    expect(screen.getByText('Inténtalo de nuevo.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '0' }))
    expect(screen.getByText(/¡correcto!/i)).toBeInTheDocument()
  })
})
