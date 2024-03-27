import { EnumReasonCode, EnumTransactionStatus } from '../enums';
import { Link } from './link-model';
import { AirlineDataModel } from './airline-data.model';
import { CreditCardModel, TokenizedCreditCardModel } from './credit-card.model';
import { FraudAnalysisResponseModel } from './fraud-analysis/fraud-analysis-response.model';

export interface PaymentResponseModel {
  serviceTaxAmount: number;
  installments: number;
  interest: string;
  capture: boolean;
  authenticate: boolean;
  creditCard: CreditCardModel & TokenizedCreditCardModel;
  isCryptoCurrencyNegotiation: boolean;
  tryautomaticcancellation: boolean;
  proofOfSale: string;
  tid: string;
  authorizationCode: string;
  softDescriptor: string;
  paymentId: string;
  type: string;
  amount: number;
  capturedAmount: number;
  country: string;
  airlineData: AirlineDataModel;
  extraDataCollection: any[];
  status: EnumTransactionStatus;
  returnCode: EnumReasonCode;
  returnMessage: string;
  links: Link[];
  currency?: string;
  authorizeNow?: boolean;  
  receivedDate?: string;
  capturedDate?: string;
  fraudAnalysis?: FraudAnalysisResponseModel
}