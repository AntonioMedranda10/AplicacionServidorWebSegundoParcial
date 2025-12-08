export interface IHorarioFijo {
  id: string;
  // Clave Foránea que establece la relación N:1
  espacioId: string; // FK a IEspacio
  diaSemana: string; // Ej: 'Lunes'
  horaInicio: string; // Ej: '18:00'
  horaFin: string; // Ej: '20:00'
  motivo: string; // Ej: 'Liga Interna de futbol 7 '
}