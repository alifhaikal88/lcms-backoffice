import {
    initPartnerGarnishment,
    initPartnerGarnishmentRecordResult,
    initPartnerGarnishmentResult,
    initPartnerGarnishments,
    initPartnerGarnishmentTaskResult,
    initPartnerGarnishmentTaskSummary,
    PartnerGarnishment,
    PartnerGarnishmentRecordSummaryResult,
    PartnerGarnishmentResult,
    PartnerGarnishmentTaskSummary,
    PartnerGarnishmentTaskSummaryResult
} from '@app/shared/models/partner-garnishment.model';
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";
import {
    initPartnerGarnishmentDocuments,
    PartnerGarnishmentDocument
} from "@app/shared/models/partner-garnishment-document.model";
import {
    initPartnerGarnishmentTransactions,
    PartnerGarnishmentTransaction
} from "@app/shared/models/partner-garnishment-transaction.model";

export interface PartnerGarnishmentState {
    partnerGarnishmentTaskCount: TaskCount;
    partnerGarnishmentTaskResult: PartnerGarnishmentTaskSummaryResult;
    partnerGarnishmentTask: PartnerGarnishmentTaskSummary;
    partnerGarnishmentRecordResult: PartnerGarnishmentRecordSummaryResult;
    partnerGarnishmentResult: PartnerGarnishmentResult;
    partnerGarnishment: PartnerGarnishment;
    partnerGarnishments: PartnerGarnishment[],
    partnerGarnishmentTransactions: PartnerGarnishmentTransaction[];
    partnerGarnishmentDocuments: PartnerGarnishmentDocument[];
}

export const initState: PartnerGarnishmentState = {
    partnerGarnishmentTaskCount: initTaskCount,
    partnerGarnishmentTaskResult: initPartnerGarnishmentTaskResult,
    partnerGarnishmentTask: initPartnerGarnishmentTaskSummary,
    partnerGarnishmentRecordResult: initPartnerGarnishmentRecordResult,
    partnerGarnishmentResult: initPartnerGarnishmentResult,
    partnerGarnishment: initPartnerGarnishment,
    partnerGarnishments: initPartnerGarnishments,
    partnerGarnishmentTransactions: initPartnerGarnishmentTransactions,
    partnerGarnishmentDocuments: initPartnerGarnishmentDocuments,
};
