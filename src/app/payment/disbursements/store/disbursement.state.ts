import {
    Disbursement,
    DisbursementResult,
    initDisbursement,
    initDisbursementResult,
} from "@app/shared/models/disbursement.model";
import {initVouchers, Voucher} from "@app/shared/models/voucher.model";
import {DisbursementItem, initDisbursementItems} from "@app/shared/models/disbursement-item.model";
import {initSequenceGenerators, SequenceGenerator} from "@app/shared/models/sequence-generator.model";

export interface DisbursementState {
    disbursementResult: DisbursementResult;
    disbursement: Disbursement;
    disbursementItems: DisbursementItem[];
    undisbursedVouchers: Voucher[];
    sequenceGenerators: SequenceGenerator[];
}

export const initState: DisbursementState = {
    disbursementResult: initDisbursementResult,
    disbursement: initDisbursement,
    disbursementItems: initDisbursementItems,
    undisbursedVouchers: initVouchers,
    sequenceGenerators: initSequenceGenerators,
}
