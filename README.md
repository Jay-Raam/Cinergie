# 🎬 Cinergie - GraphQL Movie API

A clean and modular **GraphQL + Node.js + MongoDB** API built using the **MVC pattern**.  
This project provides movie data queries with a live server status page.

---
```bash
## 📁 Project Structure

Cinergie/
├── src/
│ ├── config/db.js
│ ├── controllers/
│ │ └── movieController.js
│ ├── graphql/
│ │ ├── schema.js
│ │ └── resolvers.js
│ ├── models/
│ │ └── movieModel.js
│ └── server.js
├── public/
│ ├── index.html
│ └── style.css
└── package.json

```

---

## 🧩 Technologies

- **Node.js**
- **Express.js**
- **GraphQL Yoga**
- **MongoDB / Mongoose**
- **Nodemon**
- **HTML / CSS (for status page)**

---

## ⚙️ Setup

```bash
# Clone the repository
git clone https://github.com/Jay-Raam/Cinergie.git

# Navigate into the project
cd Cinergie

# Install dependencies
npm install

# Start the development server
npm run dev
```

🌐 Server Endpoints
GraphQL Playground:

```bash

http://localhost:4000/graphql

Server Status Page:
http://localhost:4000/

📘 Example GraphQL Queries

Get All Movies
query {
  movies {
    title
    directors
    year
  }
}

Get Movie by ID

query {
  movie(id: "6534d9e6b2c1234e9abfcd12") {
    title
    plot
    imdb {
      rating
    }
  }
}

Search Movies

query {
  searchMovies(keyword: "Action", minRating: 8) {
    title
    year
  }
}

```

🧠 Tasks Implemented

Fetch all movies

Fetch movie by ID

Search movies by filters (title, rating, year)

🪪 License
This project is licensed under the MIT License.

Author: Jay Raam


