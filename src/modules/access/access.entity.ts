import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('control_acceso')
export class AccessLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'usuario_id', type: 'uuid' })
  usuario_id: string;

  @Column({ name: 'tipo_evento', type: 'varchar', length: 30, default: 'INGRESO' })
  tipo_evento: string;

  @Column({ name: 'permitido', type: 'boolean', default: true })
  permitido: boolean;

  @Column({ name: 'motivo', type: 'varchar', length: 150, nullable: true })
  motivo: string | null;

  @CreateDateColumn({ name: 'fecha_hora' })
  fecha_hora: Date;
}
