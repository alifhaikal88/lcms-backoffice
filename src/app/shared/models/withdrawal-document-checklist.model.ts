import {MetaObject} from '@app/shared/models/meta-object.model';

export interface WithdrawalDocumentChecklist extends MetaObject {
    title: string;
    description: string;
    attached: boolean;
}

export interface WithdrawalDocumentChecklistResult {
    data: WithdrawalDocumentChecklist[];
    totalSize: number;
    page: number;
}

export const initWithdrawalDocumentChecklist: WithdrawalDocumentChecklist = {
    attached: false, description: "", title: ""
};

export const initWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[] = [];

export const initWithdrawalDocumentChecklistResult: WithdrawalDocumentChecklistResult = {
    data: [], totalSize: 0, page: 0
};
