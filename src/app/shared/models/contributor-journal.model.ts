import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {ContributorJournalCategory} from "@app/shared/models/contributor-journal-category.enum";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";

export interface ContributorJournal extends FlowObject {
    month: BusinessMonth;
    year: BusinessYear;
    journalCategory:ContributorJournalCategory;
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
    referenceNo: string;
    description: string;
    month: BusinessMonth;
    year: BusinessYear;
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
    uuid: "",
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    journalCategory: ContributorJournalCategory.CONTRIBUTION,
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

export const initContributorJournals: ContributorJournal[] = [];

export const initContributorJournalTaskSummary: ContributorJournalTaskSummary = {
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
    document: initContributorJournal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    month:undefined,
    year:undefined
};
