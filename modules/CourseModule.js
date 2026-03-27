const Sequelize = require('sequelize');
const sequelize = require('../util/database');

const CourseModule = sequelize.define('modules', {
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
    content_url: Sequelize.STRING,
    sequence_num: Sequelize.INTEGER
}, {
    timestamps: true
});

module.exports = CourseModule;
