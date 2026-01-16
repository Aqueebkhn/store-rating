const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(60), allowNull: false },
    email: { type: DataTypes.STRING(255), allowNull: false, unique: true },
    address: { type: DataTypes.STRING(400) },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('admin','user','owner'), defaultValue: 'user' }
  },{
    tableName: 'users',
    timestamps: true
  });

  User.prototype.verifyPassword = function(password){
    return bcrypt.compare(password, this.passwordHash);
  }

  return User;
}
