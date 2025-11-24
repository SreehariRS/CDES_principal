export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface AuthenticatedUser {
  id?: string;
  name?: string;
  role?: string;
  email?: string;
  [key: string]: unknown;
}

export interface AuthResponse extends AuthTokens {
  user?: AuthenticatedUser;
  expiresIn?: number;
  [key: string]: unknown;
}

export interface ApiEnvelope<T> {
  data: T;
  message?: string;
  statusCode?: number;
  success?: boolean;
}

