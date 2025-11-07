declare namespace Express {
  interface Request {
    user?: {
      id: string;
      studentCode: string;
      role: string;
      examId?: string;
    };
    email?: string;
    context?: {
      [key: string]: any;
      userId: string;
      role: string;
      ip: string;
      userAgent: string;
      requestAt: Date;
    }
  }
}
