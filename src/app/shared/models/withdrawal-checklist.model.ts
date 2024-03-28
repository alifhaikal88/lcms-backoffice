import {MetaObject} from '@app/shared/models/meta-object.model';
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";
import {WithdrawalChecklistRequirement} from "@app/shared/models/withdrawal-checklist-requirement.enum";

export interface WithdrawalChecklist extends MetaObject {
    title: string;
    description: string;
    withdrawalType:WithdrawalType;
    checklistRequirement:WithdrawalChecklistRequirement;
}

export interface WithdrawalChecklistResult {
    data: WithdrawalChecklist[];
    totalSize: number;
    page: number;
}

export const initWithdrawalChecklist: WithdrawalChecklist = {
    checklistRequirement: undefined,
    description: "", title: "", withdrawalType: undefined
};

export const initWithdrawalChecklists: WithdrawalChecklist[] = [];

export const initWithdrawalChecklistResult: WithdrawalChecklistResult = {
    data: [], totalSize: 0, page: 0
};
