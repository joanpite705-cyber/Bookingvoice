export interface CardPreset {
  id: string;
  name: string;
  number: string;
  expiry: string;
  cvc: string;
  brand: 'visa' | 'mastercard' | 'amex' | 'jcb';
  balance: number;
  declineCause: string;
  declineCode: string;
  color: string;
}

export type PaymentStep = 'invoice' | 'checkout' | '3ds' | 'failed';

export interface InvoiceData {
  clientName: string;
  businessName: string;
  invoiceRef: string;
  amount: number;
  email: string;
}

export interface CheckoutDetails {
  email: string;
  name: string;
  country: string;
  address: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  saveInfo: boolean;
}

