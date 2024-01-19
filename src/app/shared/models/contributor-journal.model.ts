import {Staff} from '@app/shared/models/staff.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {Record} from '@app/shared/models/record.model';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {ContributorJournalType} from '@app/shared/models/work-order-type.enum';
import {ContributorJournalPriority} from '@app/shared/models/work-order-priority.enum';
import {Venue} from "@app/shared/models/venue.model";

export interface ContributorJournal extends FlowObject {
    id?: number;
    referenceNo: string;
    sourceNo: string;
    description: string;
    remarks: string;
    endDate: Date;
    requester: Staff;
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
    id: 0,
    description: null,
    title: null,
    remarks: null,
    referenceNo: null,
    sourceNo: null,
    startDate: null,
    endDate: null,
    requester: null,
    orderPriority: ContributorJournalPriority.LOW,
    orderType: ContributorJournalType.PREVENTIVE
};

export const initContributorJournals: ContributorJournal[] = [];

export const initContributorJournalTaskSummary: ContributorJournalTaskSummary = {
    id: null,
    taskId: null,
    taskName: null,
    assignee: null,
    referenceNo: null,
    sourceNo: null,
    description: null,
    title: null,
    document: initContributorJournal,
};
