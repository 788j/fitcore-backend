import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,
  ) {}

  create(createPaymentDto: CreatePaymentDto) {
    const payment = this.paymentRepo.create({
      usuario_id: createPaymentDto.usuario_id,
      membresia_id: createPaymentDto.membresia_id || null,
      monto: Number(createPaymentDto.monto),
      metodo_pago: createPaymentDto.metodo_pago,
      fecha_pago: createPaymentDto.fecha_pago ? new Date(createPaymentDto.fecha_pago) : new Date(),
      observacion: createPaymentDto.observacion || null,
    });
    return this.paymentRepo.save(payment);
  }

  findAll() {
    return this.paymentRepo.find({
      order: { fecha_pago: 'DESC' },
    });
  }

  async findOne(id: string) {
    const payment = await this.paymentRepo.findOne({ where: { id } });
    if (!payment) {
      throw new NotFoundException(`Pago con id ${id} no encontrado`);
    }
    return payment;
  }

  async update(id: string, updatePaymentDto: UpdatePaymentDto) {
    const payment = await this.findOne(id);
    Object.assign(payment, updatePaymentDto);
    return this.paymentRepo.save(payment);
  }

  async remove(id: string) {
    const payment = await this.findOne(id);
    return this.paymentRepo.remove(payment);
  }
}