# CrystallineUML

Ứng dụng web hỗ trợ thiết kế sơ đồ UML / ERD cơ bản trên trình duyệt, cho phép nhập SQL DDL để sinh diagram, kéo-thả chỉnh sửa và lưu trữ bản vẽ.

---

## Tech Stack

- **Frontend:** React, Vite, React Flow, Zustand, Tailwind CSS
- **Backend:** Spring Boot 3, Spring Security (JWT), WebSocket (STOMP)
- **Database:** MongoDB

---

## Tính năng chính

- **Vẽ diagram:** Tạo và chỉnh sửa entity, attribute, relationship (Association, Inheritance, Aggregation, Composition) trên canvas.
- **SQL → Diagram:** Nhập SQL DDL để parse và sinh sơ đồ tự động, hỗ trợ đồng bộ với canvas.
- **Lưu trữ & Version:** Lưu diagram lên server, xem lại lịch sử version và khôi phục khi cần.
- **Chia sẻ & Workspace:** Chia sẻ diagram qua link/email với quyền Viewer hoặc Editor, quản lý workspace cơ bản.
- **Xác thực:** Đăng ký, đăng nhập bằng email/password với JWT.

---

## Cài đặt & Chạy local

### Yêu cầu
- Node.js >= 18
- Java 21
- MongoDB

### 1. Backend
```bash
cd backend
./mvnw spring-boot:run
```
Mặc định chạy tại `http://localhost:8080`.

Cấu hình mẫu trong `backend/src/main/resources/application.properties`:
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/huml_db
server.port=8080
humltool.jwt.secret=your_secret_key_minimum_64_characters_long
humltool.jwt.expirationMs=864000000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Mặc định chạy tại `http://localhost:5173` (đã cấu hình proxy `/api` và `/ws` sang `localhost:8080` trong `frontend/vite.config.js`).

---

## Cấu trúc thư mục

```text
├── backend/    # Spring Boot API & WebSocket
└── frontend/   # React + Vite + React Flow
```

---

## API chính

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/auth/register` | Đăng ký |
| POST | `/api/auth/login` | Đăng nhập |
| GET | `/api/diagrams` | Danh sách diagram |
| POST | `/api/diagrams` | Tạo diagram mới |
| GET | `/api/diagrams/:id` | Chi tiết diagram |
| PUT | `/api/diagrams/:id` | Cập nhật diagram |
| DELETE | `/api/diagrams/:id` | Xóa diagram |
| POST | `/api/versions/save/:id` | Lưu version |
| GET | `/api/versions/history/:id` | Lịch sử version |
| POST | `/api/share/:id` | Chia sẻ diagram |
