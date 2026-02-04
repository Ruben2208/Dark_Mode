import express from 'express';
import dotenv from 'dotenv';

const app = express();
app.use(express.json());
dotenv.config();


const PORT = process.env.PORT;
const DARK_MODE = process.env.DARK_MODE;
const THEME_COLOR = process.env.THEME_COLOR;


console.log(`Modo oscuro: ${DARK_MODE}`);
console.log(`Tema: ${THEME_COLOR}`);


app.get('/dark', (req, res) => {
  res.status(200).json({ darkMode: DARK_MODE === 'true' });
  messege("modo oscuro activado");
});

app.get('/theme', (req, res) => {
  res.status(200).json({ themeColor: THEME_COLOR });
});


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

