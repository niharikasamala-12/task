// Unit test for the TaskItem component: verifies it renders task details and
// that clicking Edit/Delete calls the right callbacks.
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskItem } from '../components/Tasks/TaskItem';
import { Task } from '../types';

const sampleTask: Task = {
  id: 1,
  title: 'Write documentation',
  description: 'Add README and API docs',
  priority: 'HIGH',
  status: 'TODO',
  due_date: '2026-08-01',
  created_at: '2026-07-01T00:00:00Z',
  updated_at: '2026-07-01T00:00:00Z',
};

describe('TaskItem', () => {
  it('renders the task title, priority, and status', () => {
    render(<TaskItem task={sampleTask} onEdit={jest.fn()} onDelete={jest.fn()} />);

    expect(screen.getByText('Write documentation')).toBeInTheDocument();
    expect(screen.getByText('HIGH')).toBeInTheDocument();
    expect(screen.getByText('To Do')).toBeInTheDocument();
    expect(screen.getByText('Due: 2026-08-01')).toBeInTheDocument();
  });

  it('calls onEdit with the task when Edit is clicked', () => {
    const onEdit = jest.fn();
    render(<TaskItem task={sampleTask} onEdit={onEdit} onDelete={jest.fn()} />);

    fireEvent.click(screen.getByTestId('task-edit-1'));
    expect(onEdit).toHaveBeenCalledWith(sampleTask);
  });

  it('calls onDelete with the task id when Delete is clicked', () => {
    const onDelete = jest.fn();
    render(<TaskItem task={sampleTask} onEdit={jest.fn()} onDelete={onDelete} />);

    fireEvent.click(screen.getByTestId('task-delete-1'));
    expect(onDelete).toHaveBeenCalledWith(1);
  });
});
