import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { BugStatus } from './enums/bug-status.enum';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentsRepository: Repository<Student>,
  ) {}

  findAll(): Promise<Student[]> {
    return this.studentsRepository.find({ order: { id: 'ASC' } });
  }

  findByBugStatus(status: BugStatus): Promise<Student[]> {
    return this.studentsRepository.find({ where: { bug: status } });
  }

  create(createStudentDto: CreateStudentDto): Promise<Student> {
    const student = this.studentsRepository.create(createStudentDto);
    return this.studentsRepository.save(student);
  }

  // ✅ UNE SEULE définition de getStatsByBug
  async getStatsByBug(): Promise<any[]> {
    return this.studentsRepository
      .createQueryBuilder('student')
      .select('student.bug', 'bug')
      .addSelect('COUNT(*)', 'count')
      .groupBy('student.bug')
      .getRawMany();
  }

  // ✅ UNE SEULE définition de getCountByCountry (avec ORDER BY)
  async getCountByCountry(): Promise<any[]> {
    return this.studentsRepository
      .createQueryBuilder('student')
      .select('student.country_of_birth', 'country')
      .addSelect('COUNT(*)', 'count')
      .where('student.country_of_birth IS NOT NULL')
      .groupBy('student.country_of_birth')
      .orderBy('count', 'DESC')
      .getRawMany();
  }
}