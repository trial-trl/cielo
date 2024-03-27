import { EnumReasonCode } from "../../enums";
import { Link } from "../link-model";

export interface CaptureResponseModel {
  status: number;
  tid: string;
  proofOfSale: string;
  returnCode: EnumReasonCode;
  returnMessage: string;
  links: Link[];
}