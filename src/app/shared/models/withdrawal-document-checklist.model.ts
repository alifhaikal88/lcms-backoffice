import {MetaObject} from '@app/shared/models/meta-object.model';
import {WithdrawalChecklistRequirement} from "@app/shared/models/withdrawal-checklist-requirement.enum";

export interface WithdrawalDocumentChecklist extends MetaObject {
    title: string;
    description: string;
    attached: boolean;
    checklistRequirement:WithdrawalChecklistRequirement;
}

export interface WithdrawalDocumentChecklistResult {
    data: WithdrawalDocumentChecklist[];
    totalSize: number;
    page: number;
}

export const initWithdrawalDocumentChecklist: WithdrawalDocumentChecklist = {
    checklistRequirement: undefined,
    attached: false, description: "", title: ""
};

export const initWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[] = [];

export const initWithdrawalDocumentChecklistResult: WithdrawalDocumentChecklistResult = {
    data: [], totalSize: 0, page: 0
};
