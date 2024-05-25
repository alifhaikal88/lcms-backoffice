import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Voucher} from "@app/shared/models/voucher.model";


export interface GazetteDeclarationTaskStarter {
    description: string;
    declarationDate: Date;
    accounts: ContributorAccount[];
    vouchers: Voucher[];
}


export const initGazetteDeclarationTaskStarter: GazetteDeclarationTaskStarter = {
    declarationDate: undefined,
    accounts: [], vouchers: [],
    description: ""
};

