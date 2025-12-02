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

export interface Staff {
  id: string;
  clientId: string;
  email: string;
  username: string;
  name: string;
  phone: string;
  role?: string;
  supervisorId?: string;
  timezone?: string;
  whatsappNumber?: string;
  profilePicture?: string;
  [key: string]: unknown;
}

export interface AuthResponse extends AuthTokens {
  user?: AuthenticatedUser;
  staff?: Staff;
  expiresIn?: number;
  [key: string]: unknown;
}

export interface ApiEnvelope<T> {
  data: T;
  message?: string;
  statusCode?: number;
  success?: boolean;
}

