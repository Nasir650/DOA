const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL || 'postgresql://doauser:DOASecurePass123!@localhost:5432/doa_voting_prod');

module.exports = sequelize;
