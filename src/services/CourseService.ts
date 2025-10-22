import { CourseConnector } from '../connectors/CourseConnector'

export class CourseService {
   private static instance: CourseService
   private courseConnector = CourseConnector.getInstance()

   private constructor() {}

   static getInstance(): CourseService {
      if (!this.instance) {
         this.instance = new CourseService()
      }
      return this.instance
   }

   async createCourse(data: { title: string; description?: string; createdBy: string }) {
      return this.courseConnector.createCourse(data)
   }

   async getAllCourses() {
      return this.courseConnector.getAllCourses()
   }

   async getCourseById(id: number) {
      return this.courseConnector.getCourseById(id)
   }

   async updateCourse(id: number, data: { title: string; description?: string; createdBy: string }) {
      return this.courseConnector.updateCourse(id, data)
   }

   async deleteCourse(id: number) {
      return this.courseConnector.deleteCourse(id)
   }
}