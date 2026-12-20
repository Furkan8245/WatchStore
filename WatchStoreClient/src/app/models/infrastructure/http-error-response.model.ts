export interface IHttpErrorResponse {
  error?: {
    message?: string;
  };
  message: string;
  status: number;
}