import { TransactionInterface } from '../interface/transaction.interface';
import { GetOAuth2TokenResponseModel } from '../models/auth/oauth2-token.response.model';
import { Utils } from './utils';

export class Auth {
    private util: Utils;

    constructor(transactionParams: TransactionInterface) {
        this.util = new Utils(transactionParams);
    }

    public getOauth2Token(): Promise<GetOAuth2TokenResponseModel> {
        return this.util.post<GetOAuth2TokenResponseModel>(
            this.util.authClient(),
            '/oauth2/token',
            'grant_type=client_credentials'
        );
    }
}
