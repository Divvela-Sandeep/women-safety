const Router = require('express');
const router = Router();
const validateToken = require('../middlewares/validateToken');
const upload = require('../middlewares/upload');
const { addIncident, getAllIncidents, acknowledgeInc } = require('../controllers/incidentCntrl');

// Protected routes
router.route('/')
  .post(validateToken, upload.single('note'), addIncident)
  .get(validateToken, getAllIncidents);

router.route('/:id')
  .patch(validateToken, acknowledgeInc);

module.exports = router;
