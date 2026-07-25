// Unit test for TaskForm: verifies form submission passes correct values,
// and that pre-filling with an existing task works for editing.
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TaskForm } from '../components/Tasks/TaskForm';
import { Task } from '../types';

describe('TaskForm', () => {
  it('submits the entered values when creating a new task', async () => {
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    render(<TaskForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByTestId('task-title-input'), {
      target: { value: 'Buy groceries' },
    });
    fireEvent.change(screen.getByTestId('task-priority-input'), {
      target: { value: 'HIGH' },
    });
    fireEvent.click(screen.getByTestId('task-submit'));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Buy groceries', priority: 'HIGH' })
    );
  });

  it('pre-fills fields when editing an existing task', () => {
    const existing: Task = {
      id: 5,
      title: 'Existing Task',
      description: 'desc',
      priority: 'LOW',
      status: 'DONE',
      due_date: '2026-01-01',
      created_at: '',
      updated_at: '',
    };
    render(<TaskForm initialTask={existing} onSubmit={jest.fn()} />);

    expect(screen.getByTestId('task-title-input')).toHaveValue('Existing Task');
    expect(screen.getByTestId('task-priority-input')).toHaveValue('LOW');
    expect(screen.getByTestId('task-status-input')).toHaveValue('DONE');
  });
});
