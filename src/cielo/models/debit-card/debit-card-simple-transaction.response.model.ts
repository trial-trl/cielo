import { EnumReasonCode, EnumTransactionStatus } from '../../enums';
import { Link } from '../link-model';

export interface CustomerSimpleTransactionResponse {
  name: string;
}

export interface DebitCardSimpleTransactionResponse {
  cardNumber: string;
  holder: string;
  expirationDate: string;
  saveCard: boolean;
  brand: string;
}

export interface PaymentSimpleTransactionResponse {
  debitCard: DebitCardSimpleTransactionResponse;
  isCryptoCurrencyNegotiation: boolean;
  authenticationUrl: string;
  tid: string;
  paymentId: string;
  type: string;
  amount: number;
  currency: string;
  country: string;
  extraDataCollection: any[];
  status: EnumTransactionStatus;
  returnCode: EnumReasonCode;
  links: Link[];
}

export interface DebitCardSimpleTransactionResponseModel {
  merchantOrderId: string;
  customer: CustomerSimpleTransactionResponse;
  payment: PaymentSimpleTransactionResponse;
}