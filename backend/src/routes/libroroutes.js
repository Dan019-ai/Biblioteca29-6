const express = require("express");
const router = express.Router();

const { obtenerLibro, crearLibro, eliminarLibro } = require("../controllers/librocontroller");

router.get("/", obtenerLibros);
router.post("/", crearLibro);
router.delete("/:id", eliminarLibro);

module.exports = router;