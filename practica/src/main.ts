
import { EspacioRepositoryImpl } from "./infrastructure//EspacioRepositoryImpl";
import { EspacioService } from "./application/EspacioService";
import { dbEspacios, dbClasificaciones, dbUbicaciones } from "./infrastructure/db";
import { IEspacio } from "./domain/entities/Espacio";
import chalk from 'chalk'; // Herramienta para colorear la salida (opcional, pero ayuda)

// ----------------------------------------------------
// 1. INICIALIZACIÓN (Conexión de Capas - Inyección de Dependencia)
// ----------------------------------------------------
const espacioRepository = new EspacioRepositoryImpl();
const espacioService = new EspacioService(espacioRepository);

let nuevoEspacioId: string = ''; 

async function ejecutarPruebas() {
  console.log(chalk.blue.bold("================================================"));
  console.log(chalk.white.bold(" PRÁCTICA 2: MÓDULO ESPACIOS ULEAM - ASINCRONÍA"));
  console.log(chalk.blue.bold("================================================"));
  console.log('------------------------------------------------');
  
  // ----------------------------------------------------
  // 2. CREATE: Demostración de CALLBACKS
  // ----------------------------------------------------
  console.log(chalk.cyan.bold(">>> 2. CREATE (CALLBACKS) - Creando 'Cancha de Tenis'..."));
  
  const clasifCancha = dbClasificaciones.find(c => c.nombre === 'Cancha')!;
  const ubicDeportes = dbUbicaciones.find(u => u.nombre === 'Bloque de Deportes')!;

  const nuevoEspacioData: Omit<IEspacio, 'id' | 'estaActivo'> = {
    nombre: "Cancha de Tenis 1",
    capacidadMaxima: 10,
    clasificacionId: clasifCancha.id,
    ubicacionId: ubicDeportes.id,
  };

  // El await new Promise nos permite esperar a que el Callback interno termine.
  await new Promise<void>((resolve) => {
    // Aquí usamos el Callbacks
    espacioService.crearEspacio(nuevoEspacioData, (error, espacio) => {
      if (error) {
        console.error(chalk.red.bold("❌ ERROR en CREATE (Callback):"), error.message);
      } else if (espacio) {
        nuevoEspacioId = espacio.id; 
        console.log(chalk.green("✅ Creado:"), chalk.white(`${espacio.nombre} (ID: ${nuevoEspacioId.substring(0, 4)}...)`));
      }
      resolve(); 
    });
  });
  console.log('------------------------------------------------');


  // ----------------------------------------------------
  // 3. UPDATE: Demostración de PROMISES (.then/.catch)
  // ----------------------------------------------------
  console.log(chalk.cyan.bold(">>> 3. UPDATE (PROMISES) - Modificando capacidad y estado..."));

  if (nuevoEspacioId) {
    // Usamos .then() y .catch() para manejar el éxito y el error de la Promise
    espacioService.actualizarEspacio(nuevoEspacioId, { 
      capacidadMaxima: 12,
      estaActivo: false 
    })
    .then(espacioActualizado => {
      if (espacioActualizado) {
        console.log(chalk.green("✅ Actualizado:"), chalk.white(`${espacioActualizado.nombre} -> Capacidad: ${espacioActualizado.capacidadMaxima}, Activo: ${espacioActualizado.estaActivo}`));
      }
    })
    .catch((error: Error) => {
        // Captura el reject (el error de la Promise)
        console.error(chalk.red.bold("❌ ERROR en UPDATE (Promise):"), error.message);
    });

    // Pequeña pausa para asegurar la ejecución asíncrona de la promesa
    await new Promise(resolve => setTimeout(resolve, 600)); 
  }
  console.log('------------------------------------------------');


  // ----------------------------------------------------
  // 4. READ: Demostración de ASYNC/AWAIT
  // ----------------------------------------------------
  console.log(chalk.cyan.bold(">>> 4. READ (ASYNC/AWAIT) - Consultando el listado completo..."));
  
  try {
    // Uso directo y limpio de await
    const espacios = await espacioService.obtenerTodos();
    console.log(chalk.green(`✅ Listado Obtenido. Total: ${espacios.length}`));
    
    const canchas = espacios.filter(e => e.clasificacionId === clasifCancha.id);
    console.log(chalk.gray(`   - Total de Canchas/Pistas encontradas: ${canchas.length}`));
  } catch (error) {
    console.error(chalk.red.bold("❌ ERROR en READ (Async/Await):"), error);
  }
  console.log('------------------------------------------------');

  // ----------------------------------------------------
  // 5. DELETE: Demostración de ASYNC/AWAIT
  // ----------------------------------------------------
  console.log(chalk.cyan.bold(">>> 5. DELETE (ASYNC/AWAIT) - Eliminando la Cancha de Tenis..."));

  if (nuevoEspacioId) {
    try {
      // Uso directo de await con try/catch
      const exito = await espacioService.eliminarEspacio(nuevoEspacioId);
      if (exito) {
        console.log(chalk.green("✅ Eliminado Exitosamente."));
      }
    } catch (error) {
      console.error(chalk.red.bold("❌ ERROR en DELETE (Async/Await):"), error);
    }
  }

  console.log(chalk.yellow(`Total de Espacios al Finalizar: ${dbEspacios.length}`));
  console.log(chalk.blue.bold("================================================"));
}

ejecutarPruebas();