import { User, UserRole } from '../types';
export interface CreateUserByAdminInput {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: UserRole;
}
export interface UpdateUserByAdminInput {
    firstName?: string;
    lastName?: string;
    role?: UserRole;
}
type SafeUser = Omit<User, 'password'>;
export declare class UserService {
    getOrganizationUsers(organizationId: string): Promise<SafeUser[]>;
    getAssignableUsers(organizationId: string): Promise<Array<Pick<SafeUser, 'id' | 'firstName' | 'lastName' | 'email' | 'role'>>>;
    createUser(input: CreateUserByAdminInput, organizationId: string): Promise<SafeUser>;
    updateUser(userId: string, input: UpdateUserByAdminInput, organizationId: string, requesterId: string): Promise<SafeUser>;
    deleteUser(userId: string, organizationId: string, requesterId: string): Promise<void>;
}
export declare const userService: UserService;
export {};
//# sourceMappingURL=user.service.d.ts.map