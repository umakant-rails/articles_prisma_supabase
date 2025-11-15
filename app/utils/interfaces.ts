import { Prisma } from "../generated/prisma/client";

export interface Request { method: string; url: string; }

export type RegisterForm = {
  email: string;
  username: string;
  password: string;
  roleId: number;
  confirm_password: string;
};

export type RegisterErrors = {
  username?: string;
  email?: string;
  password?: string;
  confirm_password?: string;
};

export type LoginForm = {email: string, password: string}

export type CurrentUser = {id:number, email:string, username: string, roleId: number}
export type User = CurrentUser;
export type NewUser = {email:string, username: string, roleId: number, password: string};
export type UpdateUser = {id: number, form: FormData | Partial<NewUser>;}

export type Article = {
  id: number, 
  title: string, 
  content: string, 
  authorId: number | null, 
  tagId: number | null, 
  userId: number,
  tag?: Tag,
  author?: Author,
  user?: User
};
export type NewArticle = {title: string, content: string, authorId: number, tagId: number | null, userId: number};
export type UpdateArticle = {id: number, form: Partial<NewArticle>}

export type Tag = {id:number, name:string};
export type NewTag = {name:string};
export type UpdateTag = {id: number, form: FormData | Partial<NewTag>}

export type Author = {id:number, name:string, biography: string};
export type NewAuthor = {name:string, biography: string};
export type UpdateAuthor = {id: number, form: FormData | Partial<NewAuthor>;}