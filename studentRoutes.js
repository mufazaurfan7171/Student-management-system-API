const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/studentController');

router.get('/search', ctrl.searchStudents);  // MUST be before /:id
router.post('/', ctrl.createStudent);
router.get('/', ctrl.getAllStudents);
router.get('/:id', ctrl.getStudentById);
router.put('/:id', ctrl.updateStudent);
router.patch('/:id/deactivate', ctrl.deactivateStudent); //MUST be before /:id patch
router.patch('/:id', ctrl.partialUpdate);
router.delete('/:id', ctrl.deleteStudent);

module.exports = router;