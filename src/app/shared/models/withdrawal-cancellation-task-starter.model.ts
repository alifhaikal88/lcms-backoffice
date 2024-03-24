import {Withdrawal} from "@app/shared/models/withdrawal.model";


export interface WithdrawalCancellationTaskStarter {
    remarks: string;
    withdrawal: Withdrawal;
}

export const initWithdrawalCancellationDrafter: WithdrawalCancellationTaskStarter = {
    remarks: "", withdrawal: undefined
};

