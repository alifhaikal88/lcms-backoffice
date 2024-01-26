import {Staff} from '@app/shared/models/staff.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";

export interface ContributorJournal extends FlowObject {
    id?: number;
    referenceNo: string;
    sourceNo: string;
    description: string;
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
    title: string;
}

export interface ContributorJournalTaskSummaryResult {
    totalSize: number;
    data: ContributorJournalTaskSummary[];
}

export const initStateContributorJournalResult: ContributorJournalResult = {
    data: [], totalSize: 0
};

export const initStateContributorJournalTaskResult: ContributorJournalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initStateContributorJournalRecordResult: ContributorJournalRecordSummaryResult = {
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
    id: null,
    taskId: "",
    taskName: "",
    assignee: "",
    referenceNo: "",
    sourceNo: "",
    description: "",
    title: "",
    document: initContributorJournal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
