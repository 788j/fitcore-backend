export class CreatePaymentDto {
  usuario_id: string;
  membresia_id?: string | null;
  monto: number;
  metodo_pago: string;
  fecha_pago?: string;
  observacion?: string | null;
}
