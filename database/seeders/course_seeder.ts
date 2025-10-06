import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { CourseFactory } from '#database/factories/course_factory'

export default class extends BaseSeeder {
  async run() {
    await CourseFactory.with('teacher').createMany(10)
  }
}
