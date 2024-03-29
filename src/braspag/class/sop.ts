import { TransactionInterface } from '../interface/transaction.interface';
import { GetOAuth2TokenResponseModel } from '../models/auth/oauth2-token.response.model';
import bpSop_silentOrderPost, { SilentOrderOptions } from '../sop';
import { Auth } from './auth';
import { Utils } from './utils';

export class SilentOrderPost {
    private util: Utils;

    constructor(transactionParams: TransactionInterface, private auth: Auth) {
        this.util = new Utils(transactionParams);
    }

    public async accessToken(): Promise<GetOAuth2TokenResponseModel> {
        const { accessToken: oauth2Token } = await this.auth.getOauth2Token();

        return this.util.post<GetOAuth2TokenResponseModel>(
            this.util.transactionClient(oauth2Token),
            '/post/api/public/v2/accesstoken'
        );
    }

    public async post(options: Partial<SilentOrderOptions>) {
        return await bpSop_silentOrderPost(options);
    }
}
