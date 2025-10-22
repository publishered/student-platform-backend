import { eq } from 'drizzle-orm'
import { db } from '../db'
import { courses } from '../db/schema/coursesSchema'

export class CourseConnector {
   private static instance: CourseConnector

   private constructor() {}

   static getInstance(): CourseConnector {
      if (!this.instance) {
         this.instance = new CourseConnector()
      }
      return this.instance
   }

   async createCourse(data: { title: string; description?: string; createdBy: string }) {
      const { id: insertedId } = (await db.insert(courses).values(data).$returningId())[0]
      const [course] = await db.select().from(courses).where(eq(courses.id, insertedId))
      return course
   }

   async getAllCourses() {
      return db.select().from(courses)
   }

   async getCourseById(id: number) {
      const [course] = await db.select().from(courses).where(eq(courses.id, id))
      return course || null
   }

   async updateCourse(id: number, data: { title: string; description?: string, createdBy: string }) {
      await db.update(courses).set({
         ...data,
         description: data.description || null,
         createdAt: new Date(),
      }).where(eq(courses.id, id))
      const [updatedCourse] = await db.select().from(courses).where(eq(courses.id, id))
      return updatedCourse
   }

   async deleteCourse(id: number) {
      await db.delete(courses).where(eq(courses.id, id))
   }
}