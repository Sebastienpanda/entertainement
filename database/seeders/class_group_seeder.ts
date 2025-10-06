import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { ClassGroupFactory } from '#database/factories/class_group_factory'

export default class extends BaseSeeder {
  async run() {
    await ClassGroupFactory.with('students', 10).createMany(3)
  }
}
