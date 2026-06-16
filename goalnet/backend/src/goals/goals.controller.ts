import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { GoalsService, Goal } from './goals.service';

@Controller('api/v1/goals')
export class GoalsController {
  constructor(private readonly goalsService: GoalsService) {}

  @Get()
  findAll(): Goal[] {
    return this.goalsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Goal {
    return this.goalsService.findOne(id);
  }

  @Post()
  create(
    @Body('title') title: string,
    @Body('description') description?: string,
  ): Goal {
    return this.goalsService.create(title, description);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updates: Partial<Omit<Goal, 'id' | 'createdAt'>>,
  ): Goal {
    return this.goalsService.update(id, updates);
  }

  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    this.goalsService.remove(id);
    return { message: `Goal ${id} deleted successfully` };
  }
}