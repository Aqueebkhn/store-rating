const express = require('express');
const router = express.Router();
const { User, Store, Rating } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt');

// admin only
router.use(authenticate);
router.use(authorize('admin'));

router.get('/dashboard', async (req,res)=>{
  const totalUsers = await User.count();
  const totalStores = await Store.count();
  const totalRatings = await Rating.count();
  res.json({ totalUsers, totalStores, totalRatings });
});

router.post('/users',
  body('name').isLength({ min:20, max:60 }),
  body('email').isEmail(),
  body('password').isLength({ min:8, max:16 }).matches(/(?=.*[A-Z])(?=.*[^A-Za-z0-9])/),
  body('address').isLength({ max:400 }).optional({ nullable: true }),
  body('role').isIn(['admin','user','owner']),
  async (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, email, password, address, role } = req.body;
    const exists = await User.findOne({ where: { email } });
    if(exists) return res.status(400).json({ message: 'Email already used' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, address, passwordHash, role });
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  }
);

router.post('/stores',
  body('name').isLength({ min: 1 }),
  body('email').isEmail().optional({ nullable: true }),
  body('address').isLength({ max:400 }).optional({ nullable: true }),
  async (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, email, address } = req.body;
    const store = await Store.create({ name, email, address });
    res.json({ store });
  }
);

router.get('/users', async (req,res)=>{
  const q = req.query.q || '';
  const where = q ? { name: { [require('sequelize').Op.iLike]: `%${q}%` } } : {};
  const users = await User.findAll({ where, attributes: ['id','name','email','address','role'] });
  res.json(users);
});

router.get('/stores', async (req,res)=>{
  const stores = await Store.findAll();
  // include rating
  const result = await Promise.all(stores.map(async s =>{
    const avg = await Rating.findAll({ where: { storeId: s.id }, attributes: [[require('sequelize').fn('avg', require('sequelize').col('score')), 'avg']] });
    return { id: s.id, name: s.name, email: s.email, address: s.address, rating: parseFloat(avg[0].dataValues.avg)||0 };
  }));
  res.json(result);
});

module.exports = router;
