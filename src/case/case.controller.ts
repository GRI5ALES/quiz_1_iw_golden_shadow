import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { CaseService } from './case.service';
import { CreateCaseDto } from './dto/create-case.dto';
import { UpdateCaseDto } from './dto/update-case.dto';

@Controller('cases')
export class CaseController {
  constructor(private readonly caseService: CaseService) {}

  @Post()
  create(@Body() CreateCaseDto: CreateCaseDto) {
    return this.caseService.create(CreateCaseDto);
  }

  @Get()
  findAll() {
    return this.caseService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.caseService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() UpdateCaseDto: Partial<UpdateCaseDto>) {
    return this.caseService.update(id, UpdateCaseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.caseService.remove(id);
  }
}