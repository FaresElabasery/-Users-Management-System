import { User } from './types';

// Centralized in-memory store
const users: User[] = [
  {
    id: 'user-1',
    name: 'Ahmed Ali',
    email: 'ahmed.ali@example.com',
    gender: 'Male',
    age: 28,
    role: 'Admin',
    status: 'active',
    country: 'EG',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
  },
  {
    id: 'user-2',
    name: 'Sarah Smith',
    email: 'sarah.smith@example.com',
    gender: 'Female',
    age: 32,
    role: 'Editor',
    status: 'pending',
    country: 'US',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
  },
  {
    id: 'user-3',
    name: 'Jean Dupont',
    email: 'jean.dupont@example.com',
    gender: 'Male',
    age: 45,
    role: 'Viewer',
    status: 'inactive',
    country: 'FR',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
  }
];

export const mockDb = {
  getUsers: () => {
    return [...users];
  },
  createUser: (userData: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...userData,
      id: `user-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    return newUser;
  },
};
