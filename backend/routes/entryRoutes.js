
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware')

const { createEntry,
    getMyEntries,
    deleteEntry,
    updateEntry,
    getReport
} = require('../controllers/entryController');


router.post('/', auth, createEntry);
router.get('/', auth, getMyEntries);
router.delete('/:id', deleteEntry);
router.put('/:id', auth, updateEntry);
router.get('/report', auth, getReport);


module.exports = router;
