require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const storeRoutes = require('./routes/stores');
const adminRoutes = require('./routes/admin');
const ratingRoutes = require('./routes/ratings');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 4000;

async function start(){
  try{
    await sequelize.sync({ alter: true });
    app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
  }catch(err){
    console.error(err);
  }
}

start();
