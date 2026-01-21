import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Food', description: 'The name of the category' })
  @IsString()
  name: string;

  @ApiProperty({ example: 1, description: 'The budget ID of the category' })
  @IsInt()
  budgetId: number;
}
