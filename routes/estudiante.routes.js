module.exports = (app) => {
  const router = require("express").Router();
  const estudiante = require("../controllers/estudiante.controller");

  router.post("/", estudiante.create);
  router.get("/", estudiante.findAll);
  router.get("/:id", estudiante.findOne);
  router.put("/:id", estudiante.update);
  router.delete("/:id", estudiante.delete);
  router.get("/:id/prestamos", estudiante.getPrestamos);

  app.use("/estudiantes", router);
};
