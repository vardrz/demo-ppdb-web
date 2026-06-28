import { render, screen, fireEvent, act, renderHook } from '@testing-library/react'
import { Toast, useToast } from '../Toast'

describe('Toast component', () => {
  it('renders message', () => {
    render(<Toast type="success" message="Success!" onClose={() => {}} />)
    expect(screen.getByText('Success!')).toBeInTheDocument()
  })

  it('calls onClose when close button clicked', () => {
    const onClose = vi.fn()
    render(<Toast type="info" message="Info" onClose={onClose} />)
    fireEvent.click(screen.getByLabelText('Close'))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})

describe('useToast', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows a toast', () => {
    const { result } = renderHook(() => useToast())
    act(() => result.current.show('success', 'Done!'))
    expect(result.current.toast).toEqual({ type: 'success', message: 'Done!' })
  })

  it('auto-dismisses after 3 seconds', () => {
    const { result } = renderHook(() => useToast())
    act(() => result.current.show('success', 'Done!'))
    expect(result.current.toast).not.toBeNull()
    act(() => vi.advanceTimersByTime(3000))
    expect(result.current.toast).toBeNull()
  })

  it('dismisses manually', () => {
    const { result } = renderHook(() => useToast())
    act(() => result.current.show('error', 'Oops!'))
    expect(result.current.toast).not.toBeNull()
    act(() => result.current.dismiss())
    expect(result.current.toast).toBeNull()
  })
})
