# Product CRUD — FastAPI + Next.js

A simple full-stack app to **add, get, update and delete products** (e.g. mouse,
headphones, monitor). Each product has an **id**, **name**, **origin** and **price**.

- **Backend:** Python + FastAPI (in-memory storage — **no database required**)
- **Frontend:** Next.js single-page app

```
.
├── backend/     # FastAPI REST API
│   ├── main.py
│   └── requirements.txt
└── frontend/    # Next.js single-page UI
    ├── app/
    └── package.json
```

---

## 1. Run the backend (FastAPI)

**Requirements:** Python 3.10+

```bash
cd backend

# create & activate a virtual environment (recommended)
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# install dependencies
pip install -r requirements.txt

# start the API server
uvicorn main:app --reload --port 8000
```

The API is now running at **http://localhost:8000**.

- Interactive docs (Swagger UI): **http://localhost:8000/docs**
- The app starts with 3 sample products (Mouse, Headphones, Monitor).

### API endpoints

| Method | Path                  | Description            |
|--------|-----------------------|------------------------|
| GET    | `/products`           | List all products      |
| GET    | `/products/{id}`      | Get a single product   |
| POST   | `/products`           | Create a product       |
| PUT    | `/products/{id}`      | Update a product       |
| DELETE | `/products/{id}`      | Delete a product       |

**Example — create a product:**

```bash
curl -X POST http://localhost:8000/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Keyboard", "origin": "Taiwan", "price": 45.0}'
```

---

## 2. Run the frontend (Next.js)

**Requirements:** Node.js 18.18+

Open a **second terminal**:

```bash
cd frontend

# install dependencies
npm install

# start the dev server
npm run dev
```

Open **http://localhost:3000** in your browser. You can add, edit and delete
products from the single page.

> The frontend talks to the backend at `http://localhost:8000` by default.
> To point it elsewhere, set `NEXT_PUBLIC_API_URL` before starting it, e.g.
> `NEXT_PUBLIC_API_URL=http://localhost:9000 npm run dev`.

---

## Notes

- Data is stored **in memory**, so it resets every time the backend restarts.
- Make sure the **backend is running first**, otherwise the frontend will show
  a "failed to load products" message.
