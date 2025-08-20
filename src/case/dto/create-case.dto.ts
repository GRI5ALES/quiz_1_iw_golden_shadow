import { IsString, IsArray, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class VictimDto {
  @IsString() name: string;
  @IsOptional() age?: number;
  @IsString() family: string;
  @IsString() murderMethod: string;
}

export class CreateCaseDto {
  @IsString() 
  caseNumber: string;
  
  @IsString() 
  description: string;
  
  @IsString() 
  detective: string;

  @IsArray() 
  @IsOptional() 
  relatedCases?: string[];

  @IsArray() 
  @ValidateNested({ each: true }) 
  @Type(() => VictimDto)
  
  victims: VictimDto[];
}