// API calls related to authentication.
import axiosClient from './axiosClient';
import { AuthTokens, User } from '../types';

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  password2: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export const authApi = {
  register: (payload: RegisterPayload): Promise<{ data: User }> =>
    axiosClient.post('/auth/register/', payload),

  login: (payload: LoginPayload): Promise<{ data: AuthTokens }> =>
    axiosClient.post('/auth/login/', payload),

  me: (): Promise<{ data: User }> => axiosClient.get('/auth/me/'),
};
