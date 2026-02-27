import { Controller, Get, Post, Body, Param, ParseEnumPipe } from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { Student } from './entities/student.entity';
import { BugStatus } from './enums/bug-status.enum';

@Controller('api/students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  findAll(): Promise<Student[]> {
    return this.studentsService.findAll();
  }

  @Get('bug/:status')
  findByBugStatus(
    @Param('status', new ParseEnumPipe(BugStatus)) status: BugStatus
  ): Promise<Student[]> {
    return this.studentsService.findByBugStatus(status);
  }

  @Post()
  create(@Body() createStudentDto: CreateStudentDto): Promise<Student> {
    return this.studentsService.create(createStudentDto);
  }

  @Get('stats/by-bug')
  getStatsByBug() {
    return this.studentsService.getStatsByBug();
  }

  @Get('stats/by-country')
  getStatsByCountry() {
    return this.studentsService.getCountByCountry();
  }
}