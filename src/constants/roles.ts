import { UserRole } from "../types"

export const ADMIN_ONLY = [UserRole.ADMIN]
export const ADMIN_AND_TEACHER = [UserRole.TEACHER, UserRole.ADMIN]
export const EVERYONE = [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT]