import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '../Button'
import { Spinner } from '../Spinner'

// Mock Spinner so we can detect it
vi.mock('../Spinner', () => ({
  Spinner: vi.fn(() => <svg data-testid="spinner" />),
}))

describe('Button', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('fires onClick when clicked', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('shows spinner and disables when loading', () => {
    const { container } = render(<Button loading>Save</Button>)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(Spinner).toHaveBeenCalled()
  })

  it('disables button when disabled prop is set', () => {
    render(<Button disabled>Save</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('does not fire onClick when disabled', () => {
    const onClick = vi.fn()
    render(<Button disabled onClick={onClick}>Save</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('does not fire onClick when loading', () => {
    const onClick = vi.fn()
    render(<Button loading onClick={onClick}>Save</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('applies fullWidth class', () => {
    render(<Button fullWidth>Save</Button>)
    expect(screen.getByRole('button')).toHaveClass('w-full')
  })

  it('accepts className prop', () => {
    render(<Button className="my-custom-class">Save</Button>)
    expect(screen.getByRole('button')).toHaveClass('my-custom-class')
  })
})
