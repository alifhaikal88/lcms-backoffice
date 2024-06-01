import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {PaymentBudget} from "@app/shared/models/payment-budget.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";
import {WithdrawalSource} from "@app/shared/models/withdrawal-source.enum";
import {WithdrawalStatus} from "@app/shared/models/withdrawal-status.enum";
import {WithdrawalCategory} from "@app/shared/models/withdrawal-category.enum";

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
