declare namespace Express {
  interface Request {
    user?: {
      id: string;
      studentCode: string;
      role: string;
      examId?: string;
    };
    email?: string;
  }
}
