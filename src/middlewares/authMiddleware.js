const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Obtener el token del encabezado (Bearer <token>)
      token = req.headers.authorization.split(' ')[1];

      // Verificar el token usando la clave secreta del archivo .env
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Buscar al usuario y añadirlo al objeto 'req' (sin la contraseña)
      req.user = await User.findById(decoded.id).select('-password');
      
      next();
    } catch (error) {
      return res.status(401).json({ success: false, message: 'No autorizado, token inválido' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'No autorizado, token requerido' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Acceso denegado, se requieren permisos de administrador' });
  }
};

module.exports = { protect, admin };