const pool = require("./db");
const bcrypt = require("bcrypt");
const { generateToken } = require("./auth");

// 2️⃣ Resolvers
const resolvers = {
  hello: () => "Hello GraphQL 👋",
  // ✅ Kiểm tra email + password trước khi sinh token
  login: async ({ email, password }) => {
    // 1️⃣ Kiểm tra email có tồn tại không
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (result.rowCount === 0) throw new Error("Email not found");

    const user = result.rows[0];

    // 2️⃣ Kiểm tra password có khớp không
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) throw new Error("Incorrect password");

    // 3️⃣ Sinh token
    const token = generateToken(user);

    // 4️⃣ Trả về dữ liệu
    return {
      token,
      user: { id: user.id, name: user.name, email: user.email, age: user.age },
    };
  },

  user: async ({ id }) => {
    try {
      const result = await pool.query("SELECT * FROM users WHERE id = $1", [
        id,
      ]);
      if (result.rows.length === 0) {
        return null;
      }
      return result.rows[0];
    } catch (error) {
      console.error("Error fetching user:", error);
      throw new Error("Failed to fetch user");
    }
  },
  users: async (args) => {
    const page = args.page || 1;
    const pageSize = args.pageSize || 3;
    const offset = (page - 1) * pageSize;
    const result = await pool.query("SELECT * FROM users LIMIT $1 OFFSET $2", [
      pageSize,
      offset,
    ]);
    const resultCount = await pool.query("SELECT count(id) FROM users");
    const totalCount = resultCount.rows[0].count;
    const totalPages = Math.ceil(totalCount / pageSize);
    return {
      totalCount: totalCount,
      totalPages,
      currentPage: page,
      items: result.rows,
    };
  },
  register: async (args) => {
    try {
      const { email, password, name, age, tall, weight, hobby } = args;
      const passwordHashed = await bcrypt.hash(password, 10);

      const result = await pool.query(
        "INSERT INTO users (email, password, name, age, tall, weight, hobby) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
        [email, passwordHashed, name, age, tall, weight, hobby]
      );

      return result.rows[0]; // Trả về user vừa được thêm
    } catch (error) {
      console.error("Error inserting user:", error);
      throw new Error("Failed to insert user");
    }
  },
  addUser: async (args) => {
    try {
      const { email, password, name, age, tall, weight, hobby } = args;
      const passwordHashed = await bcrypt.hash(password, 10);

      const result = await pool.query(
        "INSERT INTO users (email, password, name, age, tall, weight, hobby) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
        [email, passwordHashed, name, age, tall, weight, hobby]
      );

      return result.rows[0]; // Trả về user vừa được thêm
    } catch (error) {
      console.error("Error inserting user:", error);
      throw new Error("Failed to insert user");
    }
  },
  updateUser: async (args) => {
    try {
        const { id, name, age, tall, weight, hobby } = args;
        const result = await pool.query(
        "UPDATE users SET name = $1, age = $2, tall = $3, weight = $4, hobby = $5 WHERE id = $6 RETURNING *",
        [name, age, tall, weight, hobby, id]
        );
        const user = result.rows[0];
        return user;
    } catch (error) {
        console.error("Error updating user:", error);
        throw new Error("Failed to update user");
    }
  },
  deleteUser: async (args) => {
    try {
        console.log("Deleting user with ID:", args.id);
        const result = await pool.query("DELETE FROM users WHERE id = $1", [args.id]);
        console.log("Delete query result:", result.rowCount);
        return result.rowCount > 0;
    } catch (error) {
        console.error("Error deleting user:", error);
        throw new Error("Failed to delete user");
    }
  },
};
module.exports = { resolvers };
