export interface IBrand {
  readonly id: number;
  readonly name: string;
  readonly logoUrl?: string | null;
  readonly watchCount: number;
}

export interface IBrandCreate {
  readonly name: string;
  readonly logoUrl?: string;
}

export interface IBrandUpdate {
  readonly id: number;
  readonly name: string;
  readonly logoUrl?: string;
}

export interface IApiMessageResponse {
  readonly message: string;
}