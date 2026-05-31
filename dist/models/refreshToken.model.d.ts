import { RefreshToken } from '../types';
export declare class RefreshTokenModel {
    create(token: string, userId: string, expiresAt: Date): Promise<RefreshToken>;
    findByToken(token: string): Promise<RefreshToken | null>;
    deleteByToken(token: string): Promise<void>;
    deleteByUserId(userId: string): Promise<void>;
    deleteExpired(): Promise<void>;
}
export declare const refreshTokenModel: RefreshTokenModel;
//# sourceMappingURL=refreshToken.model.d.ts.map