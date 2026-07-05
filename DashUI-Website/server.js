// const express = require('express');
// const cors = require('cors');

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// app.post('/api/register', (req, res) => {
//   const { firstname, lastname, email, password, confirmPassword } = req.body;

//   console.log('Received registration data:');
//   console.log({ firstname, lastname, email, password, confirmPassword });

//   res.json({ success: true, message: `Registered ${email}` });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });



// import express from 'express';
// import cors from 'cors';

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// app.post('/api/register', (req, res) => {
//   const { firstname, lastname, email, password, confirmPassword } = req.body;

//   console.log('Received registration data:');
//   console.log({ firstname, lastname, email, password, confirmPassword });

//   res.json({ success: true, message: `Registered ${email}` });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });



// const handleSubmit = async (event) => {
//   event.preventDefault(); // stop normal form navigation

//   const formData = new FormData(event.target); // grabs all inputs by their "name"

//   const firstname = formData.get("userfirstname");
//   const lastname = formData.get("userlastname");
//   const email = formData.get("useremailaddress");
//   const password = formData.get("passworddetailsfirst");
//   const confirmPassword = formData.get("userConfirmPassword");

//   // Basic but stricter email check (requires a proper domain ending, e.g. .com, .net, .co.uk)
// //   const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
// //   if (!emailRegex.test(email)) {
// //     alert("Please enter a valid email address");
// //     return;
// //   }

//   // Check passwords match before doing anything else
//   if (password !== confirmPassword) {
//     alert("Your password doesn't match");
//     return; // stop here, don't submit to backend
//   }

//   alert("Your password matches");

//   // Send to backend
//   try {
//     const response = await fetch('http://localhost:5000/api/register', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ firstname, lastname, email, password, confirmPassword })
//     });

//     const data = await response.json();
//     console.log('Server response:', data);

//   } catch (error) {
//     console.error('Error talking to backend:', error);
//   }
// };

// import express from 'express';
// import cors from 'cors';
// import pg from 'pg';

// const { Pool } = pg;

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// // Database connection — update these to match your local Postgres setup
// const pool = new Pool({
//   user: 'postgres',
//   host: 'localhost',
//   database: 'DashUI',
//   password: 'KemfonAbasi@001', // the password you set for the postgres user
//   port: 5432,
// });

// app.post('/api/register', async (req, res) => {
//   const { firstname, lastname, email, password, confirmPassword } = req.body;

//   try {
//     // Check if email already exists
//     const existingUser = await pool.query(
//       'SELECT id FROM usersdetails WHERE email = $1',
//       [email]
//     );

//     if (existingUser.rows.length > 0) {
//       // Email already taken
//       return res.json({ success: false, message: 'Email is already in use' });
//     }

//     // Email is free — insert the new user
//     await pool.query(
//       'INSERT INTO usersdetails (first_name, last_name, email, password) VALUES ($1, $2, $3, $4)',
//       [firstname, lastname, email, password]
//     );

//     res.json({ success: true, message: 'Email is successfully verified' });

//   } catch (error) {
//     console.error('Database error:', error);
//     res.status(500).json({ success: false, message: 'Something went wrong' });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });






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

// Database connection — update these to match your local Postgres setup
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'DashUI',
  password: 'KemfonAbasi@001',
  port: 5432,
});

app.post('/api/register', async (req, res) => {
  const { firstname, lastname, email, password, confirmPassword } = req.body;

  try {
    // Check if email already exists
    const existingUser = await pool.query(
      'SELECT id FROM usersdetails WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      // Email already taken
      return res.json({ success: false, message: 'Email is already in use' });
    }

    // Hash the password before storing it
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Email is free — insert the new user with the hashed password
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

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});