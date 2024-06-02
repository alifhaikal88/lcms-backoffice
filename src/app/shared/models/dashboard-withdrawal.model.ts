import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";
import {WithdrawalStatus} from "@app/shared/models/withdrawal-status.enum";

export interface DashboardWithdrawal {
    uuid: string;
    taskId: string;
    withdrawalNo: string;
    militaryId: string;
    withdrawalType: WithdrawalType;
    withdrawalStatus: WithdrawalStatus;
}

export const initDashboardWithdrawal: DashboardWithdrawal = {
    militaryId: "", taskId: "", uuid: "", withdrawalNo: "", withdrawalStatus: undefined, withdrawalType: undefined
};

export const initDashboardWithdrawals: DashboardWithdrawal[] = [];
