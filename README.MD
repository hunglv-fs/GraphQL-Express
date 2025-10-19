✅ Mutation (thêm / sửa / xóa user)

✅ Kết nối với PostgreSQL hoặc MongoDB thật

✅ Áp dụng cursor-based pagination như các API chuyên nghiệp (Facebook, GitHub)

✅ Thêm authorization (JWT) để test request có token


Rất hay — bạn đã nắm được hai thành phần cốt lõi của GraphQL:

* **Schema** → định nghĩa “hình dạng” dữ liệu và các loại truy vấn (Query/Mutation/Subscription).
* **Resolver** → xử lý logic phía server để trả về dữ liệu tương ứng với schema.

Nhưng GraphQL thực tế **có nhiều khía cạnh hơn** để xây dựng một hệ thống hoàn chỉnh. Dưới đây là **toàn cảnh các thành phần và khái niệm quan trọng** mà bạn nên biết (và dần áp dụng sau CRUD demo):

---

### 🧩 1. **Schema (GraphQL Schema)**

* Là “hợp đồng” giữa client và server.
* Bao gồm:

  * **Type Definitions** (`type`, `input`, `enum`, `interface`, `union`, `scalar`)
  * **Query**, **Mutation**, và có thể là **Subscription** (realtime).
  * **Input types** để nhận dữ liệu đầu vào.
* Ví dụ:

  ```graphql
  type User {
    id: ID!
    name: String!
    age: Int
  }

  input UserInput {
    name: String!
    age: Int
  }

  type Query {
    getUsers: [User]
    getUser(id: ID!): User
  }

  type Mutation {
    addUser(input: UserInput!): User
    updateUser(id: ID!, input: UserInput!): User
    deleteUser(id: ID!): Boolean
  }
  ```

---

### ⚙️ 2. **Resolvers**

* Chính là phần “thực thi” logic cho từng field trong schema.
* Có thể phân chia theo module hoặc theo type (VD: `UserResolver`, `PostResolver`, v.v.).
* Resolver cũng có thể **gọi service layer, DB layer, hoặc API khác**.
* Ngoài ra có thể dùng **context** để chia sẻ thông tin (như user login, token, request info...).

---

### 🔐 3. **Context**

* Một “kênh” để truyền thông tin từ request vào tất cả resolver.
* Ví dụ: chứa JWT token, thông tin user, datasource, hoặc transaction.
* Cấu hình trong `ApolloServer` hoặc `express-graphql`:

  ```js
  const server = new ApolloServer({
    schema,
    context: ({ req }) => {
      const token = req.headers.authorization || '';
      const user = getUserFromToken(token);
      return { user };
    },
  });
  ```

---

### 🧠 4. **Data Source / Service Layer**

* Thông thường resolver **không trực tiếp truy cập database** mà gọi qua service hoặc repository.
* Điều này giúp:

  * Tái sử dụng logic giữa nhiều resolver.
  * Dễ unit test.
  * Giữ code sạch và tách biệt trách nhiệm.

---

### 🧰 5. **Scalars và Custom Scalars**

* GraphQL chỉ có các scalar mặc định: `Int`, `Float`, `String`, `Boolean`, `ID`.
* Bạn có thể định nghĩa custom scalar như `Date`, `Email`, `JSON`... bằng thư viện `graphql-scalars`.

---

### 🧵 6. **Directives**

* Là “meta instruction” để mở rộng schema hoặc tùy chỉnh hành vi resolver.
* Ví dụ: `@deprecated`, `@auth`, `@upperCase`, v.v.
* Có thể tự định nghĩa custom directive để kiểm tra quyền, logging, cache...

---

### 🚀 7. **Subscription (Realtime)**

* Cho phép client nhận dữ liệu **theo thời gian thực** (qua WebSocket).
* Ví dụ: user mới được thêm → client tự động cập nhật mà không cần query lại.
* Thường dùng `graphql-ws` hoặc `subscriptions-transport-ws`.

---

### ⚡ 8. **Batching & Caching (DataLoader)**

* Khi nhiều resolver gọi DB lặp lại (N+1 problem), GraphQL dễ bị chậm.
* **DataLoader** giúp batch và cache các request DB trong cùng 1 tick.
  → Ví dụ: lấy danh sách user và bài viết của họ chỉ 1 query thay vì hàng trăm query.

---

### 🧾 9. **Error Handling**

* GraphQL không trả lỗi bằng status code như REST.
* Tất cả được trả trong JSON dạng:

  ```json
  {
    "data": null,
    "errors": [{ "message": "User not found" }]
  }
  ```
* Có thể tùy biến error format trong server config.

---

### 🔍 10. **Schema Stitching / Federation (Advanced)**

* Khi có nhiều microservice GraphQL → cần “gộp” schema thành một gateway.
* Dùng **Apollo Federation** hoặc **GraphQL Mesh** để tổng hợp dữ liệu từ nhiều nguồn.

---

### 🧪 11. **Testing**

* Test schema và resolver bằng Jest hoặc Mocha.
* Thường mock datasource hoặc database layer.

---

### 📊 12. **Tools & Ecosystem**

Một số thư viện hữu ích:

* **Apollo Server / Apollo Client**
* **Express-GraphQL**
* **GraphQL Yoga**
* **GraphQL Codegen** (tự sinh type, hook, schema)
* **GraphQL Playground / Voyager** (UI test & visualize schema)

---

Nếu tóm tắt ngắn gọn:

> Một dự án GraphQL hoàn chỉnh = **Schema + Resolver + Context + Data Source + (Subscription, Directive, DataLoader, Auth, Federation, Tooling)**.

---

Nếu bạn muốn, tôi có thể giúp bạn mở rộng demo CRUD hiện tại thành **phiên bản chuẩn sản xuất (production-ready GraphQL)** — có:

* Auth JWT trong context
* Cấu trúc folder chuẩn (schema, resolvers, services)
* DataLoader chống N+1
* Logging & error format rõ ràng

Bạn có muốn tôi hướng dẫn tiếp theo theo hướng đó không?
