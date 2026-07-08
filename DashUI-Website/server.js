import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import pg from 'pg';
import bcrypt from 'bcrypt';

const { Pool } = pg;

const app = express();
const PORT = 5000;
const SALT_ROUNDS = 10;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

app.post('/api/register', async (req, res) => {
  const { firstname, lastname, email, password, confirmPassword } = req.body;

  try {
    const existingUser = await pool.query(
      'SELECT id FROM usersdetails WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.json({ success: false, message: 'Email is already in use' });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    await pool.query(
      'INSERT INTO usersdetails (first_name, last_name, email, password) VALUES ($1, $2, $3, $4)',
      [firstname, lastname, email, hashedPassword]
    );

    res.json({ success: true, message: 'Email is successfully verified' });

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ success: false, message: 'Something went wrong' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM usersdetails WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.json({ success: false, message: 'User not found' });
    }

    const user = result.rows[0];
    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.json({ success: false, message: 'Incorrect password' });
    }


    res.json({
      success: true,
      message: `Welcome back, ${user.first_name}`,
      firstname: user.first_name,
      lastname: user.last_name,
      email: user.email,
    });

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ success: false, message: 'Something went wrong' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});