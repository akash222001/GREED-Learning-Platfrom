const Sequelize = require('sequelize');
const sequelize = require('../util/database');

const ModuleProgress = sequelize.define('module_progress', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    status: {
        type: Sequelize.ENUM('PENDING', 'COMPLETED'),
        defaultValue: 'PENDING'
    },
    completed_at: {
        type: Sequelize.DATE,
        allowNull: true
    }
}, {
    timestamps: true
});

module.exports = ModuleProgress;
