const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { Rating } = require('../models');
const { authenticate } = require('../middleware/auth');

router.post('/', authenticate,
  body('storeId').isInt(),
  body('score').isInt({ min:1, max:5 }),
  async (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { storeId, score } = req.body;
    const [rating, created] = await Rating.findOrCreate({ where: { userId: req.user.id, storeId }, defaults: { score, userId: req.user.id, storeId } });
    if(!created){
      rating.score = score;
      await rating.save();
    }
    res.json({ rating });
  }
);

module.exports = router;
