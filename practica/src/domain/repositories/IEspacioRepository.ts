// src/domain/repositories/IEspacioRepository.ts
import type { IEspacio } from "../entities/Espacio";

// Definición del tipo de función para Callbacks: (error, resultado)
type Callback<T> = (error: Error | null, resultado?: T) => void;

/**
 * Contrato que define las operaciones de persistencia (CRUD) para la entidad IEspacio.
 * Cada operación debe seguir un paradigma asíncrono específico.
 */
export interface IEspacioRepository {
  // CREATE: Requerido: Callbacks
  // Omitimos el 'id' y 'estaActivo' porque los define la implementación del repositorio
  create(espacioData: Omit<IEspacio, 'id' | 'estaActivo'>, callback: Callback<IEspacio>): void;

  findById(id: string): Promise<IEspacio | null>;
  findAll(): Promise<IEspacio[]>;

  // UPDATE: Requerido: Promises
  update(id: string, espacioParcial: Partial<Omit<IEspacio, 'id'>>): Promise<IEspacio | null>;

  // DELETE: Requerido: Async/Await
  delete(id: string): Promise<boolean>;
}