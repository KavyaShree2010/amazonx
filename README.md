# 🛒 AmazonX

A full-stack e-commerce web app with a **Next.js** storefront and a **Spring Boot + MySQL** REST API. Users can browse and search products, manage a cart, check out, view past orders, leave reviews and set price-drop alerts.

---

## ✨ Features

**Storefront (frontend)**
- Product browsing by category, search, deals and product ratings
- Cart with quantity updates, checkout and order history
- Sign up / log in, with the session kept in React context
- Stock alerts and price display components reused across pages
- Admin page to add and delete products and update their price and stock
- 30+ pages built from reusable components, including the full footer section (help, policies, careers and more)
- Works without the backend too: if the API can't be reached, it falls back to built-in sample data (see [`DEMO_CREDENTIALS.md`](DEMO_CREDENTIALS.md))

**REST API (backend)**

| Resource | Endpoints |
|---|---|
| Auth | `POST /api/auth/signup`, `POST /api/auth/login` |
| Products | list, get by id, create, update, delete, `PATCH /{id}/price`, `PATCH /{id}/stock` |
| Cart | get, `POST /add`, `PATCH /quantity`, remove item, `DELETE /clear` |
| Orders | `POST /checkout`, `GET /user/{userId}` |
| Reviews | add and list reviews for a product |
| Price alerts | create, list, delete, `GET /triggered` (alerts where the price has dropped) |

---

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | Java 17, Spring Boot 4, Spring Data JPA |
| Database | MySQL |
| Build | npm, Maven |

---

## 📁 Project structure

```
amazonx/
├── frontend/                 # Next.js storefront
│   ├── src/app/              # pages (home, cart, orders, login, admin, ...)
│   ├── src/components/       # Navbar, ProductCard, CartItem, ReviewCard, ...
│   ├── src/context/          # CartContext, UserContext
│   ├── src/lib/api.ts        # API client, with sample-data fallback
│   └── docs/                 # PRD, user flows, design system, architecture
├── backend/                  # Spring Boot REST API
│   └── src/main/java/com/amazonx/
│       ├── controller/       # REST endpoints
│       ├── service/          # business logic (cart, orders, price alerts, ...)
│       ├── repository/       # Spring Data JPA repositories
│       ├── entity/           # User, Product, CartItem, Order, OrderItem, Review, PriceAlert
│       └── dto/              # request / response objects
└── DEMO_CREDENTIALS.md
```

---

## 🚀 Running locally

### Backend

Requires **Java 17** and **MySQL**.

```bash
# create the database once
mysql -u root -p -e "CREATE DATABASE amazonx;"

cd backend
# set your MySQL password (Windows PowerShell: $env:DB_PASSWORD="yourpassword")
export DB_PASSWORD=yourpassword
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

The API starts on `http://localhost:8080`, and tables are created automatically.

Optional settings: `DB_URL` (default `jdbc:mysql://localhost:3306/amazonx`) and `DB_USERNAME` (default `root`).

### Frontend

Requires **Node.js 20+**.

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`. To point it at a different API, set `NEXT_PUBLIC_API_URL`.

---

## 📄 Docs

Product and design notes are in [`frontend/docs`](frontend/docs): PRD, feature list, user flows, design system, page list and API integration.
