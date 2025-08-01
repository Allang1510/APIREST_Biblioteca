const { Sequelize } = require('sequelize');
const dbConfig = require('../config/db.config');

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.DIALECT,  // Asegúrate de que en db.config.js esté en mayúscula si aquí lo usas así
  port: dbConfig.PORT,
  dialectOptions: dbConfig.dialectOptions,
  logging: false
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Libro = require('./libro.model')(sequelize, Sequelize);
db.Estudiante = require('./estudiante.model')(sequelize, Sequelize);
db.Prestamo = require('./prestamo.model')(sequelize, Sequelize);

db.Libro.hasMany(db.Prestamo);
db.Estudiante.hasMany(db.Prestamo);
db.Prestamo.belongsTo(db.Libro);
db.Prestamo.belongsTo(db.Estudiante);

module.exports = db;

