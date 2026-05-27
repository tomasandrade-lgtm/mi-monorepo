import * as fs from "fs";
import * as path from "path";

function listarArchivos(ruta: string, formato: "json" | "csv" = "json"): void {
  // Verificar que la ruta existe
  if (!fs.existsSync(ruta)) {
    console.error(`Error: La ruta "${ruta}" no existe`);
    process.exit(1);
  }

  // Leer archivos
  const archivos = fs.readdirSync(ruta);

  // Agrupar por tipo/extensión
  const agrupados: Record<string, string[]> = {};

  for (const archivo of archivos) {
    const ext = path.extname(archivo) || "sin_extension";
    if (!agrupados[ext]) agrupados[ext] = [];
    agrupados[ext].push(archivo);
  }

  // Mostrar resultado
  if (formato === "json") {
    console.log(JSON.stringify(agrupados, null, 2));
  } else {
    console.log("extension,archivo");
    for (const [ext, lista] of Object.entries(agrupados)) {
      for (const archivo of lista) {
        console.log(`${ext},${archivo}`);
      }
    }
  }
}

// Leer argumentos de la terminal
const ruta = process.argv[2];
const formato = (process.argv[3] as "json" | "csv") || "json";

if (!ruta) {
  console.error("Uso: ts-node index.ts <ruta> [json|csv]");
  process.exit(1);
}

listarArchivos(ruta, formato);
