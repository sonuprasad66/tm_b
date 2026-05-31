import { UserRole } from '../types';
export interface RegisterInput {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    organizationName: string;
}
export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        role: UserRole;
        organizationId: string;
    };
}
export declare class AuthService {
    register(input: RegisterInput): Promise<AuthTokens>;
    login(email: string, password: string): Promise<AuthTokens>;
    refresh(refreshToken: string): Promise<AuthTokens>;
    logout(refreshToken: string): Promise<void>;
    private generateTokensForUser;
}
export declare const authService: AuthService;
//# sourceMappingURL=auth.service.d.ts.map