const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Acesso negado. Token JWT ausente ou mal formatado.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, email: decoded.email, roles: decoded.roles || [] };
    return next();
  } catch (error) {
    return res.status(403).json({ message: 'Token inválido ou expirado.' });
  }
};

const authorize = (roles = []) => (req, res, next) => {
  const userRoles = Array.isArray(req.user?.roles) ? req.user.roles : [];
  if (roles.length > 0 && !roles.some((role) => userRoles.includes(role))) {
    return res.status(403).json({ message: 'Acesso negado. Você não tem permissão para esta rota.' });
  }
  return next();
};

module.exports = { authMiddleware, authorize };
