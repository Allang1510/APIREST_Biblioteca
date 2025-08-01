module.exports = (app) => {
  const router = require("express").Router();
  const prestamo = require("../controllers/prestamo.controller");

  router.post("/", prestamo.create);
  router.put("/:id", prestamo.devolverLibro);

  app.use("/prestamos", router);
};
