import { render, screen } from '@testing-library/react'
import { Badge } from '../Badge'

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>Active</Badge>)
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('applies color classes', () => {
    const { container } = render(<Badge color="blue">Blue</Badge>)
    expect(container.firstChild).toHaveClass('bg-blue-100')
    expect(container.firstChild).toHaveClass('text-blue-800')
  })

  it('applies size classes', () => {
    const { container } = render(<Badge size="sm">Small</Badge>)
    expect(container.firstChild).toHaveClass('text-xs')
  })

  it('defaults to gray color', () => {
    const { container } = render(<Badge>Default</Badge>)
    expect(container.firstChild).toHaveClass('bg-gray-100')
    expect(container.firstChild).toHaveClass('text-gray-800')
  })

  it('accepts className prop', () => {
    const { container } = render(<Badge className="my-badge">Badge</Badge>)
    expect(container.firstChild).toHaveClass('my-badge')
  })
})
