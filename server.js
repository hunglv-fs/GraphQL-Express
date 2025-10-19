const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const { verifyToken } = require("./auth");
// define scheme and resolvers
const typeDefs = require('./schema').typeDefs;
const root = require('./resolvers').resolvers;

// schema
const schema = buildSchema(typeDefs);
const app = express();
// Middleware để parse header Authorization
// app.use((req, res, next) => {
//   const authHeader = req.headers.authorization;
//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ error: "Unauthorized: Missing or invalid token" });
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const user = jwt.verify(token, SECRET_KEY);
//     console.log("token:", token);
//     console.log("Decoded user from token:", user);
//     req.user = user; // gắn user vào request để dùng ở context GraphQL
//     next();
//   } catch (err) {
//     console.error("Invalid token:", err.message);
//     return res.status(401).json({ error: "Unauthorized: Invalid or expired token" });
//   }
// });

// Endpoint GraphQL
app.use("/graphql",
  graphqlHTTP((req) => ({
    schema,
    rootValue: root,
    graphiql: true, // bật UI để test
    context: { user: req.user }, // truyền user vào resolvers
    customFormatErrorFn: (err) => ({
      message: err.message,
      path: err.path,
    }),
  }))
);

app.listen(4000, () => {
  console.log('🚀 Server running at http://localhost:4000/graphql');
});
