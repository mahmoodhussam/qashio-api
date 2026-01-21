import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { ResponseCategoryDto } from './dto/category-response.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('api/v1/categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}
  // Controller methods will go here
  @Get()
  getCategories(): Promise<ResponseCategoryDto[]> {
    // Logic to get categories
    return this.categoriesService.getCategories();
  }

  @Get('/spend/:id')
  getTransactionsPerCategory(@Param('id') id: number): Promise<number> {
    // Logic to get categories
    return this.categoriesService.getTransactionsPerCategory(id);
  }

  @Get('/:id')
  getCategory(@Param('id') id: number) {
    // Logic to get a category by ID
    return this.categoriesService.getCategoryById(id);
  }

  @Post()
  createCategory(@Body() categoryData: CreateCategoryDto) {
    // Logic to create a category
    return this.categoriesService.createCategory(categoryData);
  }

  @Put('/:id')
  updateCategory(
    @Param('id') id: number,
    @Body() categoryData: UpdateCategoryDto,
  ) {
    // Logic to update a category
    return this.categoriesService.updateCategory(id, categoryData);
  }
}
