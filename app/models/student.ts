import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, manyToMany } from '@adonisjs/lucid/orm'
import ClassGroup from '#models/class_group'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'
import Course from '#models/course'

export default class Student extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare firstName: string

  @column()
  declare lastName: string

  @column()
  declare email: string

  @column()
  declare classGroupId: number | null

  @belongsTo(() => ClassGroup)
  declare classGroup: BelongsTo<typeof ClassGroup>

  @manyToMany(() => Course, {
    pivotTable: 'course_students',
    pivotForeignKey: 'student_id',
    pivotRelatedForeignKey: 'course_id',
  })
  declare courses: ManyToMany<typeof Course>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
