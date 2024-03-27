import { EnumConsultBinCardType, EnumConsultBinStatusCode } from "../../enums";

export interface ConsultBinResponseModel {
  status: EnumConsultBinStatusCode;
  provider: string;
  cardType: EnumConsultBinCardType;
  foreignCard: boolean;
  corporateCard: boolean;
  issuer: string;
  issuerCode: string;
  prepaid: boolean;
}