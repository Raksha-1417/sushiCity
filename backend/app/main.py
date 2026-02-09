from typing import List

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel


class MenuItem(BaseModel):
    id: int
    name: str
    description: str
    price: float
    badge: str | None = None
    image: str | None = None
    category: str | None = None


class CartItem(BaseModel):
    id: int
    name: str
    quantity: int
    price: float


class CheckoutRequest(BaseModel):
    items: List[CartItem]
    currency: str = "eur"
    payment_provider: str  # "stripe" or "paypal"


class CheckoutResponse(BaseModel):
    provider: str
    checkout_url: str


app = FastAPI(
    title="SushiCity API",
    description="Backend for SushiCity Köpenick ordering UI (Next.js + FastAPI)",
    version="0.1.0",
)


MOCK_MENU: list[MenuItem] = [
    MenuItem(
        id=1,
        name="Sushi City Box A",
        description="18 pieces · mix of salmon, tuna & veggie rolls.",
        price=18.9,
        badge="Popular",
        image="https://images.pexels.com/photos/887723/pexels-photo-887723.jpeg?auto=compress&cs=tinysrgb&w=400",
        category="Popular",
    ),
    MenuItem(
        id=2,
        name="Rainbow Inside-Out Roll",
        description="Colorful uramaki with salmon, tuna, avocado & cucumber.",
        price=13.5,
        badge="Chef’s choice",
        image="https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=400",
        category="Inside-Out Rolls",
    ),
    MenuItem(
        id=3,
        name="Spicy Tuna Bowl",
        description="Warm rice, marinated tuna, edamame, wakame & chili mayo.",
        price=14.9,
        badge="New",
        image="https://images.pexels.com/photos/3296273/pexels-photo-3296273.jpeg?auto=compress&cs=tinysrgb&w=400",
        category="Poke Bowls",
    ),
    MenuItem(
        id=4,
        name="Vegan Crunch Roll",
        description="Crispy tofu, avocado, cucumber, sesame & crunchy topping.",
        price=11.9,
        badge="Vegan",
        image="https://images.pexels.com/photos/2098086/pexels-photo-2098086.jpeg?auto=compress&cs=tinysrgb&w=400",
        category="Inside-Out Rolls",
    ),
]


@app.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@app.get("/categories", response_model=list[str])
async def list_categories() -> list[str]:
    return sorted({item.category for item in MOCK_MENU if item.category})


@app.get("/menu", response_model=list[MenuItem])
async def list_menu() -> list[MenuItem]:
    # TODO: replace with Supabase query
    return MOCK_MENU


@app.post("/checkout", response_model=CheckoutResponse)
async def create_checkout_session(payload: CheckoutRequest) -> CheckoutResponse:
    if not payload.items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    # Rough total calculation – in production, re-fetch prices from DB
    total = sum(item.price * item.quantity for item in payload.items)
    if total <= 0:
        raise HTTPException(status_code=400, detail="Invalid cart amount")

    # TODO: integrate real Stripe / PayPal flows here and return provider URL
    if payload.payment_provider == "stripe":
        fake_url = "https://checkout.stripe.com/pay/sushicity-demo-session"
        provider = "stripe"
    elif payload.payment_provider == "paypal":
        fake_url = "https://www.paypal.com/checkoutnow?token=DEMO-SUSHICITY"
        provider = "paypal"
    else:
        raise HTTPException(status_code=400, detail="Unsupported payment provider")

    return CheckoutResponse(provider=provider, checkout_url=fake_url)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)

