import {Staff} from '@app/shared/models/staff.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";

export interface ContributorJournal extends FlowObject {
    remarks: string;
    endDate: Date | null;
    requester: Staff | null;
}

export interface ContributorJournalResult {
    totalSize: number;
    data: ContributorJournal[];
}

export interface ContributorJournalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributorJournalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributorJournalSearchSummaryResult {
    totalSize: number;
    data: ContributorJournalSearchSummary[];
}

export interface ContributorJournalRecordSummaryResult {
    totalSize: number;
    data: ContributorJournalRecordSummary[];
}

export interface ContributorJournalTaskSummary extends Task {
    document: ContributorJournal;
    description: string;
    armyNo:string;
    name:string;
}

export interface ContributorJournalTaskSummaryResult {
    totalSize: number;
    data: ContributorJournalTaskSummary[];
}

export const initContributorJournalResult: ContributorJournalResult = {
    data: [], totalSize: 0
};

export const initContributorJournalTaskResult: ContributorJournalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorJournalRecordResult: ContributorJournalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorJournal: ContributorJournal = {
    description: "",
    endDate: null,
    referenceNo: "",
    remarks: "",
    requester: null,
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initContributorJournals: ContributorJournal[] = [];

export const initContributorJournalTaskSummary: ContributorJournalTaskSummary = {
    cancelComment: "",
    candidate: "",
    createdDate: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    removeComment: "",
    id: null,
    taskId: "",
    taskName: "",
    assignee: "",
    referenceNo: "",
    sourceNo: "",
    description: "",
    document: initContributorJournal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    armyNo:"",
    name:""
};
