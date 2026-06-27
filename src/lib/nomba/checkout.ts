import { NOMBA_CONFIG } from "./config";
import type { CheckoutOrder, CheckoutResponse } from "./types";

export async function createCheckout(
  order: CheckoutOrder
): Promise<CheckoutResponse> {
  const response = await fetch(
    `${NOMBA_CONFIG.baseUrl}/v1/checkout/order`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        order,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to create checkout");
  }

  return response.json();
}