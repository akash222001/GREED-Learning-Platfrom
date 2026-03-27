const sequelize = require('../util/database');
const Enrollment = require('../modules/Enrollment');
const ModuleProgress = require('../modules/ModuleProgress');
const CourseModule = require('../modules/CourseModule');

exports.enrollInCourse = async (req, res) => {
  const { courseId } = req.params;
  const studentId = req.user.id;

  try {
    const [enrollment, created] = await Enrollment.findOrCreate({
      where: { student_id: studentId, course_id: courseId },
      defaults: { status: 'IN_PROGRESS', enrolled_at: new Date() }
    });

    if (!created) {
      return res.status(400).json({ error: 'Already enrolled in this course' });
    }

    res.status(201).json({ message: 'Enrolled successfully', enrollmentId: enrollment.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.completeModule = async (req, res) => {
  const { courseId, moduleId } = req.params;
  const studentId = req.user.id;
  const t = await sequelize.transaction();

  try {
    const enrollment = await Enrollment.findOne({
      where: { student_id: studentId, course_id: courseId, status: 'IN_PROGRESS' },
      transaction: t
    });

    if (!enrollment) {
      throw new Error('Active enrollment not found');
    }

    await ModuleProgress.upsert({
      enrollment_id: enrollment.id,
      module_id: moduleId,
      status: 'COMPLETED',
      completed_at: new Date()
    }, { transaction: t });

    const totalModules = await CourseModule.count({
      where: { course_id: courseId },
      transaction: t
    });

    const completedModules = await ModuleProgress.count({
      where: { enrollment_id: enrollment.id, status: 'COMPLETED' },
      transaction: t
    });

    if (totalModules > 0 && totalModules === completedModules) {
      enrollment.status = 'COMPLETED';
      enrollment.completed_at = new Date();
      await enrollment.save({ transaction: t });
      
      await t.commit();
      return res.json({ message: 'Module completed. Course successfully finished!' });
    }

    await t.commit();
    res.json({ message: 'Module marked as successfully complete.' });
  } catch (error) {
    await t.rollback();
    if (error.message === 'Active enrollment not found') {
      return res.status(404).json({ error: error.message });
    }
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};
