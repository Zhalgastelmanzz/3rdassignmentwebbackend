# CRUD API with Node.js and MongoDB

## Project Description

This project is a simple **CRUD API** that uses **Node.js**, **Express**, and **MongoDB** to create, read, update, and delete blog posts. The web interface interacts with this API through forms and buttons, allowing the user to create and display posts.

---

## Technologies:

- **Node.js** (backend)
- **Express** (server)
- **MongoDB** (database)
- **Mongoose** (for MongoDB integration)
- **Body-parser** (for parsing JSON data)
- **HTML, CSS, JavaScript** (frontend)

---

## Installation and Setup

1. Clone the repository to your local machine:

   ```bash
   git clone https://github.com/your-username/blog-api.git
Navigate to the project directory:

bash
Копировать код
cd blog-api
Install the dependencies:

bash
Копировать код
npm install
Create a .env file in the root of the project and add the MongoDB Atlas connection string:

env
Копировать код
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.mongodb.net/blogDB?retryWrites=true&w=majority
Replace your-username, your-password, and blogDB with your actual MongoDB credentials.

Start the server:

bash
Копировать код
node server.js
Open your browser and navigate to:

arduino
Копировать код
http://localhost:3000
You should see the interface where you can create new blog posts and view all posts.

API Routes
POST /blogs — Create a new blog post.

Example:

json
Копировать код
{
  "title": "My First Blog",
  "body": "This is the body of my first blog post.",
  "author": "Your Name"
}
GET /blogs — Get all blog posts.

GET /blogs/:id — Get a blog post by ID.

PUT /blogs/:id — Update a blog post by ID.

DELETE /blogs/:id — Delete a blog post by ID.

Project Structure
pgsql
Копировать код
webproject/
 ├─ models/
 │   └─ Blog.js       # Blog model
 ├─ public/
 │   └─ index.html    # Interface for interacting with the API
 ├─ server.js         # Server logic
 ├─ package.json      # Project dependencies
 ├─ package-lock.json # Locked dependency versions
 ├─ .env              # MongoDB configuration
Notes
This project uses MongoDB Atlas for data storage. Make sure you have a MongoDB Atlas account and a cluster set up.

All blog post data is stored in the MongoDB database.

License
This project is licensed under the MIT License.

yaml
