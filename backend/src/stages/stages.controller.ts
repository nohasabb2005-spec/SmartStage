
/* SmartStage-Quartz-27 */

import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe
} from '@nestjs/common'

import { StagesService } from './stages.service'
import { Prisma } from '@prisma/client'

@Controller('stages')
export class StagesController {

  constructor(
    private readonly stagesService: StagesService
  ) {}

  // GET /stages
  @Get()
  findAll() {
    return this.stagesService.findAll()
  }

  // GET /stages/ville/Rabat
  // Cette route doit être avant /:id
  @Get('ville/:ville')
  findByVille(@Param('ville') ville: string) {
    return this.stagesService.findByVille(ville)
  }

  // GET /stages/1
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number
  ) {
    return this.stagesService.findOne(id)
  }

  // POST /stages
  @Post()
  create(
    @Body() data: Prisma.StageCreateInput
  ) {
    return this.stagesService.create(data)
  }

  // PATCH /stages/1
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Prisma.StageUpdateInput
  ) {
    return this.stagesService.update(id, data)
  }

  // DELETE /stages/1
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number
  ) {
    return this.stagesService.remove(id)
  }
}
