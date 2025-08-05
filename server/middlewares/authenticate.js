const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    console.log('Token recebido:', req.headers['authorization']);
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'Token não fornecido' });
  }

  const token = authHeader.split(' ')[1]; // "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ message: 'Token inválido' });
  }

  try {
    const decoded = jwt.verify(token, 'seuSegredoAqui'); // mesmo segredo usado no login
    req.user = decoded; // contém id e email
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Token expirado ou inválido' });
  }
};
