export interface DecodedToken {
    id: string;
    email?: string;
    username?: string;
    iat?: number;
    exp?: number;
}