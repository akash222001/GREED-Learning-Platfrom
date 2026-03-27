const Course = require('../modules/Course');
const CourseModule = require('../modules/CourseModule');

exports.createCourse = async (req, res) => {
  try {
    const { title, description } = req.body;
    const instructorId = req.user.id;

    const course = await Course.create({
      title,
      description,
      instructor_id: instructorId,
      is_published: true
    });

    res.status(201).json({ message: 'Course created successfully', course });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create course' });
  }
};

exports.addModule = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { title, content_url, sequence_num } = req.body;
    const instructorId = req.user.id;

    const course = await Course.findOne({ where: { id: courseId, instructor_id: instructorId } });
    if (!course) {
      return res.status(403).json({ error: 'Unauthorized: Course does not belong to you or does not exist.' });
    }

    const newModule = await CourseModule.create({
      course_id: courseId,
      title,
      content_url,
      sequence_num
    });

    res.status(201).json({ message: 'Module successfully added to course', module: newModule });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add module' });
  }
};
