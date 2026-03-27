const express = require('express');
const sequelize = require('./util/database');
require('dotenv').config();

const User = require('./modules/User');
const Course = require('./modules/Course');
const CourseModule = require('./modules/CourseModule');
const Enrollment = require('./modules/Enrollment');
const ModuleProgress = require('./modules/ModuleProgress');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const adminRoutes = require('./routes/adminRoutes');
const instructorRoutes = require('./routes/instructorRoutes');

const app = express();
app.use(express.json());

// Database Associations
User.hasMany(Course, { foreignKey: 'instructor_id' });
Course.belongsTo(User, { foreignKey: 'instructor_id' });

Course.hasMany(CourseModule, { foreignKey: 'course_id' });
CourseModule.belongsTo(Course, { foreignKey: 'course_id' });

User.hasMany(Enrollment, { foreignKey: 'student_id' });
Enrollment.belongsTo(User, { foreignKey: 'student_id' });

Course.hasMany(Enrollment, { foreignKey: 'course_id' });
Enrollment.belongsTo(Course, { foreignKey: 'course_id' });

Enrollment.hasMany(ModuleProgress, { foreignKey: 'enrollment_id' });
ModuleProgress.belongsTo(Enrollment, { foreignKey: 'enrollment_id' });

CourseModule.hasMany(ModuleProgress, { foreignKey: 'module_id' });
ModuleProgress.belongsTo(CourseModule, { foreignKey: 'module_id' });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', studentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/instructor', instructorRoutes);

app.get('/', (req, res) => {
  res.send('GRED API running heavily on Sequelize!');
});

// Setup DB and start server
sequelize.sync()
  .then(() => {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  })
  .catch(err => console.log('Sequelize Sync Error: ', err));
