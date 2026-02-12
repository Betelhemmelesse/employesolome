export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  passwordHash: string;
  email?: string;
}

export interface AuthResponse {
  token: string;
}

export interface DecodedToken {
  sub: string;
  jti: string;
  exp: number;
  iss: string;
  aud: string;
}
