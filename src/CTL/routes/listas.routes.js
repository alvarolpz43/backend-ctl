import { Router } from "express";
import {
  getAllListas,
  getListaById,
  createLista,
  editLista,
  duplicateLista,
  toggleActivoLista,
  deleteLista,
  responderLista,
  getRespuestasByLista,
  getAllRespuestas,
  deleteRespuesta,
  getListasByTipoEquipo,
  getListasByEquipoId,
  seedFormulariosMovilController,
  getSincronizacionEmpresa,
} from "../controllers/listas.controller.js";
import { listaTemplateSchema } from "../schemas/listas.schema.js";
import { validateSchema } from "../../Middleware/ValidatorSchema.js";
import { checkPermission } from "../../Middleware/CheckPermission.js";

const routerListas = Router();

routerListas.get("/", checkPermission("listas", "read"), getAllListas);
routerListas.get("/sync-empresa", checkPermission("listas", "read"), getSincronizacionEmpresa);
routerListas.post("/seed-movil", checkPermission("listas", "write"), seedFormulariosMovilController);
routerListas.get("/respuestas-todas", checkPermission("listas", "read"), getAllRespuestas);
routerListas.delete("/respuestas/:id", checkPermission("listas", "delete"), deleteRespuesta);
routerListas.get("/por-tipo/:tipoEquipo", checkPermission("listas", "read"), getListasByTipoEquipo);
routerListas.get("/por-equipo/:equipoId", checkPermission("listas", "read"), getListasByEquipoId);
routerListas.get("/:id", checkPermission("listas", "read"), getListaById);
routerListas.post("/", checkPermission("listas", "write"), validateSchema(listaTemplateSchema), createLista);
routerListas.put("/:id", checkPermission("listas", "update"), editLista);
routerListas.post("/:id/duplicar", checkPermission("listas", "write"), duplicateLista);
routerListas.patch("/:id/toggle-activo", checkPermission("listas", "update"), toggleActivoLista);
routerListas.delete("/:id", checkPermission("listas", "delete"), deleteLista);

// Endpoints para captura y consulta de respuestas en campo
// Responder una lista solo requiere poder verla; "write" queda para gestionar plantillas
routerListas.post("/:id/responder", checkPermission("listas", "read"), responderLista);
routerListas.post("/:id/respuestas", checkPermission("listas", "read"), responderLista);
routerListas.get("/:id/respuestas", checkPermission("listas", "read"), getRespuestasByLista);

export default routerListas;
