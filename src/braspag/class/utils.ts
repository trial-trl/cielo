import axios, {
    AxiosRequestConfig,
    AxiosResponse,
    AxiosError,
    AxiosInstance,
    CreateAxiosDefaults,
} from 'axios';
import camelcaseKeys from 'camelcase-keys';
import { TransactionInterface } from '../interface/transaction.interface';

export class Utils {
    constructor(private transactionParams: TransactionInterface) {}

    private createAxiosClient(config?: CreateAxiosDefaults) {
        const client = axios.create({
            responseEncoding: 'utf-8',
            headers: {
                'Content-Type': 'application/json',
                ...config?.headers,
            },
            ...config,
        });
        client.interceptors.response.use(
            (response: AxiosResponse) => {
                const responseData = response.data;
                const camelcasedData = camelcaseKeys(responseData, {
                    deep: true,
                });
                response.data = {
                    statusCode: response.status || 0,
                    statusMessage: response.statusText || '',
                    data: camelcasedData,
                };
                return response;
            },
            (error: AxiosError<any>) => {
                if (error.response) {
                    const response = error.response.data;
                    const httpResponse: IHttpResponse = {
                        statusCode: error.response.status || 0,
                        statusMessage: error.response.statusText || '',
                        data: camelcaseKeys(response, { deep: true }),
                    };
                    throw this.parseHttpRequestError(
                        error.request.data,
                        httpResponse,
                        response
                    );
                } else if (error.request) {
                    throw error.request;
                } else {
                    throw error.message;
                }
            }
        );
        return client;
    }

    public authClient() {
        return this.createAxiosClient({
            auth: {
                username: this.transactionParams.clientId,
                password: this.transactionParams.clientSecret,
            },
            baseURL: `https://${this.transactionParams.hostnameAuth}`,
        });
    }

    public splitClient(accessToken: string) {
        return this.createAxiosClient({
            baseURL: `https://${this.transactionParams.hostnameSplit}`,
            headers: {
                Authorization: 'Bearer ' + accessToken,
            },
        });
    }

    public transactionClient(accessToken: string) {
        return this.createAxiosClient({
            baseURL: `https://${this.transactionParams.hostnameTransaction}`,
            headers: {
                Authorization: 'Bearer ' + accessToken,
            },
        });
    }

    public get<T>(
        client: AxiosInstance,
        path: string,
        config?: AxiosRequestConfig
    ): Promise<T> {
        return client.get<any, T>(path, config);
    }

    public post<T, U = any>(
        client: AxiosInstance,
        path: string,
        data?: U,
        config?: AxiosRequestConfig
    ): Promise<T> {
        return client.post<U, T>(path, this.normalizeData(data), config);
    }

    public put<T, U = any>(
        client: AxiosInstance,
        path: string,
        data?: U,
        config?: AxiosRequestConfig
    ): Promise<T> {
        return client.put<U, T>(path, this.normalizeData(data), config);
    }

    private parseHttpRequestError(
        data: any,
        responseHttp: any,
        responseCielo: any
    ): IHttpRequestReject {
        responseHttp.Code =
            (Array.isArray(responseCielo) &&
                responseCielo[0] &&
                responseCielo[0].Code) ||
            '';
        responseHttp.Message =
            (Array.isArray(responseCielo) &&
                responseCielo[0] &&
                responseCielo[0].Message) ||
            '';
        return {
            statusCode: responseHttp.statusCode || '',
            request: JSON.stringify(data).toString(),
            response: responseHttp,
        } as IHttpRequestReject;
    }

    private normalizeData(data: any) {
        return JSON.stringify(data)
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    }

    public request<T, U = any>(
        client: AxiosInstance,
        config: AxiosRequestConfig
    ): Promise<T> {
        return client.request<U, T>({
            ...config,
            data: config.data ? this.normalizeData(config.data) : undefined,
        });
    }
}

export interface IHttpRequestReject {
    statusCode: string;
    request: string;
    response: any;
}

/**
 * Interface com dados que serão retornados em todas as requisições
 */
export interface IHttpResponse {
    statusCode: number;
    statusMessage: string;
    data?: any;
}
