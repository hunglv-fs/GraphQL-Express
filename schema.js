// 1️⃣ Schema
const typeDefs = `
  type User {
    id: ID
    email: String
    password: String
    name: String
    age: Int
    tall: Int
    weight: Int
    hobby: [String]
  }

  type UserList {
    totalCount: Int
    totalPages: Int
    currentPage: Int
    items: [User]
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    hello: String
    user(id: ID!): User
    users(page: Int, pageSize: Int): UserList
    login(email: String, password: String): AuthPayload
    register( email: String!, password: String!, name: String!, age: Int!, tall: Int!, weight: Int!, hobby:[String!]): User
  }

  type Mutation {
    addUser( email: String!,password: String!, name: String!, age: Int!, tall: Int!, weight: Int!, hobby:[String!]): User
    updateUser(id: ID!, email: String!, password: String!, name: String, age: Int, tall: Int, weight: Int!, hobby:[String!]): User
    deleteUser(id: ID!): Boolean
  }
`;


module.exports = { typeDefs };