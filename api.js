const express = require('express');
const fs = require('fs');
const pc = require('picocolors');

const app = express();
const puerto = 4567;


const juego = require ('./BBDD/juegos.json'); 
const compras = require ('./BBDD/compras.json'); 

app.use (express.json());

app.use((req, res, next) => {
  res.on('finish', () => {
    const e = res.statusCode;
    console.log(req.method, req.url, e < 400 ? pc.green(e) : pc.red(e));
  });
  next();
});

function guardar() {
fs.writeFileSync('./BBDD/juegos.json', JSON.stringify (juegos , null , 2 ))
fs.writeFileSync('./BBDD/compras.json', JSON.stringify (compras , null , 2 ))
}

function borrar(posicion, res) {
  if (posicion === -1) {
    return res.status(404).json({ error: 'No existe' });
  }
  const id = juegos[posicion].id;
  const activa = compras.find(c => c.juegoId === id && c.estado === 'Activa');
  if (activa) {
    return res.status(409).json({ error: 'Tiene una compra activa' });
  }
  juegos.splice(posicion, 1);
  guardar();
  res.json({ mensaje: 'Juego eliminado' });
}

app.get('/api/juegos', (req, res) => {
  res.json(juegos);
});


