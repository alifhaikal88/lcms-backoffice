import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {ContributorAccountJournalCategory} from "@app/shared/models/contributor-account-journal-category.enum";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";

export interface ContributorAccountJournal extends FlowObject {
    month: BusinessMonth;
    year: BusinessYear;
    journalCategory:ContributorAccountJournalCategory;
}

export interface ContributorAccountJournalResult {
    totalSize: number;
    data: ContributorAccountJournal[];
}

export interface ContributorAccountJournalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributorAccountJournalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributorAccountJournalSearchSummaryResult {
    totalSize: number;
    data: ContributorAccountJournalSearchSummary[];
}

export interface ContributorAccountJournalRecordSummaryResult {
    totalSize: number;
    data: ContributorAccountJournalRecordSummary[];
}

export interface ContributorAccountJournalTaskSummary extends Task {
    document: ContributorAccountJournal;
    referenceNo: string;
    description: string;
    month: BusinessMonth;
    year: BusinessYear;
}

export interface ContributorAccountJournalTaskSummaryResult {
    totalSize: number;
    data: ContributorAccountJournalTaskSummary[];
}

export const initContributorAccountJournalResult: ContributorAccountJournalResult = {
    data: [], totalSize: 0
};

export const initContributorAccountJournalTaskResult: ContributorAccountJournalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorAccountJournalRecordResult: ContributorAccountJournalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorAccountJournal: ContributorAccountJournal = {
    uuid: "",
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    journalCategory: ContributorAccountJournalCategory.CONTRIBUTION,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    month: undefined,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    sourceNo: "",
    year:undefined
};

export const initContributorAccountJournals: ContributorAccountJournal[] = [];

export const initContributorAccountJournalTaskSummary: ContributorAccountJournalTaskSummary = {
    uuid: "",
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
    document: initContributorAccountJournal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    month:undefined,
    year:undefined
};
