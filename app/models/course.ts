import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, manyToMany } from '@adonisjs/lucid/orm'
import Teacher from '#models/teacher'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'
import Student from '#models/student'

export default class Course extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare description: string | null

  @column()
  declare teacherId: number | null

  @belongsTo(() => Teacher)
  declare teacher: BelongsTo<typeof Teacher>

  @manyToMany(() => Student, {
    pivotTable: 'course_student',
    pivotForeignKey: 'course_id',
    pivotRelatedForeignKey: 'student_id',
  })
  declare students: ManyToMany<typeof Student>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
