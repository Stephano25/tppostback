import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { BugStatus } from '../enums/bug-status.enum';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'character', length: 100, nullable: true })
  first_name: string;

  @Column({ length: 100 })
  last_name: string;

  @Column({ length: 6, nullable: true })
  gender: string;

  @Column({ type: 'date', nullable: true })
  date_of_birth: Date;

  @Column({ length: 70, nullable: true })
  email: string;

  @Column({ length: 100, nullable: true })
  country_of_birth: string;

  @Column({
    type: 'enum',
    enum: BugStatus,
    default: BugStatus.NEW
  })
  bug: BugStatus;
}