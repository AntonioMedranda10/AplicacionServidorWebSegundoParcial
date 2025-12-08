import { IEspacioRepository } from "../domain/repositories/IEspacioRepository";
import { IEspacio } from "../domain/entities/Espacio";

/**
 * Clase de servicio que encapsula la lógica de negocio y orquesta las operaciones.
 * Solo conoce las interfaces (contratos) del Dominio, no las implementaciones de Infraestructura.
 */
export class EspacioService {
  // Inyección de Dependencia (DI): Recibe el CONTRATO a través del constructor.
  constructor(private readonly espacioRepository: IEspacioRepository) {}

  // CREATE (Delegación Callbacks)
  crearEspacio(espacioData: Omit<IEspacio, 'id' | 'estaActivo'>, callback: (error: Error | null, espacio?: IEspacio) => void): void {
    // Delega el trabajo al repositorio.
    this.espacioRepository.create(espacioData, callback);
  }

  // READ (Async/Await)
  async obtenerTodos(): Promise<IEspacio[]> {
    // Usa 'await' para esperar la Promise devuelta por el método async del repositorio.
    return await this.espacioRepository.findAll();
  }
  
  // UPDATE (Promises)
  async actualizarEspacio(id: string, espacioParcial: Partial<Omit<IEspacio, 'id'>>): Promise<IEspacio | null> {
    // Usa 'await' para esperar la resolución o rechazo (reject) de la Promise.
    return await this.espacioRepository.update(id, espacioParcial);
  }

  // DELETE (Async/Await)
  async eliminarEspacio(id: string): Promise<boolean> {
    // Usa 'await' para esperar la Promise.
    return await this.espacioRepository.delete(id);
  }
}