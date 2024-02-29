import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorRevisionType} from "@app/shared/models/contributor-revision-type.enum";
import {MetaObject} from "@app/shared/models/meta-object.model";

export interface ContributorRevisionItem extends MetaObject {
    contributor: Contributor | null;
    revisionType: ContributorRevisionType;
}

export interface ContributorRevisionItemResult {
    totalSize: number;
    data: ContributorRevisionItem[];
}

export interface ContributorRevisionItemRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributorRevisionItemSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributorRevisionItemSearchSummaryResult {
    totalSize: number;
    data: ContributorRevisionItemSearchSummary[];
}

export interface ContributorRevisionItemRecordSummaryResult {
    totalSize: number;
    data: ContributorRevisionItemRecordSummary[];
}

export const initContributorRevisionItemResult: ContributorRevisionItemResult = {
    data: [], totalSize: 0
};

export const initContributorRevisionItem: ContributorRevisionItem = {
    contributor: undefined, revisionType: undefined
};

export const initContributorRevisionItems: ContributorRevisionItem[] = [];
