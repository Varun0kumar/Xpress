Xpress — A Twitter-like Social Platform

-A full-stack MERN (MongoDB, Express, React, Node.js) social media web app where users can sign up, sign in, post tweets, view others’ tweets, and manage their profile with bio updates.

Tech Stack

Frontend	React.js (with Lucide icons, CSS)
Backend	    Node.js + Express.js
Database	MongoDB
Version Control	Git & GitHub
Tools Used	Postman, MongoDB Compass, VS Code

📁 Project Structure
TWEET/
│
├── tweetAppBackend/         # Backend (Node.js + Express)
│   ├── models/              # MongoDB schemas (User, Tweet)
│   ├── routes/              # API routes
│   ├── server.js            # Main Express server
│   ├── package.json
│   └── .gitignore
│
├── TweetAppFrontend/        # Frontend (React)
│   └── xpress.github.io-main/
│       ├── src/             # React components (Signup, Signin, Profile, etc.)
│       ├── public/
│       ├── package.json
│       └── README.md (deleted)
│
└── README.md               

⚙️ Backend Setup

Open terminal and navigate to backend folder:

cd tweetAppBackend
npm install


Start MongoDB (make sure MongoDB service is running locally):

mongod --dbpath "C:\Users\<your-username>\Tweet\data"


Run the backend server:

npm start


Your backend will start at : http://localhost:3000

💻 Frontend Setup

Open another terminal:

cd TweetAppFrontend/xpress.github.io-main
npm install
npm start


Your frontend will run at : http://localhost:3001

🧩 Core Features

User Authentication : Sign up, Sign in, and stay logged in via local storage

Tweet System : 

        -Post new tweets
        -View all tweets
        -View your own posts

Profile Page :

        -Display user details (username, email)
        -Add or update bio
        -View “Your Posts”

Clean UI & UX :

        -Minimal design inspired by Twitter
        -Responsive layout with smooth navigation

🗂️ Database Collections
users
{
  "username": "varun",
  "email": "varun@example.com",
  "password": "hashed_password",
  "bio": "Loves coding and nature",
  "joinedAt": "2025-08-06T12:04:30.967Z"
}

tweets
{
  "userId": "ObjectId('...')",
  "tweet": "This is my first post!",
  "tweetedAt": "2025-08-06T12:31:43.310Z"
}

Learning Outcomes

-Implemented full authentication with MongoDB & Express
-Integrated backend APIs with React frontend
-Learned CORS, RESTful routes, and local storage session handling
-Improved understanding of UI/UX and async data handling

Author

Varun Kumar

Passionate about Cybersecurity & Web development

"Code. Build. Learn. Repeat."

License

-This project is open-source and free to use for educational purposes.