import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AccessLog } from './access.entity';

@Injectable()
export class AccessService {
  constructor(
    @InjectRepository(AccessLog)
    private readonly accessRepo: Repository<AccessLog>,
  ) {}

  create(body: Partial<AccessLog>) {
    const record = this.accessRepo.create({
      usuario_id: body.usuario_id,
      tipo_evento: body.tipo_evento || 'INGRESO',
      permitido: body.permitido !== undefined ? Boolean(body.permitido) : true,
      motivo: body.motivo || null,
    });
    return this.accessRepo.save(record);
  }

  findAll() {
    return this.accessRepo.find({
      order: { fecha_hora: 'DESC' },
    });
  }

  async findOne(id: string) {
    const record = await this.accessRepo.findOne({ where: { id } });
    if (!record) {
      throw new NotFoundException(`Registro de acceso ${id} no encontrado`);
    }
    return record;
  }

  async remove(id: string) {
    const record = await this.findOne(id);
    return this.accessRepo.remove(record);
  }
}