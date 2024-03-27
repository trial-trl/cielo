export enum EnumIdentityType {
  RG = 'RG',
  CPF = 'CPF',
  CNPJ = 'CNPJ'
}

export enum EnumPaymentInterest {
  MERCHANT = 'ByMerchant',
  ISSUER = 'ByIssuer'
}

export enum EnumCardType {
  CREDIT = 'CreditCard',
  DEBIT = 'DebitCard'
}

export enum EnumBrands {
  VISA = 'VISA',
  MASTER = 'MASTER',
  AMEX = 'AMEX',
  ELO = 'ELO',
  AURA = 'AURA',
  JCB = 'JCB',
  DINERS = 'DINERS',
  DISCOVERY = 'DISCOVERY',
  DISCOVER = 'DISCOVER',
  HIPERCARD = 'HIPERCARD'
}

export enum EnumRecurrentPaymentInterval {
  MONTHLY = 'MONTHLY',
  BIMONTHLY = 'BIMONTHLY',
  QUARTERLY = 'QUARTERLY',
  SEMIANNUAL = 'SEMIANNUAL',
  ANNUAL = 'ANNUAL',
}

export enum EnumRecurrentPaymentUpdateInterval {
  MONTHLY = 1,
  BIMONTHLY = 2,
  QUARTERLY = 3,
  SEMIANNUAL = 6,
  ANNUAL = 12,
}

export enum EnumTypeFlowAnalysisFraud {
  AnalyseFirst = 'AnalyseFirst',
  AuthorizeFirst = 'AuthorizeFirst'
}
export enum EnumSequenceCriteria {
  OnSuccess = 'OnSuccess',
  Always = 'Always'
}

export enum EnumShippingMethod {
  SameDay = 'SameDay', //	Meio de entrega no mesmo dia
  OneDay = 'OneDay', //	Meio de entrega no próximo dia
  TwoDay = 'TwoDay', //	Meio de entrega em dois dias
  ThreeDay = 'ThreeDay', //	Meio de entrega em três dias
  LowCost = 'LowCost', //	Meio de entrega de baixo custo
  Pickup = 'Pickup', //	Retirada na loja
  Other = 'Other', //	Outro meio de entrega
  None = 'None' //	Sem meio de entrega, pois é um serviço ou assinatura
}

export enum EnumTravelJourneyType {
  OneWayTrip = 'OneWayTrip', //	Viagem somente de ida
  RoundTrip = 'RoundTrip' //	Viagem de ida e volta
}

export enum EnumTravelPassengersStatus {
  Standard = 'Standard',
  Gold = 'Gold',
  Platinum = 'Platinum'
}

export enum EnumTravelPassengersRating {
  Adult = 'Adult', //	Adulto
  Child = 'Child', //	Criança
  Infant = 'Infant' //	Infantil
}

export enum EnumCartCategory {
  Yes = 'Yes', // Em caso de divergência entre endereços de cobrança e entrega, atribui risco baixo ao pedido
  No = 'No', // Em caso de divergência entre endereços de cobrança e entrega, atribui risco alto ao pedido (default)
  Off = 'Off' // Diferenças entre os endereços de cobrança e entrega não afetam a pontuação
}

export enum EnumCartHostHedge {
  Low = 'Low', //	Baixa
  Normal = 'Normal', //	Normal (default)
  High = 'High', //	Alta
  Off = 'Off' //	Não irá afetar o score da análise de fraude
}

export enum EnumCartNonSensicalHedge {
  Low = 'Low', //	Baixa
  Normal = 'Normal', //	Normal (default)
  High = 'High', //	Alta
  Off = 'Off' //	Não irá afetar o score da análise de fraude
}

export enum EnumCartObscenitiesHedge {
  Low = 'Low', //	Baixa
  Normal = 'Normal', //	Normal (default)
  High = 'High', //	Alta
  Off = 'Off' //	Não irá afetar o score da análise de fraude
}

export enum EnumCartPhoneHedge {
  Low = 'Low', //	Baixa
  Normal = 'Normal', //	Normal (default)
  High = 'High', //	Alta
  Off = 'Off' //	Não irá afetar o score da análise de fraude
}

export enum EnumCartTimeHedge {
  Low = 'Low', //	Baixa
  Normal = 'Normal', //	Normal (default)
  High = 'High', //	Alta
  Off = 'Off' //	Não irá afetar o score da análise de fraude
}
export enum EnumCartType {
  AdultContent = 'AdultContent', //	Conteúdo adulto
  Coupon = 'Coupon', //	Cupom aplicado para todo o pedido
  Default = 'Default', //	Valor default para o tipo do produto. Quando não enviado nenhum outro valor, assume-se o tipo sendo este
  EletronicGood = 'EletronicGood', //	Produto eletônico diferente de software
  EletronicSoftware = 'EletronicSoftware', //	Softwares distribuídos eletronicamente via download
  GiftCertificate = 'GiftCertificate', //	Vale presente
  HandlingOnly = 'HandlingOnly', //	Taxa que você cobra do seu cliente para cobrir os seus custos administrativos de venda. Ex.: Taxa de conveniência / Taxa de instalação
  Service = 'Service', //	Serviço que será realizado para o cliente
  ShippingAndHandling = 'ShippingAndHandling', //	Valor do frete e e taxa que você cobra do seu cliente para cobrir os seus custos administrativos de venda
  ShippingOnly = 'ShippingOnly', //	Valor do frete
  Subscription = 'Subscription', //	Assinatura. Ex.: Streaming de vídeos / Assinatura de notícias
}

export enum EnumCartVelocityHedge {
  Low = 'Low', //	Baixa
  Normal = 'Normal', //	Normal (default)
  High = 'High', //	Alta
  Off = 'Off' //	Não irá afetar o score da análise de fraude
}

export enum EnumFraudAnalysisStatus {
  Unknown = 0,
  Accept = 1,
  Reject = 2,
  Review = 3,
  Aborted = 4,
  Unfinished = 5
}

export enum EWalletType {
  ApplePay = 'ApplePay',
  SamsungPay = 'SamsungPay', 
  GooglePay = 'GooglePay'
}

export enum WebhookChangeType {
  PAYMENT_STATUS = 1,
  RECURRENCY_CREATED = 2,
  FRAUD_STATUS = 3,
  RECURRENCY_STATUS = 4,
  CANCEL_DENIED = 5,
  CHARGEBACK_NOTIFICATION = 7,
  FRAUD_ALERT = 8,
}

export enum EnumRecurrencyStatus {
  ACTIVE = 1,
  FINISHED = 2,
  DEACTIVATED_VENDOR = 3,
  DEACTIVATED_RETRY_EXCEEDED = 4,
  DEACTIVATED_CARD_EXPIRED = 5,
}

export enum EnumTransactionStatus {
  NOT_FINISHED = 0,
  AUTHORIZED = 1,
  PAYMENT_CONFIRMED = 2,
  DENIED = 3,
  VOIDED = 10,
  REFUNDED = 11,
  PENDING = 12,
  ABORTED = 13,
  SCHEDULED = 20,
}

export enum EnumValidationErrorCode {
  InternalError = 0,
  RequestIdIsRequired = 100,
  MerchantIdIsRequired = 101,
  PaymentTypeIsRequired = 102,
  PaymentTypeCanOnlyContainLetters = 103,
  CustomerIdentityIsRequired = 104,
  CustomerNameIsRequired = 105,
  TransactionIDIsRequired = 106,
  OrderIdIsInvalidOrDoesNotExist = 107,
  AmountMustBeGreaterOrEqualToZero = 108,
  PaymentCurrencyIsRequired = 109,
  InvalidPaymentCurrency = 110,
  PaymentCountryIsRequired = 111,
  InvalidPaymentCountry = 112,
  InvalidPaymentCode = 113,
  TheProvidedMerchantIdIsNotInCorrectFormat = 114,
  TheProvidedMerchantIdWasNotFound = 115,
  TheProvidedMerchantIdIsBlocked = 116,
  CreditCardHolderIsRequired = 117,
  CreditCardNumberIsRequired = 118,
  AtLeastOnePaymentIsRequired = 119,
  RequestIPNotAllowedCheckYourIPWhiteList = 120,
  CustomerIsRequired = 121,
  MerchantOrderIdIsRequired = 122,
  InstallmentsMustBeGreaterOrEqualToOne = 123,
  CreditCardIsRequired = 124,
  CreditCardExpirationDateIsRequired = 125,
  CreditCardExpirationDateIsInvalid = 126,
  YouMustProvideCreditCardNumber = 127,
  CardNumberLengthExceeded = 128,
  AffiliationNotFound = 129,
  CouldNotGetCreditCard = 130,
  MerchantKeyIsRequired = 131,
  MerchantKeyIsInvalid = 132,
  ProviderIsNotSupportedForThisPaymentType = 133,
  FingerPrintLengthExceeded = 134,
  MerchantDefinedFieldValueLengthExceeded = 135,
  ItemDataNameLengthExceeded = 136,
  ItemDataSKULengthExceeded = 137,
  PassengerDataNameLengthExceeded = 138,
  PassengerDataStatusLengthExceeded = 139,
  PassengerDataEmailLengthExceeded = 140,
  PassengerDataPhoneLengthExceeded = 141,
  TravelDataRouteLengthExceeded = 142,
  TravelDataJourneyTypeLengthExceeded = 143,
  TravelLegDataDestinationLengthExceeded = 144,
  TravelLegDataOriginLengthExceeded = 145,
  SecurityCodeLengthExceeded = 146,
  AddressStreetLengthExceeded = 147,
  AddressNumberLengthExceeded = 148,
  AddressComplementLengthExceeded = 149,
  AddressZipCodeLengthExceeded = 150,
  AddressCityLengthExceeded = 151,
  AddressStateLengthExceeded = 152,
  AddressCountryLengthExceeded = 153,
  AddressDistrictLengthExceeded = 154,
  CustomerNameLengthExceeded = 155,
  CustomerIdentityLengthExceeded = 156,
  CustomerIdentityTypeLengthExceeded = 157,
  CustomerEmailLengthExceeded = 158,
  ExtraDataNameLengthExceeded = 159,
  ExtraDataValueLengthExceeded = 160,
  BoletoInstructionsLengthExceeded = 161,
  BoletoDemostrativeLengthExceeded = 162,
  ReturnUrlIsRequired = 163,
  AuthorizeNowIsRequired = 166,
  AntifraudNotConfigured = 167,
  RecurrentPaymentNotFound = 168,
  RecurrentPaymentIsNotActive = 169,
  CartaoProtegidoNotConfigured = 170,
  AffiliationDataNotSent = 171,
  CredentialCodeIsRequired = 172,
  PaymentMethodIsNotEnabled = 173,
  CardNumberIsRequired = 174,
  EANIsRequired = 175,
  PaymentCurrencyIsNotSupported = 176,
  CardNumberIsInvalid = 177,
  EANIsInvalid = 178,
  TheMaxNumberOfInstallmentsAllowedForRecurringPaymentIs1 = 179,
  TheProvidedCardPaymentTokenWasNotFound = 180,
  TheMerchantIdJustClickIsNotConfigured = 181,
  BrandIsRequired = 182,
  InvalidCustomerBithdate = 183,
  RequestCouldNotBeEmpty = 184,
  BrandIsNotSupportedBySelectedProvider = 185,
  TheSelectedProviderDoesNotSupportTheOptionsProvided = 186,
  ExtraDataCollectionContainsOneOrMoreDuplicatedNames = 187,
  AvsWithCPFInvalid = 188,
  AvsWithLengthOfStreetExceeded = 189,
  AvsWithLengthOfNumberExceeded = 190,
  AvsWithLengthOfDistrictExceeded = 191,
  AvsWithZipCodeInvalid = 192,
  SplitAmountMustBeGreaterThanZero = 193,
  SplitEstablishmentIsRequired = 194,
  ThePlataformIdIsRequired = 195,
  DeliveryAddressIsRequired = 196,
  StreetIsRequired = 197,
  NumberIsRequired = 198,
  ZipCodeIsRequired = 199,
  CityIsRequired = 200,
  StateIsRequired = 201,
  DistrictIsRequired = 202,
  CartItemNameIsRequired = 203,
  CartItemQuantityIsRequired = 204,
  CartItemTypeIsRequired = 205,
  CartItemNameLengthExceeded = 206,
  CartItemDescriptionLengthExceeded = 207,
  CartItemSKULengthExceeded = 208,
  ShippingAddresseeSKULengthExceeded = 209,
  ShippingDataCannotBeNull = 210,
  WalletKeyIsInvalid = 211,
  MerchantWalletConfigurationNotFound = 212,
  CreditCardNumberIsInvalid = 213,
  CreditCardHolderMustHaveOnlyLetters = 214,
  AgencyIsRequiredInBoletoCredential = 215,
  CustomerIPAddressIsInvalid = 216,
  MerchantIdWasNotFound = 300,
  RequestIPisNotAllowed = 301,
  SentMerchantOrderIdIsDuplicated = 302,
  SentOrderIdDoesNotExist = 303,
  CustomerIdentityIsRequired2 = 304,
  MerchantIsBlocked = 306,
  TransactionNotFound = 307,
  TransactionNotAvailableToCapture = 308,
  TransactionNotAvailableToVoid = 309,
  PaymentMethodDoesNotSupportThisOperation = 310,
  RefundIsNotEnabledForThisMerchant = 311,
  TransactionNotAvailableToRefund = 312,
  RecurrentPaymentNotFound2 = 313,
  InvalidIntegration = 314,
  CannotChangeNextRecurrencyWithPendingPayment = 315,
  CannotSetNextRecurrencyToPastDate = 316,
  InvalidRecurrencyDay = 317,
  NoTransactionFound = 318,
  SmartRecurrencyIsNotEnabled = 319,
  CanNotUpdateAffiliationBecauseThisRecurrencyNotAffiliationSaved = 320,
  CanNotSetEndDateToBeforeNextRecurrency = 321,
  ZeroDollarAuthIsNotEnabled = 322,
  BinQueryIsNotEnabled = 323
}

export enum EnumReasonCode {
  SuccessfulTransaction = 0,
  UnauthorizedTransaction = 2,
  PartialCancellationSuccessful = 9,
  SuccessfulTransactionForeignCard = 11,
  CancellationNotProcessed = 21,
  InvalidInstallments = 22,
  InvalidInstallmentsQuantity = 24,
  UnauthorizedTransactionRetry = 60,
  CardBlockedToday = 67,
  ExceededLimitOrInsufficientBalance = 70,
  CancellationNotProcessedInsufficientBalance = 72,
  MastercardTransactionNotAllowed = 79,
  TransactionDateDiscrepancy = 80,
  MastercardTransactionNotAuthorized = 82,
  MastercardTransactionSuspectedFraud = 83,
  OperationFailure = 85,
  TransactionError = 89,
  TransactionErrorRetry = 90,
  InvalidValueForTransaction = 97,
  SystemCommunicationUnavailable = 98,
  CancellationTimeout = 475,
  SystemCommunicationUnavailableRetry = 999,
  ExceededTimeLimit = 'AA',
  TransactionNotAllowedPrivateLabel = 'AJ',
  InvalidTransactionData = 'AV',
  InstallmentsNumberExceeded = 'EB',
  InstallmentAmountBelowMinimum = 'EE',
  CardInvalidOrBlocked = 'BM',
  AccountBlockedOrDoesNotExist = 'BN',
  DailyLimitExceeded = 'BL',
  TransactionNotAllowedCreditDebit = 'C1',
  IncorrectData = 'C2',
  InvalidPeriodForTransaction = 'C3',
  DataValidationFailure = 'CF',
  DataValidationFailure2 = 'CG',
  CardFailureOrInvalidCard = 'DF',
  CardFailureOrInvalidCardRetry = 'DM',
  DataValidationFailure3 = 'DQ',
  CardFailureOrInvalidCard2 = 'DS',
  InvalidInstallments2 = 'EK',
  ContactIssuer = 'FC',
  TransactionDateDiscrepancy2 = 'FE',
  CancelationSuccessful = 'FF',
  ContactAmex = 'FG',
  ReferToIssuer = 'GA',
  TransactionDenied = 'GF',
  TransactionDenied2 = 'GD',
  BruteForceAttack = 'GT',
  BruteForceAttack2 = 'GK',
  InvalidOperationCode = 'HJ',
  InvalidOperationIndicator = 'IA',
  DataValidationFailure4 = 'KA',
  IncorrectOptionSelected = 'KB',
  IncorrectOptionSelected2 = 'KE',
  RetryTransactionAfter30Days = 'NR',
  RetryTransactionAfter72Hours = 'RP',
  RecurrentPaymentServiceCancelled = 'SC',
  DataValidationFailure5 = 'U3',
  CardFailureOrInvalidCard3 = '6P',
}

export enum EnumConsultBinStatusCode {
  AuthorizedAnalysis = '00',
  UnsupportedFlag = '01',
  CardNotSupportedInBinQuery = '02',
  BlockedAffiliation = '73',
}

export enum EnumConsultBinCardType {
  Credit = 'Crédito',
  Debit = 'Débito',
  Multiple = 'Multiplo'
}
