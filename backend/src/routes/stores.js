const express = require('express');
const router = express.Router();
const { Store, Rating } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

// list stores with average rating
router.get('/', authenticate, async (req,res)=>{
  const q = req.query.q || '';
  const where = q ? { name: { [require('sequelize').Op.iLike]: `%${q}%` } } : {};
  const stores = await Store.findAll({ where });
  // compute average and user's rating
  const result = await Promise.all(stores.map(async s =>{
    const avg = await Rating.findAll({ where: { storeId: s.id }, attributes: [[require('sequelize').fn('avg', require('sequelize').col('score')), 'avg']] });
    const userRating = await Rating.findOne({ where: { storeId: s.id, userId: req.user.id } });
    return { id: s.id, name: s.name, address: s.address, email: s.email, average: parseFloat(avg[0].dataValues.avg)||0, userRating: userRating ? userRating.score : null };
  }));
  res.json(result);
});

module.exports = router;
