// begin:upload
import {createAction, props} from "@ngrx/store";
import {
    ContributionChannelProcessor,
    ContributionChannelProcessorResult
} from "@app/shared/models/contribution-channel-processor.model";
import {ApplicationError} from "@app/shared/models/application-error.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";
import {Contribution} from "@app/shared/models/contribution.model";

export const UPLOAD_CONTRIBUTION_CHANNEL = '[ContributionChannelProcessor] Upload channel contribution';
export const UPLOAD_CONTRIBUTION_CHANNEL_SUCCESS = '[ContributionChannelProcessor] Upload channel contribution success';
export const UPLOAD_CONTRIBUTION_CHANNEL_ERROR = '[ContributionChannelProcessor] Upload channel contribution error';
export const RESET_CHANNEL_UPLOAD_CONTRIBUTION = '[ContributionChannelProcessor] Reset Upload channel Contribution ';
export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads';
export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads Success';
export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads Error';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads Success';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads Error';
export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Paged Channel Contribution Uploads';
export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Paged Channel Contribution Uploads Success';
export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Paged Channel Contribution Uploads Error';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO_SUCCESS = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO_ERROR = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No Error';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload ';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload Success';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload Error';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Scrub Channel Contribution Upload';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Scrub Channel Contribution Upload Success';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Scrub Channel Contribution Upload Error';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Flush Channel Contribution Upload';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Flush Channel Contribution Upload Success';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Flush Channel Contribution Upload Error';


// upload

export const findRecentContributionChannelProcessorsAction = createAction(
    FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS);

export const findRecentContributionChannelProcessorsSuccessAction = createAction(
    FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS,
    props<{ processors: ContributionChannelProcessor[] }>());

export const findRecentContributionChannelProcessorLogsErrorAction = createAction(
    FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR,
    props<ApplicationError>());

export const findTodayContributionChannelProcessorsAction = createAction(
    FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS);

export const findTodayContributionChannelProcessorsSuccessAction = createAction(
    FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS,
    props<{ processors: ContributionChannelProcessor[] }>());

export const findTodayContributionChannelProcessorLogsErrorAction = createAction(
    FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR,
    props<ApplicationError>());

export const findPagedContributionChannelProcessorsAction = createAction(
    FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS,
    props<{ filter: string, channel: ContributionChannel, page: number }>());

export const findPagedContributionChannelProcessorsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS,
    props<ContributionChannelProcessorResult>());

export const findPagedContributionChannelProcessorsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR,
    props<ApplicationError>());

export const findContributionChannelProcessorByBatchNoAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO,
    props<{ batchNo: string }>());

export const findContributionChannelProcessorByBatchNoSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO_SUCCESS,
    props<ContributionChannelProcessor>());

export const findContributionChannelProcessorByBatchNoErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_BATCH_NO_ERROR,
    props<ApplicationError>());

export const findContributionsByContributionChannelProcessorAction = createAction(
    FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const findContributionsByContributionChannelProcessorSuccessAction = createAction(
    FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<{ contributions: Contribution[] }>());

export const findContributionsByContributionChannelProcessorErrorAction = createAction(
    FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());


export const scrubContributionChannelProcessorAction = createAction(
    SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const scrubContributionChannelProcessorSuccessAction = createAction(
    SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const scrubContributionChannelProcessorsErrorAction = createAction(
    SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());

export const flushContributionChannelProcessorAction = createAction(
    FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const flushContributionChannelProcessorSuccessAction = createAction(
    FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const flushContributionChannelProcessorsErrorAction = createAction(
    FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());
