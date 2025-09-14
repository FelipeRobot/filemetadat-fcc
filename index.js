require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();

// Basic Configuration
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

// Configuración de multer para manejar uploads
// multer.memoryStorage() guarda el archivo en memoria temporalmente
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // Límite de 5MB
  }
});

// Página principal
app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// API endpoint para analizar archivos
app.post('/api/fileanalyse', upload.single('upfile'), function(req, res) {
  // Verificar que se subió un archivo
  if (!req.file) {
    return res.json({ error: 'No file uploaded' });
  }
  
  // Extraer metadatos del archivo
  const fileMetadata = {
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size
  };
  
  // Devolver los metadatos
  res.json(fileMetadata);
});

// Manejo de errores de multer
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.json({ error: 'File too large' });
    }
  }
  res.json({ error: 'Something went wrong' });
});

// Iniciar servidor
const listener = app.listen(port, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});