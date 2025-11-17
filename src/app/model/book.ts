import { User } from "./user";

export interface Book {
    id: number;
    title: string;
    description?: string;
    createdAt: string;
    userId: string;
    user: User;
}
