import { render, screen } from '@testing-library/react'
import { Card } from '../Card'

describe('Card', () => {
  it('renders children', () => {
    render(<Card><p>Content</p></Card>)
    expect(screen.getByText('Content')).toBeInTheDocument()
  })

  it('renders title when provided', () => {
    render(<Card title="My Card">Content</Card>)
    expect(screen.getByText('My Card')).toBeInTheDocument()
    expect(screen.getByText('My Card').tagName).toBe('H3')
  })

  it('does not render title when not provided', () => {
    const { container } = render(<Card>Content</Card>)
    expect(container.querySelector('h3')).not.toBeInTheDocument()
  })

  it('accepts className prop', () => {
    const { container } = render(<Card className="my-card">Content</Card>)
    expect(container.firstChild).toHaveClass('my-card')
  })
})
