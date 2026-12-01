export interface User {
    ID: number;
    id?: number;
    name: string;
    email: string;
    password: string;
    confirm?: string;
    role: 'admin' | 'user';
    created_at?: string;
    updated_at?: string;
}