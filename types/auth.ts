export interface AuthPayload {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'lawyer' | 'client';
}