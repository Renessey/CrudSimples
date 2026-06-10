const pgPool = require('../config/db_postgres');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const loginUser = async (email, password) => {
  const queryResult = await pgPool.query(
    'SELECT id, email, password, role FROM users WHERE email = $1',
    [email]
  );

  if (!queryResult.rows || queryResult.rows.length === 0) {
    const err = new Error('Credenciais inválidas.');
    err.status = 401;
    throw err;
  }

  const user = queryResult.rows[0];
  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    const err = new Error('Credenciais inválidas.');
    err.status = 401;
    throw err;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, roles: [user.role] },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return { token, user: { id: user.id, email: user.email, role: user.role } };
};

const registerUser = async (email, password, role = 'user') => {
  const existing = await pgPool.query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.rows && existing.rows.length > 0) {
    const err = new Error('Usuário já existe.');
    err.status = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pgPool.query(
    'INSERT INTO users (email, password, role) VALUES ($1, $2, $3) RETURNING id, email, role',
    [email, hashedPassword, role]
  );
  return result.rows[0];
};

const getAllUsers = async () => {
  const result = await pgPool.query('SELECT id, email, role FROM users ORDER BY id');
  return result.rows;
};

const getUserById = async (id) => {
  const result = await pgPool.query('SELECT id, email, role FROM users WHERE id = $1', [id]);
  return result.rows[0];
};

const updateUser = async (id, data) => {
  const fields = [];
  const values = [];

  if (data.email) {
    values.push(data.email);
    fields.push(`email = $${values.length}`);
  }

  if (data.role) {
    values.push(data.role);
    fields.push(`role = $${values.length}`);
  }

  if (data.password) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    values.push(hashedPassword);
    fields.push(`password = $${values.length}`);
  }

  if (fields.length === 0) {
    return getUserById(id);
  }

  values.push(id);
  const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING id, email, role`;
  const result = await pgPool.query(query, values);
  return result.rows[0];
};

const deleteUser = async (id) => {
  await pgPool.query('DELETE FROM users WHERE id = $1', [id]);
};

module.exports = {
  loginUser,
  registerUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
