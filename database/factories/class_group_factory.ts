import factory from '@adonisjs/lucid/factories'
import ClassGroup from '#models/class_group'
import { StudentFactory } from '#database/factories/student_factory'

export const ClassGroupFactory = factory
  .define(ClassGroup, async ({ faker }) => {
    return {
      name: faker.commerce.department(),
    }
  })
  .relation('students', () => StudentFactory)
  .build()
