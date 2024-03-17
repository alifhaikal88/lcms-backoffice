import {Withdrawal} from "@app/shared/models/withdrawal.model";


export interface WithdrawalAmendmentTaskStarter {
    remarks: string;
    withdrawal: Withdrawal;
}

export const initWithdrawalAmendmentDrafter: WithdrawalAmendmentTaskStarter = {
    remarks: "", withdrawal: undefined
};

