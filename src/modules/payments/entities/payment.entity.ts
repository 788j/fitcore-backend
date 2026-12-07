import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('pagos')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'usuario_id', type: 'uuid' })
  usuario_id: string;

  @Column({ name: 'membresia_id', type: 'uuid', nullable: true })
  membresia_id: string | null;

  @Column({ name: 'monto', type: 'numeric', precision: 12, scale: 2 })
  monto: number;

  @Column({ name: 'metodo_pago', type: 'varchar', length: 50 })
  metodo_pago: string;

  @Column({ name: 'fecha_pago', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha_pago: Date;

  @Column({ name: 'observacion', type: 'text', nullable: true })
  observacion: string | null;
}