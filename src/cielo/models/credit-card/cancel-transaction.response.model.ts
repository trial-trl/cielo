import { EnumReasonCode } from "../../enums";
import { Link } from "../link-model";

export interface CancelTransactionResponseModel {
  status: number;
  tid: string;
  proofOfSale: string;
  authorizationCode: string;
  returnCode: EnumReasonCode;
  returnMessage: string;
  links: Link[];
}