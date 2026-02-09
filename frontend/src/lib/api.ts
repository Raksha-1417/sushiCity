const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  badge?: string | null;
  image?: string | null;
  category?: string | null;
};

export type CartItem = {
  id: number;
  name: string;
  quantity: number;
  price: number;
};

export async function fetchMenu(): Promise<MenuItem[]> {
  const res = await fetch(`${API_BASE_URL}/menu`, {
    next: { revalidate: 30 },
  });
  if (!res.ok) {
    throw new Error("Failed to load menu");
  }
  return res.json();
}

export async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${API_BASE_URL}/categories`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    throw new Error("Failed to load categories");
  }
  return res.json();
}

export async function createCheckout(
  items: CartItem[],
  provider: "stripe" | "paypal"
): Promise<{ provider: string; checkout_url: string }> {
  const res = await fetch(`${API_BASE_URL}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items,
      payment_provider: provider,
      currency: "eur",
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to create checkout session");
  }

  return res.json();
}

