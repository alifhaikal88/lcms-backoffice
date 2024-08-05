import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {Contribution, ContributionResult} from "@app/shared/models/contribution.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ContributionChannel, ContributionChannelResult} from "@app/shared/models/contribution-channel.model";
import {ContributionChannelProcessorDrafter} from "@app/shared/models/contribution-channel-processor-drafter.model";
import {ContributionChannelProcessorLog} from "@app/shared/models/contribution-channel-processor-log.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {
    ContributionVerification,
    ContributionVerificationRecordSummary,
    ContributionVerificationRecordSummaryResult,
    ContributionVerificationResult,
    ContributionVerificationTaskSummary,
    ContributionVerificationTaskSummaryResult
} from "@app/shared/models/contribution-verification.model";
import {ContributionVerificationTaskStarter} from "@app/shared/models/contribution-verification-task-starter.model";
import {
    ContributionRejection,
    ContributionRejectionRecordSummary,
    ContributionRejectionRecordSummaryResult,
    ContributionRejectionResult,
    ContributionRejectionTaskSummary,
    ContributionRejectionTaskSummaryResult
} from "@app/shared/models/contribution-rejection.model";
import {ContributionRejectionTaskStarter} from "@app/shared/models/contribution-rejection-task-starter.model";
import {ContributionVerificationTransaction} from "@app/shared/models/contribution-verification-transaction.model";
import {ContributionRejectionTransaction} from "@app/shared/models/contribution-rejection-transaction.model";
import {ContributionRejectionItem} from "@app/shared/models/contribution-rejection-item.model";
import {
    ContributionChannelProcessorTransaction
} from "@app/shared/models/contribution-channel-processor-transaction.model";
import {ContributionChannelProcessorSummary} from "@app/shared/models/contribution-channel-processor-summary.model";
import {
    ContributionChannelProcessor,
    ContributionChannelProcessorRecordSummary,
    ContributionChannelProcessorRecordSummaryResult,
    ContributionChannelProcessorResult,
    ContributionChannelProcessorTaskSummary,
    ContributionChannelProcessorTaskSummaryResult
} from "@app/shared/models/contribution-channel-processor.model";
import {
    ContributionChannelProcessorTaskStarter
} from "@app/shared/models/contribution-channel-processor-task-starter.model";
import {TaskCount} from "@app/shared/models/task-count.model";

@Injectable()
export class DepositService {

    private ENDPOINT_API = `${environment.endpoint}/api/deposit`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // CONTRIBUTION CHANNEL
    // ============================================================================================

    findPagedContributionChannels(filter: string, limit: number, page: number): Observable<ContributionChannelResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contribution-channels?filter=${filter}&limit=${limit}&page=${page}`);
        return this.http.get<ContributionChannelResult>(url);
    }

    lookupContributionChannels(filter: string): Observable<ContributionChannel[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contribution-channels/lookup?filter=${filter}`);
        return this.http.get<ContributionChannel[]>(url);
    }

    findContributionChannelById(id: number): Observable<ContributionChannel> {
        const url = `${this.ENDPOINT_API}/contribution-channels/${id}`;
        return this.http.get<ContributionChannel>(url);
    }

    saveContributionChannel(channel: ContributionChannel): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channels`;
        return this.http.post<ApplicationSuccess>(url, channel);
    }

    updateContributionChannel(channel: ContributionChannel): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channels/${channel.id}`;
        return this.http.put<ApplicationSuccess>(url, channel);
    }

    // ============================================================================================
    // CONTRIBUTION CHANNEL PROCESSOR
    // ============================================================================================


    findContributionChannelProcessorByReferenceNo(referenceNo: string): Observable<ContributionChannelProcessor> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/${referenceNo}`;
        return this.http.get<ContributionChannelProcessor>(url);
    }

    findAssignedContributionChannelProcessors(filter: string, limit: number, page: number): Observable<ContributionChannelProcessorTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionChannelProcessorTaskSummaryResult>(url);
    }

    findPooledContributionChannelProcessors(filter: string, limit: number, page: number): Observable<ContributionChannelProcessorTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionChannelProcessorTaskSummaryResult>(url);
    }

    findArchivedContributionChannelProcessors(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<ContributionChannelProcessorRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/archived-records?filter=${filter}`;
        url += limit ? `&limit=` + limit : `&limit=1`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ContributionChannelProcessorRecordSummaryResult>(url);
    }

    findContributionChannelProcessorTaskByTaskId(taskId: string): Observable<ContributionChannelProcessorTaskSummary> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ContributionChannelProcessorTaskSummary>(url);
    }

    findContributionChannelProcessorRecordByRecordId(recordId: string): Observable<ContributionChannelProcessorRecordSummary> {
        return this.http.get<ContributionChannelProcessorRecordSummary>(
            this.ENDPOINT_API + '/contribution-channel-processors/view-record/' + recordId
        );
    }

    // findPagedContributionChannelProcessors(filter: string, limit:number, page: number): Observable<ContributionChannelProcessorResult> {
    //     const url = `${this.ENDPOINT_API}/contribution-channel-processors/contributionChannelProcessors?filter=${filter}&limit=${limit}&page=${page}`;
    //     return this.http.get<ContributionChannelProcessorResult>(url);
    // }

    startContributionChannelProcessorTask(starter: ContributionChannelProcessorTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeContributionChannelProcessorTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributionChannelProcessorTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributionChannelProcessorTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/claim-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    removeContributionChannelProcessorTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateContributionChannelProcessor(revision: ContributionChannelProcessor): Observable<ContributionChannelProcessor> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/${revision.referenceNo}`;
        return this.http.put<ContributionChannelProcessor>(url, revision);
    }

    queryContributionChannelProcessorTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countContributionChannelProcessorTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/contribution-channel-processors/task-count`;
        return this.http.get<TaskCount>(url);
    }


    //  transaction
    // findContributionChannelProcessorTransactions(processor: ContributionChannelProcessor): Observable<ContributionChannelProcessorTransaction[]> {
    //     const url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.referenceNo}/contribution-processor-transactions`;
    //     return this.http.get<ContributionChannelProcessorTransaction[]>(url);
    // }
    //
    // addContributionChannelProcessorTransaction(processor: ContributionChannelProcessor, transaction: ContributionChannelProcessorTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.referenceNo}/contribution-processor-transactions`;
    //     return this.http.post<ApplicationSuccess>(url, transaction);
    // }
    //
    // updateContributionChannelProcessorTransaction(processor: ContributionChannelProcessor, transaction: ContributionChannelProcessorTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.referenceNo}/contribution-processor-transactions/${transaction.id}`;
    //     return this.http.put<ApplicationSuccess>(url, transaction);
    // }
    //
    // deleteContributionChannelProcessorTransaction(processor: ContributionChannelProcessor, transaction: ContributionChannelProcessorTransaction): Observable<ApplicationSuccess> {
    //     const url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.referenceNo}/contribution-processor-transactions/${transaction.id}`;
    //     return this.http.delete<ApplicationSuccess>(url);
    // }
    //

    findRecentContributionChannelProcessors(): Observable<ContributionChannelProcessor[]> {
        let url = `${this.ENDPOINT_API}/recent/all`;
        return this.http.get<ContributionChannelProcessor[]>(url);
    }

    findTodayContributionChannelProcessors(): Observable<ContributionChannelProcessor[]> {
        let url = `${this.ENDPOINT_API}/recent/today`;
        return this.http.get<ContributionChannelProcessor[]>(url);
    }

    findPagedContributionChannelProcessors(filter: string, limit: number, page: number): Observable<ContributionChannelProcessorResult> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionChannelProcessorResult>(url);
    }

    findContributionChannelProcessorByUuid(uuid: string): Observable<ContributionChannelProcessor> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${uuid}`;
        return this.http.get<ContributionChannelProcessor>(url);
    }

    findContributionsByContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<Contribution[]> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/contributions`;
        return this.http.get<Contribution[]>(url);
    }

    // related
    findRejectedContributions(processor: ContributionChannelProcessor): Observable<Contribution[]> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/contributions/rejected`;
        return this.http.get<Contribution[]>(url);
    }

    findContributionsByContributionChannelProcessorSummaries(processor: ContributionChannelProcessor): Observable<ContributionChannelProcessorSummary[]> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/contribution-channel-processor-summaries`;
        return this.http.get<ContributionChannelProcessorSummary[]>(url);
    }

    findContributionsByContributionChannelProcessorTransactions(processor: ContributionChannelProcessor): Observable<ContributionChannelProcessorTransaction[]> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/contribution-channel-processor-transactions`;
        return this.http.get<ContributionChannelProcessorTransaction[]>(url);
    }

    findContributionsByContributionChannelProcessorLogs(processor: ContributionChannelProcessor): Observable<ContributionChannelProcessorLog[]> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/contribution-channel-processor-logs`;
        return this.http.get<ContributionChannelProcessorLog[]>(url);
    }

    // business

    draftContributionChannelProcessor(drafter: ContributionChannelProcessorDrafter): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/draft`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }

    resolveContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/resolve`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    validateContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/validate`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    flipContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/flip`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    recalculateContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/recalculate`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    generateContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/generate`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    scrubContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/scrub`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    flushContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/flush`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    processContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/process`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    // ============================================================================================
    // CONTRIBUTION
    // ============================================================================================

    findPagedContributions(filter: string, limit: number, page: number): Observable<ContributionResult> {
        // todo: fromDate, toDate
        var fromDate = '2024-01-01';
        var toDate = '2024-05-01';
        const url = encodeURI(`${this.ENDPOINT_API}/contributions?filter=${filter}&fromDate=${fromDate}&toDate=${toDate}&limit=${limit}&page=${page}`);
        return this.http.get<ContributionResult>(url);
    }

    findContributionById(id: number): Observable<Contribution> {
        const url = `${this.ENDPOINT_API}/contributions/${id}`;
        return this.http.get<Contribution>(url);
    }

    updateContribution(contribution: Contribution): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contributions/${contribution.id}`;
        return this.http.put<ApplicationSuccess>(url, contribution);
    }

    // ============================================================================================
    // CONTRIBUTION VERIFICATION
    // ============================================================================================

    findContributionVerificationByReferenceNo(referenceNo: string): Observable<ContributionVerification> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${referenceNo}`;
        return this.http.get<ContributionVerification>(url);
    }

    findAssignedContributionVerifications(filter: string, limit: number, page: number): Observable<ContributionVerificationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionVerificationTaskSummaryResult>(url);
    }

    findPooledContributionVerifications(filter: string, limit: number, page: number): Observable<ContributionVerificationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionVerificationTaskSummaryResult>(url);
    }

    findArchivedContributionVerifications(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<ContributionVerificationRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contribution-verifications/archived-records?filter=${filter}`;
        url += limit ? `&limit=` + limit : `&limit=1`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ContributionVerificationRecordSummaryResult>(url);
    }

    findContributionVerificationTaskByTaskId(taskId: string): Observable<ContributionVerificationTaskSummary> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ContributionVerificationTaskSummary>(url);
    }

    findContributionVerificationRecordByRecordId(recordId: string): Observable<ContributionVerificationRecordSummary> {
        return this.http.get<ContributionVerificationRecordSummary>(
            this.ENDPOINT_API + '/contribution-verifications/view-record/' + recordId
        );
    }

    findPagedContributionVerifications(filter: string, limit: number, page: number): Observable<ContributionVerificationResult> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/contributionVerifications?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionVerificationResult>(url);
    }

    startContributionVerificationTask(starter: ContributionVerificationTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeContributionVerificationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributionVerificationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributionVerificationTask(taskIds: string[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/claim-task`;
        return this.http.post<ApplicationSuccess>(url, taskIds);
    }

    removeContributionVerificationTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateContributionVerification(revision: ContributionVerification): Observable<ContributionVerification> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${revision.referenceNo}`;
        return this.http.put<ContributionVerification>(url, revision);
    }

    queryContributionVerificationTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countContributionVerificationTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/task-count`;
        return this.http.get<TaskCount>(url);
    }

    //  transaction
    findContributionVerificationTransactions(verification: ContributionVerification): Observable<ContributionVerificationTransaction[]> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${verification.referenceNo}/contribution-verification-transactions`;
        return this.http.get<ContributionVerificationTransaction[]>(url);
    }

    addContributionVerificationTransaction(verification: ContributionVerification, transaction: ContributionVerificationTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${verification.referenceNo}/contribution-verification-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updateContributionVerificationTransaction(verification: ContributionVerification, transaction: ContributionVerificationTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${verification.referenceNo}/contribution-verification-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deleteContributionVerificationTransaction(verification: ContributionVerification, transaction: ContributionVerificationTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${verification.referenceNo}/contribution-verification-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business


    // testing
    linkContributionVerification(verification: ContributionVerification): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${verification.referenceNo}/link`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    unlinkContributionVerification(verification: ContributionVerification): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${verification.referenceNo}/unlink`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    recalculateContributionVerification(verification: ContributionVerification): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${verification.referenceNo}/recalculate`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    postContributionVerification(verification: ContributionVerification): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-verifications/${verification.referenceNo}/post`;
        return this.http.post<ApplicationSuccess>(url, null);
    }


    // ============================================================================================
    // CONTRIBUTION REJECTION
    // ============================================================================================

    findContributionRejectionByReferenceNo(referenceNo: string): Observable<ContributionRejection> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${referenceNo}`;
        return this.http.get<ContributionRejection>(url);
    }

    findAssignedContributionRejections(filter: string, limit: number, page: number): Observable<ContributionRejectionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/assigned-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionRejectionTaskSummaryResult>(url);
    }

    findPooledContributionRejections(filter: string, limit: number, page: number): Observable<ContributionRejectionTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/pooled-tasks?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionRejectionTaskSummaryResult>(url);
    }

    findArchivedContributionRejections(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number): Observable<ContributionRejectionRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/contribution-rejections/archived-records?filter=${filter}`;
        url += limit ? `&limit=` + limit : `&limit=1`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<ContributionRejectionRecordSummaryResult>(url);
    }

    findContributionRejectionTaskByTaskId(taskId: string): Observable<ContributionRejectionTaskSummary> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/view-task/${taskId}`;
        console.log(url);
        return this.http.get<ContributionRejectionTaskSummary>(url);
    }

    findContributionRejectionRecordByRecordId(recordId: string): Observable<ContributionRejectionRecordSummary> {
        return this.http.get<ContributionRejectionRecordSummary>(
            this.ENDPOINT_API + '/contribution-rejections/view-record/' + recordId
        );
    }

    findPagedContributionRejections(filter: string, limit: number, page: number): Observable<ContributionRejectionResult> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/contributionRejections?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ContributionRejectionResult>(url);
    }

    startContributionRejectionTask(starter: ContributionRejectionTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeContributionRejectionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseContributionRejectionTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/release-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    claimContributionRejectionTask(taskIds: string[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/claim-task`;
        return this.http.post<ApplicationSuccess>(url, taskIds);
    }

    removeContributionRejectionTask(taskId: string, remover: TaskRemover): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/remove-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, remover);
    }

    updateContributionRejection(revision: ContributionRejection): Observable<ContributionRejection> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${revision.referenceNo}`;
        return this.http.put<ContributionRejection>(url, revision);
    }

    queryContributionRejectionTask(taskId: string, task: TaskQuerier): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/query/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, {queryComment: task.queryComment});
    }

    countContributionRejectionTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/task-count`;
        return this.http.get<TaskCount>(url);
    }

    //  item
    findContributionRejectionItems(rejection: ContributionRejection): Observable<ContributionRejectionItem[]> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/contribution-rejection-items`;
        return this.http.get<ContributionRejectionItem[]>(url);
    }

    //  transaction
    findContributionRejectionTransactions(rejection: ContributionRejection): Observable<ContributionRejectionTransaction[]> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/contribution-rejection-transactions`;
        return this.http.get<ContributionRejectionTransaction[]>(url);
    }

    addContributionRejectionTransaction(rejection: ContributionRejection, transaction: ContributionRejectionTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/contribution-rejection-transactions`;
        return this.http.post<ApplicationSuccess>(url, transaction);
    }

    updateContributionRejectionTransaction(rejection: ContributionRejection, transaction: ContributionRejectionTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/contribution-rejection-transactions/${transaction.id}`;
        return this.http.put<ApplicationSuccess>(url, transaction);
    }

    deleteContributionRejectionTransaction(rejection: ContributionRejection, transaction: ContributionRejectionTransaction): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/contribution-rejection-transactions/${transaction.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business


    // testing
    linkContributionRejection(rejection: ContributionRejection): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/link`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    unlinkContributionRejection(rejection: ContributionRejection): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/unlink`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    recalculateContributionRejection(rejection: ContributionRejection): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/recalculate`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    postContributionRejection(rejection: ContributionRejection): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-rejections/${rejection.referenceNo}/post`;
        return this.http.post<ApplicationSuccess>(url, null);
    }


}
