module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Estudiante', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: DataTypes.STRING,
    carnet: DataTypes.STRING,
    correo: DataTypes.STRING
  });
};
