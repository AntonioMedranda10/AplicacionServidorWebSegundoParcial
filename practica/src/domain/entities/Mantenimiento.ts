/**
 * Registra periodos en los que un Espacio está inactivo por mantenimiento.
 * Es una entidad 'N' en la relación N:1 con IEspacio.
 */
export interface IMantenimiento {
  id: string;
  
  // Clave Foránea que establece la relación N:1
  espacioId: string; // FK a IEspacio
  
  fechaInicio: Date; // Usaremos objetos Date para fechas precisas
  fechaFin: Date;
  tipoMantenimiento: string; // Ej: 'Preventivo', 'Correctivo'
}