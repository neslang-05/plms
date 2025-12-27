import jwt, { SignOptions } from 'jsonwebtoken';

export interface JwtPayload {
  sub: string;
  role: string;
  email: string;
  type: 'access' | 'refresh';
}

export const signToken = (
  payload: JwtPayload,
  secret: string,
  options: SignOptions,
): string => jwt.sign(payload, secret, options);

export const verifyToken = <T>(token: string, secret: string): T => {
  return jwt.verify(token, secret) as T;
};
