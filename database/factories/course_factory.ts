import factory from '@adonisjs/lucid/factories'
import Course from '#models/course'
import { TeacherFactory } from '#database/factories/teacher_factory'

export const CourseFactory = factory
  .define(Course, async ({ faker }) => {
    return {
      title: faker.company.catchPhrase(),
      description: faker.lorem.sentence(),
    }
  })
  .relation('teacher', () => TeacherFactory)
  .build()
