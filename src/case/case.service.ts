import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Case } from './entities/case.entity';
import { CreateCaseDto } from './dto/create-case.dto';
import { identity, NotFoundError } from 'rxjs';
import { UpdateCaseDto } from './dto/update-case.dto';

@Injectable()
export class CaseService {
  constructor(
    @InjectModel(Case.name) 
    private readonly caseModel: Model<Case>
  ) {}

  async create(CreateCaseDto: CreateCaseDto) {
    const Case = this.caseModel.create(CreateCaseDto);
    return Case;
  }

  async findAll() {
    return this.caseModel.find({});
  }

  async findOne(id: string) {
    const Case = await this.caseModel.findOne({_id:id});
    if (!Case){
      throw new NotFoundException("no existe el elemento buscado")
    }
    return Case;
  }

  update(id: string, UpdateCaseDto: Partial<UpdateCaseDto>) {
    const Case = this.caseModel.findById(id);
    this.caseModel.updateOne({id}, UpdateCaseDto)
  }

  remove(id: string) {
    return this.caseModel.deleteOne({_id:id});
  }
}