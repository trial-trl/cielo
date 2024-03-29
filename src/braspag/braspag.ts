import { TransactionInterface } from './interface/transaction.interface';
import { Auth } from './class/auth';
import { SilentOrderPost } from './class/sop';
import { CieloConstructor } from '../cielo';

export interface BraspagConstructor extends CieloConstructor {
    clientId: string;
    clientSecret: string;
    debug?: boolean;
    sandbox?: boolean;
}

export class Braspag {
    private clientId: string;
    private clientSecret: string;
    private merchantId: string;
    private merchantKey: string;
    private debug: boolean;
    private sandbox: boolean;
    private requestId?: string | undefined;

    public auth: Auth;
    public silentOrderPost: SilentOrderPost;

    constructor(constructor: BraspagConstructor) {
        this.clientId = constructor.clientId;
        this.clientSecret = constructor.clientSecret;
        this.merchantId = constructor.merchantId;
        this.merchantKey = constructor.merchantKey;
        this.debug = constructor.debug || false;
        this.sandbox = constructor.sandbox || false;
        this.requestId = constructor.requestId || undefined;

        const [hostnameAuth, hostnameSplit, hostnameTransaction] =
            this.getHostnames(this.sandbox);
        const transactionInterface: TransactionInterface = {
            hostnameAuth,
            hostnameSplit,
            hostnameTransaction,
            clientId: this.clientId,
            clientSecret: this.clientSecret,
            merchantId: this.merchantId,
            merchantKey: this.merchantKey,
            requestId: this.requestId,
        };

        this.auth = new Auth(transactionInterface);
        this.silentOrderPost = new SilentOrderPost(
            transactionInterface,
            this.auth
        );
    }

    private getHostnames(sandbox: boolean): Array<string> {
        if (sandbox) {
            return [
                'authsandbox.braspag.com.br',
                'splitsandbox.braspag.com.br',
                'transactionsandbox.pagador.com.br',
            ];
        } else {
            return [
                'auth.braspag.com.br',
                'split.braspag.com.br',
                'transaction.pagador.com.br',
            ];
        }
    }
}
