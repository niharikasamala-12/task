// Unit test for LoginForm. Mocks the useAuth hook so we can assert that
// submitting the form calls login() with the right credentials.
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LoginForm } from '../components/Auth/LoginForm';
import { useAuth } from '../hooks/useAuth';

jest.mock('../hooks/useAuth');
jest.mock('../services/notificationService', () => ({ notify: jest.fn() }));

const mockedUseAuth = useAuth as jest.Mock;

describe('LoginForm', () => {
  it('calls login with the entered username and password', async () => {
    const login = jest.fn().mockResolvedValue(undefined);
    mockedUseAuth.mockReturnValue({ login });

    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByTestId('login-username'), { target: { value: 'alice' } });
    fireEvent.change(screen.getByTestId('login-password'), { target: { value: 'secret123' } });
    fireEvent.click(screen.getByTestId('login-submit'));

    await waitFor(() =>
      expect(login).toHaveBeenCalledWith({ username: 'alice', password: 'secret123' })
    );
  });
});
