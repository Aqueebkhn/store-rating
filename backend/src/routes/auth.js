const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Store } = require('../models');

router.post('/signup',
  body('name').isLength({ min: 20, max: 60 }),
  body('email').isEmail(),
  body('address').isLength({ max: 400 }).optional({ nullable: true }),
  body('password').isLength({ min:8, max:16 }).matches(/(?=.*[A-Z])(?=.*[^A-Za-z0-9])/),
  async (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, email, address, password } = req.body;
    try{
      const exists = await User.findOne({ where: { email } });
      if(exists) return res.status(400).json({ message: 'Email already used' });
      const passwordHash = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, address, passwordHash, role: 'user' });
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret');
      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    }catch(err){
      res.status(500).json({ message: 'Server error' });
    }
  }
);

router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  async (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if(!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await user.verifyPassword(password);
    if(!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret');
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  }
);

module.exports = router;
