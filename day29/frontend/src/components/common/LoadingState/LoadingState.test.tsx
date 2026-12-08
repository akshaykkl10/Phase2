import { screen, render } from '@testing-library/react';
import LoadingState from './LoadingState';
import {describe, it, expect } from 'vitest';

describe('ErrorState', () => {
  it('renders the Loading State', async () => {
    const loadingMessage = 'Loading data';
    render(<LoadingState message={loadingMessage} />);
    expect(screen.getByText(loadingMessage)).toBeInTheDocument();
  });
})
