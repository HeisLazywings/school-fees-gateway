export interface CheckoutOrder {
  orderReference: string;
  amount: string;
  currency: string;
  customerEmail: string;
  callbackUrl: string;
}

export interface CheckoutResponse {
  code: string;
  description: string;
  data: {
    checkoutLink: string;
    orderReference: string;
  };
}