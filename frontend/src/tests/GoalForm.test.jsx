import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import GoalForm from '../components/GoalForm';

const setup = () => {
  const onSubmit = vi.fn();
  render(<GoalForm onSubmit={onSubmit} loading={false} error="" onClearStatus={() => {}} />);
  return onSubmit;
};

describe('GoalForm', () => {
  it('requires a title', async () => {
    const onSubmit = setup();
    fireEvent.click(screen.getByRole('button', { name: /add goal/i }));
    await waitFor(() => expect(screen.getByText(/goal title is required/i)).toBeInTheDocument());
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('rejects an out-of-range target', async () => {
    const onSubmit = setup();
    fireEvent.change(screen.getByLabelText(/^goal/i), { target: { value: 'Walk' } });
    fireEvent.change(screen.getByLabelText(/target/i), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /add goal/i }));
    await waitFor(() => expect(screen.getByText(/whole number from 1 to 1000/i)).toBeInTheDocument());
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits trimmed title and numeric target', () => {
    const onSubmit = setup();
    fireEvent.change(screen.getByLabelText(/^goal/i), { target: { value: '  Walk  ' } });
    fireEvent.change(screen.getByLabelText(/target/i), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: /add goal/i }));
    expect(onSubmit).toHaveBeenCalledWith({ title: 'Walk', target: 3 }, expect.any(Function));
  });
});
