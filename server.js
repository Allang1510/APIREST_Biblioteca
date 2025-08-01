const express = require('express');
const app = express();
const db = require('./models');
require('dotenv').config();

app.use(express.json());

require('./routes/libro.routes')(app);
require('./routes/estudiante.routes')(app);
require('./routes/prestamo.routes')(app);

db.sequelize.sync().then(() => {
  console.log("Base de datos sincronizada.");
});

app.get("/", (req, res) => res.send("API Biblioteca funcionando"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
