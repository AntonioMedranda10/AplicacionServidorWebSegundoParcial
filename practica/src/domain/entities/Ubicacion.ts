import type { IEspacio } from './Espacio'; // Ajusta la ruta según la ubicación real de IEspacio

export interface IUbicacion {
  id: string; 
  nombre: string; // Ej: 'Bloque de Deportes' o 'Edificio Central'
  campus: 'Manta'; 
  
  espacios: IEspacio[]; // Muchos espacios dependen de esta ubicación.
}