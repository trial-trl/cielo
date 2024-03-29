import axios, { AxiosError } from 'axios';

export interface SilentOrderOptions {
    environment: string;
    onSuccess: (response: any) => void;
    onError: (error: { Code: number; Text: string } | AxiosError) => void;
    onInvalid: (errors: { Field: string; Message: string }[]) => void;
    language: 'EN' | 'ES' | 'PT';
    cvvrequired: boolean;
    mod10required: boolean;
    enableBinQuery: boolean;
    enableVerifyCard: boolean;
    enableTokenize: boolean;
    provider: string;
    cardholdername: string;
    cardnumber: string;
    cardexpirationdate: string;
    cardcvv: string;
    cardtype: string;
    accessToken: string;
}

const defaultOptions: SilentOrderOptions = {
    environment: 'undefined',
    onSuccess: function () {},
    onError: function () {},
    onInvalid: function () {},
    language: 'PT',
    cvvrequired: true,
    mod10required: true,
    enableBinQuery: false,
    enableVerifyCard: false,
    enableTokenize: false,
    provider: 'braspag',
    cardholdername: '',
    cardnumber: '',
    cardexpirationdate: '',
    cardcvv: '',
    cardtype: '',
    accessToken: '',
};

let bpsilentOptions: SilentOrderOptions = defaultOptions;

async function bpSop_silentOrderPost(e: Partial<SilentOrderOptions>) {
    bpsilentOptions = bpSop_mergeOptions(e, defaultOptions);
    const validData = bpSop_validateData();
    if (validData) {
        try {
            await bpSop_sendRequestToApi();
        } catch (error: any) {
            bpsilentOptions.onError(error);
        }
    }
}

async function bpSop_sendRequestToApi() {
    const url = bpSop_getUrl(bpsilentOptions.environment);
    const params: string[] = [];
    params.push(
        'HolderName=' + encodeURIComponent(bpsilentOptions.cardholdername)
    );
    params.push('RawNumber=' + encodeURIComponent(bpsilentOptions.cardnumber));
    params.push(
        'Expiration=' + encodeURIComponent(bpsilentOptions.cardexpirationdate)
    );

    if (bpsilentOptions.cvvrequired) {
        if (/^([0-9]{3}|[0-9]{4})$/.test(bpsilentOptions.cardcvv)) {
            params.push(
                'SecurityCode=' + encodeURIComponent(bpsilentOptions.cardcvv)
            );
        }
    } else {
        const cvv = bpsilentOptions.cardcvv;
        if (cvv && /^(\s*|[0-9]{3}|[0-9]{4})$/.test(cvv)) {
            params.push('SecurityCode=' + encodeURIComponent(cvv));
        }
    }

    if (bpsilentOptions.enableBinQuery) {
        params.push('EnableBinQuery=true');
    }
    if (bpsilentOptions.enableVerifyCard) {
        params.push('EnableVerifyCard=true');
    }
    if (bpsilentOptions.enableTokenize) {
        params.push('EnableTokenize=true');
    }

    const cardType = bpsilentOptions.cardtype;
    if (cardType) {
        params.push('CardType=' + encodeURIComponent(cardType));
    }

    params.push(
        'AccessToken=' + encodeURIComponent(bpsilentOptions.accessToken)
    );

    const requestBody = params.join('&');

    try {
        const response = await axios.post(url, requestBody, {
            headers: {
                'Content-type': 'application/x-www-form-urlencoded',
                Accept: 'application/json',
            },
        });
        bpsilentOptions.onSuccess(response.data);
    } catch (error) {
        const axiosError = error instanceof AxiosError;
        if (axiosError) {
            if (error.response)
                throw {
                    Code: error.response?.status,
                    Text: error.response?.statusText,
                };
            throw error;
        }
        throw error;
    }
}

function bpSop_mergeOptions(
    options: Partial<SilentOrderOptions>,
    defaultOptions: SilentOrderOptions
): SilentOrderOptions {
    const newOptions: SilentOrderOptions = { ...defaultOptions };
    for (const key in options) {
        if (options.hasOwnProperty(key)) {
            (newOptions as any)[key] = (options as any)[key]!;
        }
    }
    return newOptions;
}

function bpSop_getUrl(environment: string): string {
    if ('cielo' === bpsilentOptions.provider.toLowerCase()) {
        return bpSop_getCieloUrl(environment);
    }
    switch (environment) {
        case 'dev':
            return 'https://transactionsandbox.pagador.com.br/post/api/public/v1/card';
        case 'sandbox':
            return 'https://transactionsandbox.pagador.com.br/post/api/public/v1/card';
        case 'production':
        default:
            return 'https://www.pagador.com.br/post/api/public/v1/card';
    }
}

function bpSop_getCieloUrl(environment: string): string {
    switch (environment) {
        case 'dev':
            return 'https://transactionsandbox.cieloecommerce.cielo.com.br/post/api/public/v1/card';
        case 'sandbox':
            return 'https://transactionsandbox.cieloecommerce.cielo.com.br/post/api/public/v1/card';
        case 'production':
        default:
            return 'https://transaction.cieloecommerce.cielo.com.br/post/api/public/v1/card';
    }
}

function bpSop_validateMandatoryValue(e: string): boolean {
    if (!e) return false;
    const a = unescape(e);
    return bpSop_CustomTrim(a) ? true : false;
}

function bpSop_validateData(): boolean {
    const errors: { Field: string; Message: string }[] = [];
    let isValid = false;

    if (!bpSop_validateMandatoryValue(bpsilentOptions.accessToken)) {
        errors.push({
            Field: 'AccessToken',
            Message: validationMessages.missingAccessToken(),
        });
        isValid = false;
    } else if (
        !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
            bpsilentOptions.accessToken
        )
    ) {
        errors.push({
            Field: 'AccessToken',
            Message: validationMessages.invalidFormat(),
        });
        isValid = false;
    }

    if (!bpSop_validateMandatoryValue(bpsilentOptions.cardholdername)) {
        errors.push({
            Field: 'cardholdername',
            Message: validationMessages.mandatory(),
        });
        isValid = false;
    } else if (!/^[a-zA-Z ]{1,64}$/.test(bpsilentOptions.cardholdername)) {
        errors.push({
            Field: 'cardholdername',
            Message: validationMessages.holderFormat(),
        });
        isValid = false;
    }

    if (!bpSop_validateMandatoryValue(bpsilentOptions.cardnumber)) {
        errors.push({
            Field: 'cardnumber',
            Message: validationMessages.mandatory(),
        });
        isValid = false;
    } else if (!/^[0-9]{1,19}$/.test(bpsilentOptions.cardnumber)) {
        errors.push({
            Field: 'cardnumber',
            Message: validationMessages.numberFormat(),
        });
        isValid = false;
    } else if (
        bpsilentOptions.mod10required &&
        !bpSop_validateCardFormat(bpsilentOptions.cardnumber)
    ) {
        errors.push({
            Field: 'cardnumber',
            Message: validationMessages.numberValidity(),
        });
        isValid = false;
    }

    if (!bpSop_validateMandatoryValue(bpsilentOptions.cardexpirationdate)) {
        errors.push({
            Field: 'cardexpirationdate',
            Message: validationMessages.mandatory(),
        });
        isValid = false;
    } else if (
        !/^(0[1-9]|1[0-2])\/([0-9]{4})$/.test(
            bpsilentOptions.cardexpirationdate
        )
    ) {
        errors.push({
            Field: 'cardexpirationdate',
            Message: validationMessages.expirationFormat(),
        });
        isValid = false;
    }

    if (bpsilentOptions.cvvrequired) {
        if (!/^([0-9]{3}|[0-9]{4})$/.test(bpsilentOptions.cardcvv)) {
            errors.push({
                Field: 'cardcvv',
                Message: validationMessages.securityCodeFormat(),
            });
            isValid = false;
        }
    } else {
        const cvv = bpsilentOptions.cardcvv;
        if (cvv && !/^(\s*|[0-9]{3}|[0-9]{4})$/.test(cvv)) {
            errors.push({
                Field: 'cardcvv',
                Message: validationMessages.securityCodeFormat(),
            });
            isValid = false;
        }
    }

    const cardType = bpsilentOptions.cardtype;
    if (
        cardType &&
        !(
            cardType.toLowerCase() === 'creditcard' ||
            cardType.toLowerCase() === 'debitcard'
        )
    ) {
        errors.push({
            Field: 'cardtype',
            Message: validationMessages.cardTypeFormat(),
        });
        isValid = false;
    }

    if (!isValid) {
        bpsilentOptions.onInvalid(errors);
    }

    return isValid;
}

function bpSop_validateCardFormat(cardNumber: string): boolean {
    const sanitizedCardNumber = unescape(cardNumber);
    const checkDigit = parseInt(
        sanitizedCardNumber.substring(
            sanitizedCardNumber.length - 1,
            sanitizedCardNumber.length
        )
    );
    const partialNumber = sanitizedCardNumber.substring(
        0,
        sanitizedCardNumber.length - 1
    );
    return bpSop_calculateMod10(partialNumber) === checkDigit;
}

function bpSop_calculateMod10(e: string): number {
    let sum = 0;
    for (let i = 0; i < e.length; i++) {
        sum += parseInt(e.substring(i, i + 1));
    }
    const mod10Values = [0, 1, 2, 3, 4, -4, -3, -2, -1, 0];
    for (let i = e.length - 1; i >= 0; i -= 2) {
        const digit = parseInt(e.substring(i, i + 1));
        const mod10Value = mod10Values[digit];
        sum += mod10Value;
    }
    let mod = sum % 10;
    mod = 10 - mod;
    if (mod === 10) {
        mod = 0;
    }
    return mod;
}

interface ValidationMessages {
    missingAccessToken(): string;
    invalidFormat(): string;
    mandatory(): string;
    holderFormat(): string;
    numberFormat(): string;
    numberValidity(): string;
    expirationFormat(): string;
    securityCodeFormat(): string;
    cardTypeFormat(): string;
}

const validationMessages: ValidationMessages = {
    missingAccessToken() {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'missing';
            case 'ES':
                return 'ausente';
            default:
                return 'ausente';
        }
    },
    invalidFormat() {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'invalid format';
            case 'ES':
                return 'formato inválido';
            default:
                return 'formato inválido';
        }
    },
    mandatory: function () {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'is mandatory';
            case 'ES':
                return 'es obligatorio';
            default:
                return 'é obrigatório';
        }
    },
    holderFormat: function () {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'should contain a maximum of 64 alphanumeric characters';
            case 'ES':
                return 'debe contener un máximo de 64 caracteres alfanuméricos';
            default:
                return 'deve conter no máximo 64 caracteres alfanuméricos';
        }
    },
    numberFormat: function () {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'should contain a maximum of 19 numeric characters';
            case 'ES':
                return 'debe contener un máximo de 19 caracteres numéricos';
            default:
                return 'deve conter no máximo 64 caracteres alfanuméricos';
        }
    },
    numberValidity: function () {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'must contain a valid card number';
            case 'ES':
                return 'debe contener un número de tarjeta válida';
            default:
                return 'deve conter um número de cartão válido';
        }
    },
    expirationFormat: function () {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'must be valid and respect the format MM/yyyy';
            case 'ES':
                return 'debe ser válido y respetar el formato MM/aaaa';
            default:
                return 'deve ser válido e respeitar o formato MM/aaaa';
        }
    },
    securityCodeFormat: function () {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'must contain 3 or 4 numeric characters';
            case 'ES':
                return 'debe contener 3 o 4 caracteres numéricos';
            default:
                return 'deve conter 3 ou 4 caracteres numéricos';
        }
    },
    cardTypeFormat: function () {
        switch (bpsilentOptions.language) {
            case 'EN':
                return 'must be valid. Please inform CreditCard or DebitCard';
            case 'ES':
                return 'debe ser válido. Por favor informe CreditCard o DebitCard';
            default:
                return 'deve ser válido. Favor informar CreditCard ou DebitCard';
        }
    },
};

function bpSop_CustomTrim(e: string): string {
    try {
        return e.trim();
    } catch (err) {
        let i = 0;
        for (; i < e.length && e[i] === ' '; ) i++;
        return e.substring(i, e.length);
    }
}

export default bpSop_silentOrderPost;
