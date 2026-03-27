This is a Node.js/Express REST API for an learning platform name GREED, using Sequelize ORM with a SQL database.

It implements role based access control (Student, Instructor, Admin) using JWT authentication, and handles complex data operations like tracking a student's progress and completing courses using database transactions to ensure data integrity.

Features:
Instructors create courses 
Students enroll and complete them 
Progress is tracked module-by-module 
Admin can view all data through APIs

And to handle large scale data i use pagination.

To run this project:
1. Install dependencies: `npm install dotenv express sequelize mysql2 jsonwebtoken `
2. Run the server: `nodemon app.js` or `node app.js`

.env file credentials are:
DB_HOST=
DB_NAME=
DB_USERNAME=
DB_PASSWORD=

PORT=3000
JWT_SECRET=