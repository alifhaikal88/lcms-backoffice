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
import {
    ContributionChannelProcessorDrafterDialog
} from "@app/deposit/contribution-channel-processors/components/contribution-channel-processor-drafter.dialog";
import {ContributionChannelProcessorDrafter} from "@app/shared/models/contribution-channel-processor-drafter.model";
import {ContributionChannelProcessorLog} from "@app/shared/models/contribution-channel-processor-log.model";

export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads';
export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads Success';
export const FIND_RECENT_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Recent Channel Contribution Uploads Error';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads Success';
export const FIND_TODAY_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Today Channel Contribution Uploads Error';
export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Paged Channel Contribution Uploads';
export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Paged Channel Contribution Uploads Success';
export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Paged Channel Contribution Uploads Error';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID_SUCCESS = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID_ERROR = '[ContributionChannelProcessor] Find Channel Contribution Upload by Batch No Error';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload ';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload Success';
export const FIND_CONTRIBUTIONS_BY_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Find Contributions by Channel Contribution Upload Error';

// logs
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS = '[ContributionChannelProcessor] Find  Channel Contribution Processor Logs';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS_SUCCESS = '[ContributionChannelProcessor] Find Channel Contribution Processor Logs Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS_ERROR = '[ContributionChannelProcessor] Find Channel Contribution Processor Logs Error';

// business

export const DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Draft Channel Contribution Upload';
export const DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Draft Channel Contribution Upload Success';
export const DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Draft Channel Contribution Upload Error';
export const VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Validate Channel Contribution Upload';
export const VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Validate Channel Contribution Upload Success';
export const VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Validate Channel Contribution Upload Error';
export const RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Resolve Channel Contribution Upload';
export const RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Resolve Channel Contribution Upload Success';
export const RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Resolve Channel Contribution Upload Error';
export const GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Generate Channel Contribution Upload';
export const GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Generate Channel Contribution Upload Success';
export const GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Generate Channel Contribution Upload Error';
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
    props<{ filter: string, page: number }>());

export const findPagedContributionChannelProcessorsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS,
    props<ContributionChannelProcessorResult>());

export const findPagedContributionChannelProcessorsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR,
    props<ApplicationError>());

export const findContributionChannelProcessorByUuidAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID,
    props<{ uuid: string }>());

export const findContributionChannelProcessorByUuidSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID_SUCCESS,
    props<ContributionChannelProcessor>());

export const findContributionChannelProcessorByUuidErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID_ERROR,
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


// logs
export const findContributionChannelProcessorLogsAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS,
    props<ContributionChannelProcessor>());

export const findContributionChannelProcessorLogsSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS_SUCCESS,
    props<{ logs: ContributionChannelProcessorLog[] }>());

export const findContributionChannelProcessorLogsErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS_ERROR,
    props<ApplicationError>());


// business


export const draftContributionChannelProcessorAction = createAction(
    DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessorDrafter>());

export const draftContributionChannelProcessorSuccessAction = createAction(
    DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const draftContributionChannelProcessorsErrorAction = createAction(
    DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());

export const resolveContributionChannelProcessorAction = createAction(
    RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const resolveContributionChannelProcessorSuccessAction = createAction(
    RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const resolveContributionChannelProcessorsErrorAction = createAction(
    RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());

export const validateContributionChannelProcessorAction = createAction(
    VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const validateContributionChannelProcessorSuccessAction = createAction(
    VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const validateContributionChannelProcessorsErrorAction = createAction(
    VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());

export const generateContributionChannelProcessorAction = createAction(
    GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const generateContributionChannelProcessorSuccessAction = createAction(
    GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const generateContributionChannelProcessorsErrorAction = createAction(
    GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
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
