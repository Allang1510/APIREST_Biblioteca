const db = require("../models");
const Prestamo = db.Prestamo;
const Libro = db.Libro;

exports.create = async (req, res) => {
  const { libroId, estudianteId } = req.body;
  try {
    const libro = await Libro.findByPk(libroId);
    if (!libro || !libro.disponible) {
      return res.status(400).json({ mensaje: "Libro no disponible" });
    }

    const prestamo = await Prestamo.create({ libroId, estudianteId });
    await libro.update({ disponible: false });

    res.status(201).json(prestamo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.devolverLibro = async (req, res) => {
  try {
    const prestamo = await Prestamo.findByPk(req.params.id);
    if (!prestamo) return res.status(404).json({ mensaje: "Préstamo no encontrado" });

    await prestamo.update({ fechaDevolucion: new Date() });

    const libro = await Libro.findByPk(prestamo.libroId);
    await libro.update({ disponible: true });

    res.json({ mensaje: "Libro devuelto correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
