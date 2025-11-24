import { Router } from "express";
import * as sistemasController from './../controllers/sistemasController.js'

const router = Router();

router.get("/", sistemasController.listaTodos);
router.get("/:id", sistemasController.listarUm);
router.post("/", sistemasController.criar);
router.delete("/:id", sistemasController.deletar);
router.put("/:id", sistemasController.atualizar);

export default router;