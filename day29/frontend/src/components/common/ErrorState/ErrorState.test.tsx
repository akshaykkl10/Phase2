import { screen, render } from '@testing-library/react';
import ErrorState from './ErrorState';
import {describe, it, expect, vi} from 'vitest';
import { userEvent } from '@testing-library/user-event'

describe('ErrorState', () => {
  it('renders the error message', async () => {
    const errorMessage = 'An error occurred';
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<ErrorState message={errorMessage} onRetry={onRetry} />);
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    const button = screen.getByRole('button', {name: /Try again/i})
    await user.click(button)
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
})
