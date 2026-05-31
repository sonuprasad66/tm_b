import { User, UserRole } from '../types';
export interface CreateUserInput {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: UserRole;
    organizationId: string;
}
export declare class UserModel {
    create(input: CreateUserInput): Promise<User>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findByOrganization(organizationId: string): Promise<Omit<User, 'password'>[]>;
    update(id: string, updates: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>): Promise<User | null>;
    delete(id: string): Promise<void>;
}
export declare const userModel: UserModel;
//# sourceMappingURL=user.model.d.ts.map