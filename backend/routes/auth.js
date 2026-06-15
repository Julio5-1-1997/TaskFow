const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    'INSERT INTO users (username, password) VALUES (?, ?)',
    [username, hashedPassword],
    (err) => {
      if (err) return res.status(400).json({ error: 'Usuario ya existe' });
      res.json({ message: 'Usuario creado' });
    }
  );
});

router.post('/login', (req,res) =>{
    const{username, password} = req.body;

    db.query(
        'SELECT * FROM users WHERE username = ?',
        [username],
        async (err, results) => {
            if (results.length === 0)
                return res.status(400).json({error: 'Usuario no encontrado'});

            const validPassword = await bcrypt.compare(
                password,
                results[0].password
            );

            if (!validPassword)
                return res.status(400).json({error: 'Contraseña incorrecta'});

            const token =jwt.sign(
                {id: results[0].id},
                'process.env.JWT_SECRET',
                {expiresIn: '1h'}
            );

            res.json({token});
        }
    );
});

module.exports = router;