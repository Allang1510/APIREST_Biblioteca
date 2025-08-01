module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Libro', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    titulo: DataTypes.STRING,
    autor: DataTypes.STRING,
    anioPublicacion: DataTypes.INTEGER,
    genero: DataTypes.STRING,
    disponible: { type: DataTypes.BOOLEAN, defaultValue: true }
  });
};
