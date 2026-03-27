const Sequelize = require('sequelize');
const sequelize = require('../util/database');

const Enrollment = sequelize.define('enrollments', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    status: {
        type: Sequelize.ENUM('IN_PROGRESS', 'COMPLETED'),
        defaultValue: 'IN_PROGRESS'
    },
    enrolled_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
    },
    completed_at: {
        type: Sequelize.DATE,
        allowNull: true
    }
}, {
    timestamps: true
});

module.exports = Enrollment;
