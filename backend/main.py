"""FastAPI application providing CRUD operations for products.

Products are stored in-memory (no database required). Each product has:
    - id:     unique integer identifier (auto-generated)
    - name:   product name (e.g. "Mouse", "Headphones", "Monitor")
    - origin: country / place of origin
    - price:  price of the product
"""

from typing import Dict, List

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="Product CRUD API",
    description="A simple in-memory CRUD API for products.",
    version="1.0.0",
)

# Allow the Next.js frontend (running on a different port) to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------
class ProductBase(BaseModel):
    name: str = Field(..., min_length=1, examples=["Mouse"])
    origin: str = Field(..., min_length=1, examples=["China"])
    price: float = Field(..., ge=0, examples=[29.99])


class ProductCreate(ProductBase):
    """Payload used when creating a product."""


class ProductUpdate(BaseModel):
    """Payload used when updating a product. All fields are optional."""

    name: str | None = Field(default=None, min_length=1)
    origin: str | None = Field(default=None, min_length=1)
    price: float | None = Field(default=None, ge=0)


class Product(ProductBase):
    """A product as returned by the API."""

    id: int


# ---------------------------------------------------------------------------
# In-memory "database"
# ---------------------------------------------------------------------------
_products: Dict[int, Product] = {}
_next_id: int = 1


def _seed() -> None:
    """Populate a couple of sample products so the app isn't empty on start."""
    global _next_id
    samples = [
        {"name": "Mouse", "origin": "China", "price": 29.99},
        {"name": "Headphones", "origin": "Japan", "price": 89.50},
        {"name": "Monitor", "origin": "South Korea", "price": 199.00},
    ]
    global _products
    for sample in samples:
        product = Product(id=_next_id, **sample)
        _products[product.id] = product
        _next_id += 1


_seed()


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------
@app.get("/")
def root() -> dict:
    return {"message": "Product CRUD API. See /docs for interactive documentation."}


@app.get("/products", response_model=List[Product])
def list_products() -> List[Product]:
    """Return all products."""
    return list(_products.values())


@app.get("/products/{product_id}", response_model=Product)
def get_product(product_id: int) -> Product:
    """Return a single product by id."""
    product = _products.get(product_id)
    if product is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product {product_id} not found",
        )
    return product


@app.post("/products", response_model=Product, status_code=status.HTTP_201_CREATED)
def create_product(payload: ProductCreate) -> Product:
    """Create a new product."""
    global _next_id
    product = Product(id=_next_id, **payload.model_dump())
    _products[product.id] = product
    _next_id += 1
    return product


@app.put("/products/{product_id}", response_model=Product)
def update_product(product_id: int, payload: ProductUpdate) -> Product:
    """Update an existing product. Only provided fields are changed."""
    product = _products.get(product_id)
    if product is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product {product_id} not found",
        )

    updates = payload.model_dump(exclude_unset=True)
    updated = product.model_copy(update=updates)
    _products[product_id] = updated
    return updated


@app.delete("/products/{product_id}", status_code=status.HTTP_200_OK)
def delete_product(product_id: int) -> dict:
    """Delete a product by id."""
    if product_id not in _products:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product {product_id} not found",
        )
    del _products[product_id]
    return {"message": f"Product {product_id} deleted"}
