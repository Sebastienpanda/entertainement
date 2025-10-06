import type { HttpContext } from '@adonisjs/core/http'
import Student from '#models/student'

export default class StudentsController {
  /**
   * Display a list of resource
   */
  async index() {
    return Student.query()
      .preload('classGroup')
      .preload('courses', (courseQuery) => {
        courseQuery.preload('teacher')
      })
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {
    return await Student.query()
      .where('id', params.id)
      .preload('classGroup')
      .preload('courses', (courseQuery) => {
        courseQuery.preload('teacher')
      })
      .select('id', 'firstName', 'lastName', 'email', 'createdAt', 'updatedAt')
      .firstOrFail()
  }
}
