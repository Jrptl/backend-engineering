import { DatabaseSync } from "node:sqlite";
import { seedUsers, seedPosts } from "./generate-data.js";

const db = new DatabaseSync("my-db.sqlite");

let isN1Enabled = false;

let dataConfig = {
  migrate: false,
  seed: false,
};

if (dataConfig.migrate) {
  db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    user_id INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

  db.exec("PRAGMA foreign_keys = ON;");
}

if (dataConfig.seed) {
  // seed users
  seedUsers(db);

  // seed posts
  seedPosts(db);
}

let totalQuies = 0;

// N + 1 Query Issue
if (isN1Enabled) {
  function fetchData() {
    totalQuies += 1;

    let users = db
      .prepare(
        `
        SELECT "id", "name", "email" FROM "users"
    `,
      )
      .all();

    users = users.map((user) => {
      totalQuies += 1;
      const posts = db
        .prepare(
          `
        SELECT title, description
        FROM posts
        WHERE user_id = ?
        `,
        )
        .all(user.id);

      return { ...user, posts };
    });

    console.log(JSON.stringify(users, null, 2));

    console.log("total queries : ", totalQuies);
  }
  fetchData();
}

// Solution of N + 1
if (!isN1Enabled) {
  function fetchData() {
    totalQuies += 1;
    const rows = db
      .prepare(
        `
            SELECT
                users.id AS user_id,
                users.name AS user_name,
                users.email AS user_email,
                posts.id AS post_id,
                posts.title AS post_title,
                posts.description AS post_description
            FROM users
            LEFT JOIN posts
                ON users.id = posts.user_id
        `,
      )
      .all();

      const users = {};
      for(const row of rows){
        if(!users[row.user_id]){
            users[row.user_id] = {
                id: row.user_id,
                name: row.user_name,
                email: row.user_email,
                posts: []
            }
        }

        if(row.post_id){
            users[row.user_id].posts.push({
                "id": row.post_id,
                "title": row.post_title,
                "description": row.post_description
            });
        }
      }

    console.log(JSON.stringify(users, null, 2));
    console.log("total queries : ", totalQuies)
  }

  fetchData();
}
