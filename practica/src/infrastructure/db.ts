// src/infrastructure/data/db.ts
import { IClasificacionEspacio } from "../../domain/entities/ClasificacionEspacio";
import { IUbicacion } from "../../domain/entities/Ubicacion";
import { IHorarioFijo } from "../../domain/entities/HorarioFijo";
import { IMantenimiento } from "../../domain/entities/Mantenimiento";
import { IEspacio } from "../../domain/entities/Espacio";

import { v4 as uuidv4 } from 'uuid';

// --- Entidades de Soporte ---

export const dbClasificaciones: IClasificacionEspacio[] = [
  { id: 'clas-cancha-id', nombre: 'Cancha', requiereIluminacion: true },
  { id: 'clas-auditorio-id', nombre: 'Auditorio', requiereIluminacion: true },
  { id: 'clas-paraninfo-id', nombre: 'Paraninfo', requiereIluminacion: true },
];

export const dbUbicaciones: IUbicacion[] = [
  { id: 'ubic-deportes-id', nombre: 'Bloque de Deportes', campus: 'Manta' },
  { id: 'ubic-central-id', nombre: 'Edificio Central', campus: 'Manta' },
  { id: 'ubic-chone-id', nombre: 'Campus Chone', campus: 'Chone' },
];

export const dbHorariosFijos: IHorarioFijo[] = [
  { id: uuidv4(), espacioId: 'esp-cancha-sintetica', diaSemana: 'Martes', horaInicio: '19:00', horaFin: '21:00', motivo: 'Liga de Fútbol Sala' },
  { id: uuidv4(), espacioId: 'esp-auditorio-principal', diaSemana: 'Lunes', horaInicio: '09:00', horaFin: '11:00', motivo: 'Clase de Cátedra' },
];

export const dbMantenimientos: IMantenimiento[] = [
  { id: uuidv4(), espacioId: 'esp-paraninfo-uleam', fechaInicio: new Date('2025-10-01T08:00:00Z'), fechaFin: new Date('2025-10-03T18:00:00Z'), tipoMantenimiento: 'Preventivo', autorizadoPor: 'Dirección de Servicios' },
];

// --- Entidad Principal (10 Espacios) ---
export const dbEspacios: IEspacio[] = [
  { id: 'esp-cancha-sintetica', nombre: 'Cancha Sintética Principal', capacidadMaxima: 80, estaActivo: true, clasificacionId: 'clas-cancha-id', ubicacionId: 'ubic-deportes-id' },
  { id: 'esp-auditorio-principal', nombre: 'Auditorio Principal', capacidadMaxima: 300, estaActivo: true, clasificacionId: 'clas-auditorio-id', ubicacionId: 'ubic-central-id' },
  { id: 'esp-paraninfo-uleam', nombre: 'Paraninfo ULEAM', capacidadMaxima: 450, estaActivo: false, clasificacionId: 'clas-paraninfo-id', ubicacionId: 'ubic-central-id' },
  { id: uuidv4(), nombre: 'Cancha de Vóley 1', capacidadMaxima: 30, estaActivo: true, clasificacionId: 'clas-cancha-id', ubicacionId: 'ubic-deportes-id' },
  { id: uuidv4(), nombre: 'Auditorio Bloque C', capacidadMaxima: 150, estaActivo: true, clasificacionId: 'clas-auditorio-id', ubicacionId: 'ubic-central-id' },
  { id: uuidv4(), nombre: 'Cancha de Básquet Chone', capacidadMaxima: 50, estaActivo: true, clasificacionId: 'clas-cancha-id', ubicacionId: 'ubic-chone-id' },
  { id: uuidv4(), nombre: 'Mini Auditorio Postgrado', capacidadMaxima: 50, estaActivo: true, clasificacionId: 'clas-auditorio-id', ubicacionId: 'ubic-central-id' },
  { id: uuidv4(), nombre: 'Cancha Múltiple Sur', capacidadMaxima: 100, estaActivo: true, clasificacionId: 'clas-cancha-id', ubicacionId: 'ubic-deportes-id' },
  { id: uuidv4(), nombre: 'Auditorio Sede Chone', capacidadMaxima: 200, estaActivo: true, clasificacionId: 'clas-auditorio-id', ubicacionId: 'ubic-chone-id' },
  { id: uuidv4(), nombre: 'Cancha Sintética 2', capacidadMaxima: 70, estaActivo: true, clasificacionId: 'clas-cancha-id', ubicacionId: 'ubic-deportes-id' },
];