export enum UserRole {
   STUDENT = 'student',
   TEACHER = 'teacher',
   ADMIN = 'admin',
}

export type User = {
   id: string,
   email: string,
   role: UserRole,
}

export interface JwtPayload {
	id: string
	email: string
	role: UserRole
}

export type CreateUserInput = {
   email: string
   password: string
   firstName: string
   lastName: string
   role: UserRole
   isApproved: boolean
}