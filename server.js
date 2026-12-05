const express = require('express');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const path = require('path');
const app = express();

app.use(helmet({ contentSecurityPolicy: false })); // La demo carga Bootstrap desde CDN.
app.use(express.json({ limit: '10kb' }));
app.use('/api', rateLimit({ windowMs: 60_000, limit: 30 }));

const tramites = {
  'TR-100': { nombre: 'Consulta de orientación' },
  'TR-200': { nombre: 'Información de requisitos' }
};

app.get('/api/tramites/:codigo', (req, res) => {
  const codigo = req.params.codigo.toUpperCase();
  if (!/^[A-Z0-9-]{4,20}$/.test(codigo))
    return res.status(400).json({ error: 'Código inválido' });
  const tramite = tramites[codigo];
  return tramite ? res.json(tramite)
    : res.status(404).json({ error: 'No encontrado' });
});

app.post('/api/seguimiento', (req, res) => {
  const token = req.get('Authorization');
  if (!process.env.DEMO_TOKEN || token !== `Bearer ${process.env.DEMO_TOKEN}`)
    return res.status(401).json({ error: 'No autorizado' });
  const codigo = req.body?.codigo;
  if (typeof codigo !== 'string' || !/^[A-Z0-9-]{4,20}$/i.test(codigo))
    return res.status(400).json({ error: 'Código inválido' });
  return res.status(201).json({ mensaje: 'Solicitud recibida' });
});

app.use(express.static(path.join(__dirname, 'public')));
app.listen(3000, () => console.log('Servidor: http://localhost:3000'));
