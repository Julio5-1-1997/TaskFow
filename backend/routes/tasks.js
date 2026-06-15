const express = require('express');
const db = require('../db');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', auth, (req, res) => {
    db.query(
        'SELECT * FROM tasks WHERE user_id = ?',
        [req.user.id],
        (err, results) => {
            if (err) return res.status(500).json({ error: 'Error obteniendo tareas' });
            res.json(results);
        }
    );
});

router.post('/', auth, (req, res) => {
    const { title } = req.body;

    db.query(
        'INSERT INTO tasks (title, user_id) VALUES (?, ?)',
        [title, req.user.id],
        (err) => {
            if (err) return res.status(500).json({ error: 'Error creando tarea' });
            res.json({ message: 'Tarea creada' });
        }
    );
});

// Marcar completada / descompletada
router.put('/:id', auth, (req, res) => {
    const taskId = req.params.id;

    db.query(
        'UPDATE tasks SET completed = NOT completed WHERE id = ? AND user_id = ?',
        [taskId, req.user.id],
        (err) => {
            if (err) return res.status(500).json({ error: 'Error actualizando tarea' });
            res.json({ message: 'Tarea actualizada' });
        }
    );
});

// Eliminar tarea
router.delete('/:id', auth, (req, res) => {
    const taskId = req.params.id;

    db.query(
        'DELETE FROM tasks WHERE id = ? AND user_id = ?',
        [taskId, req.user.id],
        (err) => {
            if (err) return res.status(500).json({ error: 'Error eliminando tarea' });
            res.json({ message: 'Tarea eliminada' });
        }
    );
});

module.exports = router;