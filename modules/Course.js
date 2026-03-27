const Sequelize = require('sequelize');
const sequelize = require('../util/database');

const Course = sequelize.define('courses', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    title: {
        type: Sequelize.STRING,
        allowNull: false
    },
    description: Sequelize.TEXT,
    is_published: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
    }
}, {
    timestamps: true
});

module.exports = Course;
