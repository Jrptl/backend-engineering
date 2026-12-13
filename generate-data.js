const users = [
  { name: "John Doe", email: "john@example.com" },
  { name: "Alice Smith", email: "alice@example.com" },
  { name: "Robert Brown", email: "robert@example.com" },
  { name: "Emma Wilson", email: "emma@example.com" },
  { name: "David Miller", email: "david@example.com" },
];

const posts = [
  {
    title: "Getting Started with Node.js",
    description: "An introduction to Node.js and its runtime environment.",
    user_id: 1,
  },
  {
    title: "Understanding JavaScript Closures",
    description: "Learn how closures work and why they are useful.",
    user_id: 1,
  },
  {
    title: "SQLite Database Fundamentals",
    description: "Exploring tables, queries, relationships, and indexes.",
    user_id: 1,
  },
  {
    title: "Building REST APIs with Express",
    description: "A practical guide to creating RESTful APIs.",
    user_id: 3,
  },
  {
    title: "Introduction to TypeScript",
    description: "Understanding static typing, interfaces, and generics.",
    user_id: 3,
  },
  {
    title: "Mastering Git and GitHub",
    description:
      "Learn version control, branching, merging, and pull requests.",
    user_id: 4,
  },
  {
    title: "Understanding SQL Joins",
    description: "A beginner-friendly guide to SQL joins.",
    user_id: 4,
  },
  {
    title: "Authentication in Node.js",
    description:
      "Implement secure authentication using access and refresh tokens.",
    user_id: 4,
  },
  {
    title: "Introduction to System Design",
    description:
      "Explore scalability, load balancing, caching, and database design.",
    user_id: 5,
  },
  {
    title: "Async Programming in JavaScript",
    description: "Understanding callbacks, promises, and async/await.",
    user_id: 5,
  },
];

export function seedUsers(db) {
  const insertUser = db.prepare(`
    INSERT INTO users (name, email)
    VALUES (?, ?)
  `);

  try {
    db.exec("BEGIN TRANSACTION");

    for (const user of users) {
      insertUser.run(user.name, user.email);
    }

    db.exec("COMMIT");

    console.log("Users seeded successfully!");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function seedPosts(db) {
  const insertPost = db.prepare(`
    INSERT INTO posts (title, description, user_id)
    VALUES (?, ?, ?)
  `);

  try {
    db.exec("BEGIN TRANSACTION");

    for (const post of posts) {
      insertPost.run(post.title, post.description, post.user_id);
    }

    db.exec("COMMIT");

    console.log("Posts seeded successfully!");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}