import { NextFunction, Request, Response } from 'express'
import { CourseService } from '../services/CourseService'
import { requireUser } from '../utils/requireUser'

export class CourseController {
   private courseService = CourseService.getInstance()

   create = this.handle(async (req, res) => {
      const { title, description } = req.body
      const { id: createdBy } = requireUser(req)

      const course = await this.courseService.createCourse({ title, description, createdBy })
      res.status(201).json(course)
   })

   getAll = this.handle(async (_, res) => {
      const courses = await this.courseService.getAllCourses()
      res.status(200).json(courses)
   })

   getById = this.handle(async (req, res) => {
      const id = Number(req.params.id)
      const course = await this.courseService.getCourseById(id)
      res.status(200).json(course)
   })

   update = this.handle(async (req, res) => {
      const id = Number(req.params.id)
      const { title, description } = req.body
      const { id: createdBy } = requireUser(req)
      const updatedCourse = await this.courseService.updateCourse(id, { title, description, createdBy })
      res.status(200).json(updatedCourse)
   })

   delete = this.handle(async (req, res) => {
      const id = Number(req.params.id)
      await this.courseService.deleteCourse(id)
      res.status(200).json({ message: 'Course deleted successfully' })
   })

   private handle(
      fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
   ) {
      return (req: Request, res: Response, next: NextFunction) => {
         fn(req, res, next).catch(next)
      }
   }
}