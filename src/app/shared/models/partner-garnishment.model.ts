import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Partner} from "@app/shared/models/partner.model";
import {Payment} from "@app/shared/models/payment.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface PartnerGarnishment extends Payment {
    partner: Partner;
}

export interface PartnerGarnishmentResult {
    totalSize: number;
    data: PartnerGarnishment[];
}

export interface PartnerGarnishmentRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface PartnerGarnishmentSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface PartnerGarnishmentSearchSummaryResult {
    totalSize: number;
    data: PartnerGarnishmentSearchSummary[];
}

export interface PartnerGarnishmentRecordSummaryResult {
    totalSize: number;
    data: PartnerGarnishmentRecordSummary[];
}

export interface PartnerGarnishmentTaskSummary extends Task {
    document: PartnerGarnishment;
    referenceNo: string;
    description: string;
    partner: Partner;
    account: ContributorAccount;
    totalAmount: number;
}

export interface PartnerGarnishmentTaskSummaryResult {
    totalSize: number;
    data: PartnerGarnishmentTaskSummary[];
}

export const initPartnerGarnishmentResult: PartnerGarnishmentResult = {
    data: [], totalSize: 0
};

export const initPartnerGarnishmentTaskResult: PartnerGarnishmentTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initPartnerGarnishmentRecordResult: PartnerGarnishmentRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initPartnerGarnishment: PartnerGarnishment = {
    paymentCategory: undefined,
    registeredDate: undefined,
    paymentType: undefined,
    partner: undefined,
    totalAmount: 0,
    uuid: "",
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    sourceNo: ""
};

export const initPartnerGarnishments: PartnerGarnishment[] = [];

export const initPartnerGarnishmentTaskSummary: PartnerGarnishmentTaskSummary = {
    account: undefined,
    totalAmount: 0,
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
    document: initPartnerGarnishment,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    partner: undefined
};
