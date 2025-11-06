import 'express-session';

declare module 'express-session' {
  interface SessionData {
    user?: {
      userId: number;
      id: number;
      username?: string;
      role: 'member' | 'admin',
      email?: string;
      loginAt: Date;
    }
    candidateId?: string;
  }
}