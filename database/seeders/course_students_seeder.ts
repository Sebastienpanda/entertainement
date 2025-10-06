import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Student from '#models/student'
import Course from '#models/course'

export default class extends BaseSeeder {
  async run() {
    const students = await Student.all()
    const courses = await Course.all()

    for (const student of students) {
      const randomCourses = courses.toSorted(() => 0.5 - Math.random()).slice(0.2)
      await student.related('courses').attach(randomCourses.map((c) => c.id))
    }
  }
}
