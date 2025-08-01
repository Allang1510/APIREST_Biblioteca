module.exports = (app) => {
  const router = require("express").Router();
  const libro = require("../controllers/libro.controller");

  router.post("/", libro.create);
  router.get("/", libro.findAll);
  router.get("/:id", libro.findOne);
  router.put("/:id", libro.update);
  router.delete("/:id", libro.delete);

  app.use("/libros", router);
};
