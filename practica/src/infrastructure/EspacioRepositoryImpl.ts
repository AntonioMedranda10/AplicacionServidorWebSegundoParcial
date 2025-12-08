import { IEspacioRepository } from "../repositories/IEspacioRepository";
import { IEspacio } from "../entities/Espacio";
import { dbEspacios, dbClasificaciones } from "../db";
import { v4 as uuidv4 } from 'uuid';
// Este tipo ya estaba definido en el contrato, lo volvemos a poner aquí por claridad
type Callback<T> = (error: Error | null, resultado?: T) => void;

export class EspacioRepositoryImpl implements IEspacioRepository {
  // ----------------------------------------------------------------------
  // CREATE: Implementación con CALLBACKS
  // ----------------------------------------------------------------------
  create(espacioData: Omit<IEspacio, 'id' | 'estaActivo'>, callback: Callback<IEspacio>): void {
    setTimeout(() => {
      const clasificacionExiste = dbClasificaciones.some(c => c.id === espacioData.clasificacionId);
      if (!clasificacionExiste) {
        return callback(new Error("La Clasificación de Espacio proporcionada no existe."));
      }
      const nuevoEspacio: IEspacio = {
        id: uuidv4(),
        estaActivo: true, 
        ...espacioData
      };
      dbEspacios.push(nuevoEspacio);
      callback(null, nuevoEspacio);
    }, 500); 
  }

  // ----------------------------------------------------------------------
  // READ: Implementación con ASYNC/AWAIT
  // ----------------------------------------------------------------------
  async findById(id: string): Promise<IEspacio | null> {
    await new Promise(resolve => setTimeout(resolve, 100)); 
    return dbEspacios.find(e => e.id === id) || null;
  }

  async findAll(): Promise<IEspacio[]> {
    await new Promise(resolve => setTimeout(resolve, 200)); 
    return dbEspacios;
  }

  // ----------------------------------------------------------------------
  // UPDATE: Implementación con PROMISES
  // ----------------------------------------------------------------------
  update(id: string, espacioParcial: Partial<Omit<IEspacio, 'id'>>): Promise<IEspacio | null> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = dbEspacios.findIndex(e => e.id === id);
        if (index === -1) {
          return reject(new Error(`Espacio con ID ${id} no encontrado para actualizar.`));
        }
        if (dbEspacios[index].nombre === 'Paraninfo ULEAM' && espacioParcial.nombre) {
          return reject(new Error("Error de negocio: El nombre del Paraninfo ULEAM es fijo."));
        }
        dbEspacios[index] = { ...dbEspacios[index], ...espacioParcial };
        resolve(dbEspacios[index]);
      }, 400);
    });
  }

  // ----------------------------------------------------------------------
  // DELETE: Implementación con ASYNC/AWAIT
  // ----------------------------------------------------------------------
  async delete(id: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = dbEspacios.findIndex(e => e.id === id);
    if (index === -1) {
      return false; 
    }
    dbEspacios.splice(index, 1);
    return true; 
  }
}