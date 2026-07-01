const express = require('express');
const router = express.Router();
const {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  addNote,
  deleteNote,
} = require('../controllers/leadController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/').get(getLeads).post(createLead);
router.route('/:id').get(getLeadById).put(updateLead).delete(deleteLead);
router.post('/:id/note', addNote);
router.delete('/:id/note/:noteId', deleteNote);

module.exports = router;
