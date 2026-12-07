import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { AccessService } from './access.service';
import { AccessLog } from './access.entity';

@Controller('access')
export class AccessController {
  constructor(private readonly accessService: AccessService) {}

  @Post()
  create(@Body() body: Partial<AccessLog>) {
    return this.accessService.create(body);
  }

  @Get()
  findAll() {
    return this.accessService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.accessService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.accessService.remove(id);
  }
}