// src/components/FormAssistant.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FormAssistant from './FormAssistant';

// Mock the API call
vi.mock('../api/claude', () => ({
  generateAccessibleContent: vi.fn().mockResolvedValue({
    summary: 'Test Summary Output',
    actions: ['Task 1', 'Task 2']
  })
}));

describe('FormAssistant Component', () => {
  it('renders form input and submit button with accessible labels', () => {
    render(<FormAssistant />);
    
    expect(screen.getByLabelText(/raw notes/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /process notes/i })).toBeInTheDocument();
  });

  it('updates input value on typing', () => {
    render(<FormAssistant />);
    const input = screen.getByLabelText(/raw notes/i);
    
    fireEvent.change(input, { target: { value: 'Buy groceries' } });
    expect(input.value).toBe('Buy groceries');
  });
});