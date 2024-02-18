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
import {ContributionChannelProcessorDrafter} from "@app/shared/models/contribution-channel-processor-drafter.model";
import {ContributionChannelProcessorLog} from "@app/shared/models/contribution-channel-processor-log.model";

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

    lookupContributionChannels(filter: string): Observable<ContributionChannel[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/contribution-channels/lookup?filter=${filter}`);
        return this.http.get<ContributionChannel[]>(url);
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

    findPagedContributionChannelProcessors(filter: string, page: number): Observable<ContributionChannelProcessorResult> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors?filter=${filter}&page=${page}`;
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

    findContributionsByContributionChannelProcessorLogs(processor: ContributionChannelProcessor): Observable<ContributionChannelProcessorLog[]> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/contribution-channel-processor-logs`;
        return this.http.get<ContributionChannelProcessorLog[]>(url);
    }

    // business

    draftContributionChannelProcessor(drafter: ContributionChannelProcessorDrafter): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/draft`;
        return this.http.post<ApplicationSuccess>(url, drafter);
    }
    resolveContributionChannelProcessor(processor:ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/resolve`;
        return this.http.post<ApplicationSuccess>(url, null);
    }
    validateContributionChannelProcessor(processor:ContributionChannelProcessor): Observable<ApplicationSuccess> {
        let url = `${this.ENDPOINT_API}/contribution-channel-processors/${processor.uuid}/validate`;
        return this.http.post<ApplicationSuccess>(url, null);
    }
    generateContributionChannelProcessor(processor:ContributionChannelProcessor): Observable<ApplicationSuccess> {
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
