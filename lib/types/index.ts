export type UserStatus = 'active' | 'inactive' | 'pending';
export type UserRole = 'Admin' | 'Editor' | 'Viewer' | 'Manager';

export interface User {
  id: string;
  name: string;
  email: string;
  gender: string;
  age: number;
  role: UserRole;
  status: UserStatus;
  country?: string; // Optional ISO standard country code (e.g. 'EG', 'US')
  avatar?: string;
  category?: string;
  interests?: string[];
  createdAt: string;
}

export interface Country {
  code: string;
  name: string;
  flag: string;
}
