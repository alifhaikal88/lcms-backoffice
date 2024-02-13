import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from "@app/environments/environment";
import {Contribution, ContributionResult} from "@app/shared/models/contribution.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ContributionChannel, ContributionChannelResult} from "@app/shared/models/contribution-channel.model";
import {
    ContributionChannelProcessor,
    ContributionChannelProcessorResult
} from "@app/shared/models/contribution-channel-processor.model";

@Injectable()
export class DepositService {

    private ENDPOINT_API = `${environment.endpoint}/api/deposit`;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // CONTRIBUTION CHANNEL
    // ============================================================================================

    findPagedContributionChannels(filter: string, page: number): Observable<ContributionChannelResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/contribution-channels?filter=${filter}&page=${page}`);
        return this.http.get<ContributionChannelResult>(url);
    }

    findContributionChannelById(id: number): Observable<ContributionChannel> {
        const url = `${this.ENDPOINT_API}/contribution-channels/${id}`;
        return this.http.get<ContributionChannel>(url);
    }

    updateContributionChannel(contributionChannel: ContributionChannel): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/contribution-channels/${contributionChannel.id}`;
        return this.http.put<ApplicationSuccess>(url, contributionChannel);
    }

    // ============================================================================================
    // CONTRIBUTION CHANNEL PROCESSOR
    // ============================================================================================

    // processorFile(channelType: ChannelTextFileType, file: any): Observable<ContributionChannelProcessorResponse> {
    //     const formData = new FormData();
    //     formData.append('file', file);
    //     formData.append('channelTextFileType', ChannelTextFileType[channelType]);
    //     const url = `${this.CONTRIBUTION_API}/processor`;
    //     return this.http.post(url, formData);
    // }

    findRecentContributionChannelProcessors(): Observable<ContributionChannelProcessor[]> {
        let url = `${this.ENDPOINT_API}/recent/all`;
        return this.http.get<ContributionChannelProcessor[]>(url);
    }

    findTodayContributionChannelProcessors(): Observable<ContributionChannelProcessor[]> {
        let url = `${this.ENDPOINT_API}/recent/today`;
        return this.http.get<ContributionChannelProcessor[]>(url);
    }

    findContributionChannelProcessors(filter: string, channel: ContributionChannel, page: number): Observable<ContributionChannelProcessorResult> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors?filter=${filter}&channelCode=${channel.code}&page=${page}`;
        return this.http.get<ContributionChannelProcessorResult>(url);
    }

    findContributionChannelProcessorByBatchNo(batchNo: string): Observable<ContributionChannelProcessor> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${batchNo}`;
        return this.http.get<ContributionChannelProcessor>(url);
    }

    findContributionsByContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<Contribution[]> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.batchNo}/contributions`;
        return this.http.get<Contribution[]>(url);
    }

    scrubContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.batchNo}/scrub`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    flushContributionChannelProcessor(processor: ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.batchNo}/flush`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    // ============================================================================================
    // CONTRIBUTION
    // ============================================================================================

    findPagedContributions(filter: string, page: number): Observable<ContributionResult> {
        // todo: fromDate, toDate
        var fromDate = '2024-01-01';
        var toDate = '2024-05-01';
        const url = encodeURI(`${this.ENDPOINT_API}/contributions?filter=${filter}&fromDate=${fromDate}&toDate=${toDate}&page=${page}`);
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
}
