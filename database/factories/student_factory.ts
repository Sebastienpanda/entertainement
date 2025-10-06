import factory from '@adonisjs/lucid/factories'
import Student from '#models/student'
import { ClassGroupFactory } from '#database/factories/class_group_factory'

export const StudentFactory = factory
  .define(Student, async ({ faker }) => {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
    }
  })
  .relation('classGroup', () => ClassGroupFactory)
  .build()
