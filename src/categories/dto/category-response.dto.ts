import { IsDate, IsNumber, IsString } from 'class-validator';

export class ResponseCategoryDto {
  @IsNumber()
  id: number;

  @IsString()
  name: string;

  @IsDate()
  createdAt: Date;

  @IsDate()
  updatedAt: Date;
}
