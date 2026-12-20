export interface User {
  roles: string[];
  username?: string; 
  email?: string;
  [key: string]: any;
}