const db = require("../models");
const Libro = db.Libro;

exports.create = async (req, res) => {
  try {
    const libro = await Libro.create(req.body);
    res.status(201).json(libro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.findAll = async (_, res) => {
  try {
    const libros = await Libro.findAll();
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.findOne = async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    libro ? res.json(libro) : res.status(404).json({ mensaje: "Libro no encontrado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    if (!libro) return res.status(404).json({ mensaje: "Libro no encontrado" });

    await libro.update(req.body);
    res.json(libro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    if (!libro) return res.status(404).json({ mensaje: "Libro no encontrado" });

    await libro.destroy();
    res.json({ mensaje: "Libro eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
