import express from "express";
import {
  paginaInicio,
  paginaNosotros,
  paginaTestimonios,
  paginaViajes,
  paginaDetalleViaje,
} from "../controllers/paginasController.js";

import { guardarTestimonio } from "../controllers/testimonialController.js";

const router = express.Router();

router.get("/", paginaInicio);

router.get("/nosotros", paginaNosotros);
router.get("/testimoniales", paginaTestimonios);
router.post("/testimoniales", guardarTestimonio);
router.get("/viajes", paginaViajes);
router.get("/:slug", paginaDetalleViaje);


export default router;
