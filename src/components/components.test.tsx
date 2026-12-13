import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { GameHeader } from './GameHeader'
import { DinosaurImage } from './DinosaurImage'
import { Modal } from './Modal'
import { ProgressIndicator } from './ProgressIndicator'

describe('classroom UI primitives', () => {
  it('loads the compact dinosaur WebP and falls back to its PNG', () => {
    render(<DinosaurImage src="dinos/triceratops.png" alt="Triceratops" />)
    const image = screen.getByRole('img', { name: 'Triceratops' })

    expect(image).toHaveAttribute('src', 'dinos/triceratops-960.webp')
    fireEvent.error(image)
    expect(image).toHaveAttribute('src', 'dinos/triceratops.png')
  })

  it('keeps the home control fitted to its icon in the header grid', () => {
    const styles = readFileSync(resolve(process.cwd(), 'src/styles/index.css'), 'utf8')

    expect(styles).toMatch(/\.home-button\s*\{[^}]*justify-self\s*:\s*start/)
  })

  it('renders labelled teacher controls', () => {
    render(<GameHeader onHome={vi.fn()} onRestart={vi.fn()} onSettings={vi.fn()} />)
    expect(screen.getByRole('button', { name: /reiniciar/i })).toBeEnabled()
  })

  it('shows the progress fraction', () => {
    render(<ProgressIndicator current={4} total={12} />)
    expect(screen.getByText('4 / 12')).toBeInTheDocument()
  })

  it('exposes a labelled dialog', () => {
    render(<Modal title="¡Muy bien!" onClose={vi.fn()}>Contenido</Modal>)
    expect(screen.getByRole('dialog', { name: /muy bien/i })).toBeInTheDocument()
  })

  it('moves focus into the dialog, traps Tab, closes with Escape and restores focus', () => {
    const onClose = vi.fn()
    const { rerender } = render(<button>Abrir</button>)
    const opener = screen.getByRole('button', { name: 'Abrir' })
    opener.focus()
    rerender(<><button>Abrir</button><Modal title="Configuración" onClose={onClose}><button>Guardar</button></Modal></>)
    const close = screen.getByRole('button', { name: 'Cerrar' })
    const save = screen.getByRole('button', { name: 'Guardar' })
    expect(close).toHaveFocus()
    save.focus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(close).toHaveFocus()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledOnce()
    rerender(<button>Abrir</button>)
    expect(screen.getByRole('button', { name: 'Abrir' })).toHaveFocus()
  })

  it('keeps the message and action in a separate, spaced dialog content area', () => {
    const styles = readFileSync(resolve(process.cwd(), 'src/styles/index.css'), 'utf8')

    render(<Modal title="🎉 ¡MUY BIEN! 🎉" onClose={vi.fn()}><p>¡Has ganado!</p><button>Jugar otra vez</button></Modal>)

    expect(screen.getByRole('heading', { name: /¡muy bien!/i })).toHaveTextContent('¡MUY BIEN!')
    expect(screen.getByRole('heading', { name: /¡muy bien!/i })).toHaveClass('celebration-title')
    expect(screen.getByText('¡Has ganado!').parentElement).toHaveClass('modal-content')
    expect(styles).toMatch(/\.modal-content\s*\{[^}]*gap\s*:/)
  })
})
