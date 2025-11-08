🧑‍🎓 Student Attendance Management System

A full-stack web application built using Node.js, Express, MongoDB, and HTML/CSS/JS frontend for managing student attendance easily and efficiently.

🚀 Features

Add new students with name and roll number

Mark daily attendance (Present/Absent)

View attendance records in a clean, modern UI

Connected to MongoDB for data storage

Responsive design and easy to use

🛠️ Tech Stack

Frontend: HTML, CSS, JavaScript (Fetch API)

Backend: Node.js, Express.js

Database: MongoDB

Tools: Nodemon, Git, VS Code

⚙️ Setup Instructions 

1️⃣ Clone the Repository

Open Command Prompt or Git Bash and run:

git clone https://github.com/chaudhary-vasu1/AttendanceSystem.git


Then go inside the folder:

cd AttendanceSystem

2️⃣ Install Dependencies

Run this command to install all required Node.js packages:

npm install

3️⃣ Set Up MongoDB

Make sure MongoDB is installed on your PC.
If installed, you should see this folder:

C:\Program Files\MongoDB\Server\7.0\bin


If not added to your system PATH, start MongoDB manually using Command Prompt:

cd "C:\Program Files\MongoDB\Server\7.0\bin"
mongod


Keep this terminal running.

4️⃣ Start the Server

In another terminal window, go to your project folder again:

cd "C:\Users\<your_username>\Desktop\AttendanceSystem"
node server.js


Or, if you’re using nodemon:

npx nodemon server.js


If everything is correct, you should see:

Server running on http://localhost:3000
Connected to MongoDB

5️⃣ Open in Browser

Now open this link in your browser:

http://localhost:3000


You’ll see the Attendance Management System interface with:

“Add Student” form

“Mark Attendance” section

Attendance list view

6️⃣ Common Issues & Fixes
Problem	Solution
Add student failed: Method not allowed	Check if the backend server is running properly on port 3000
Failed to fetch	CORS issue — make sure frontend and backend URLs match
mongod: command not found	Add MongoDB bin folder to system PATH
Nothing shows up on page	Open browser console (F12 → Console) and check errors
7️⃣ Stop the Server

To stop:

Press Ctrl + C in the terminal where the server is running

Close the MongoDB terminal if not needed

🧩 Folder Structure
AttendanceSystem/
│
├── server.js
├── package.json
├── routes/
│   └── studentRoutes.js
├── models/
│   └── Student.js
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
└── README.md

👨‍💻 Developer

Developed by: Vasu Chaudhary

GitHub: @chaudhary-vasu1
