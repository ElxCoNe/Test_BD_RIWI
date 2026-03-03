## Dependencias

npm init -y
npm i express multer csv-parse mysql2 dotenv
npm i -D nodemon
npm i mongodb

**PRUEBA** is a **Node.js + Express** API that lets you **upload CSV files** and insert their data into **MySQL**.  
Also, every insert action creates a **MongoDB log**, so you can track

---

## 🧱 Tech stack

- Node.js
- Express
- MySQL 
- MongoDB 

---

## 📁 Project structure

```txt
DB-PRUEBA/
 ├─ docs/
 │  ├─ ERD.png
 │  ├─ README.md
 ├─ src/
 │  ├─ app.js
 │  ├─ db.js
 │  ├─ config.js
 │  ├─ mongo.js
 │  ├─ routes/
 │  │  └─ upload.routes.js
 │  │  └─ supplier.routes.js
 │  └─ controllers/
 │     └─ upload.controller.js
 │     └─ supplier.controller.js  
 ├─ package.json
 ├─ package-lock.json
 ├─ .env.example
 ├─ .gitignore
 └─ server.js
```

---

## .env

This project uses a `.env` file to avoid hardcoding credentials.

Example:

```env
PORT=3000

DB_HOST=157.180.40.190
DB_USER=root
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=db_miloh
DB_CONNECTION_LIMIT=10

MONGO_URI=mongodb://admin:YOUR_PASSWORD@157.180.40.190:27017/db_milo_collection?authSource=admin
```

---

##  How to run

### 1) Install dependencies

```bash
npm install
```

### 2) Create `.env`

You can copy the example .env.example

### 3) Start the server

```bash
npm run start
```

Expected output:

```txt
Mongo conectado
http://localhost:3000
```

---

## What each file does

### `server.js`

- Loads env variables `dotenv/config`
- Connects to MongoDB **once**
- Starts the Express server

### `src/app.js`

- Creates the Express app
- Enables JSON (`express.json()`)
- Registers routes (`uploadRoutes`, `supplierRoutes`)

### `src/config.js`

- Reads env variables
- Throws an error if a required variable is missing (`requireEnv()`)

### `src/db.js`

- Creates a reusable MySQL connection pool

### `src/mongo.js`

- Connects using `MONGO_URI`
- Uses the DB name from the URI (`client.db()`)
- Uses the `logs` collection
- Functions:
  - `saveLog(action)`
  - `getLogs()`

### `routes/upload.routes.js`

Defines endpoints:

- `GET /logs`
- `POST /api/upload/...`

### `routes/supplier.routes.js`

Defines the routes of crud for suppler entity

### `controllers/upload.controller.js`

- Reads CSV using `fs + csv-parse`
- Inserts rows into MySQL using `pool.query(...)`
- Saves a MongoDB log using `saveLog(...)`
- Deletes the uploaded file (`fs.unlink`)

---

### `controllers/upload.controller.js`

CRUD methods for supplier entity

---

##  endpoints


### POST `/api/upload/suppliers`


### POST `/api/upload/categories`

### POST `/api/upload/customers`

### POST `/api/upload/products`

### POST `/api/upload/transactionPrincipal`

### POST `/api/upload/transactionDetails`


---

