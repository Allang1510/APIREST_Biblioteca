const db = require("../models");
const Estudiante = db.Estudiante;
const Prestamo = db.Prestamo;
const Libro = db.Libro;

exports.create = async (req, res) => {
  try {
    const estudiante = await Estudiante.create(req.body);
    res.status(201).json(estudiante);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.findAll = async (_, res) => {
  try {
    const estudiantes = await Estudiante.findAll();
    res.json(estudiantes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.findOne = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    estudiante ? res.json(estudiante) : res.status(404).json({ mensaje: "Estudiante no encontrado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).json({ mensaje: "Estudiante no encontrado" });

    await estudiante.update(req.body);
    res.json(estudiante);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).json({ mensaje: "Estudiante no encontrado" });

    await estudiante.destroy();
    res.json({ mensaje: "Estudiante eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPrestamos = async (req, res) => {
  try {
    const prestamos = await Prestamo.findAll({
      where: { estudianteId: req.params.id },
      include: [{ model: Libro }]
    });
    res.json(prestamos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
