// begin:upload
import {createAction, props} from "@ngrx/store";
import {
    ContributionChannelProcessor,
    ContributionChannelProcessorResult
} from "@app/shared/models/contribution-channel-processor.model";
import {ApplicationError} from "@app/shared/models/application-error.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {Contribution} from "@app/shared/models/contribution.model";
import {ContributionChannelProcessorDrafter} from "@app/shared/models/contribution-channel-processor-drafter.model";
import {ContributionChannelProcessorLog} from "@app/shared/models/contribution-channel-processor-log.model";
import {
    ContributionChannelProcessorTransaction
} from "@app/shared/models/contribution-channel-processor-transaction.model";
import {ContributionChannelProcessorSummary} from "@app/shared/models/contribution-channel-processor-summary.model";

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

// contributions
export const FIND_REJECTED_CONTRIBUTIONS = '[ContributionChannelProcessor] Find  Channel Contributions';
export const FIND_REJECTED_CONTRIBUTIONS_SUCCESS = '[ContributionChannelProcessor] Find Channel Contributions Success';
export const FIND_REJECTED_CONTRIBUTIONS_ERROR = '[ContributionChannelProcessor] Find Channel Contributions Error';

// transaction
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_SUMMARIES = '[ContributionChannelProcessor] Find  Channel Contribution Processor Summaries';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_SUMMARIES_SUCCESS = '[ContributionChannelProcessor] Find Channel Contribution Processor Summaries Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_SUMMARIES_ERROR = '[ContributionChannelProcessor] Find Channel Contribution Processor Summaries Error';

// transaction
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TRANSACTIONS = '[ContributionChannelProcessor] Find  Channel Contribution Processor Transaction';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TRANSACTIONS_SUCCESS = '[ContributionChannelProcessor] Find Channel Contribution Processor Transaction Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TRANSACTIONS_ERROR = '[ContributionChannelProcessor] Find Channel Contribution Processor Transaction Error';

// logs
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS = '[ContributionChannelProcessor] Find  Channel Contribution Processor Logs';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS_SUCCESS = '[ContributionChannelProcessor] Find Channel Contribution Processor Logs Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_LOGS_ERROR = '[ContributionChannelProcessor] Find Channel Contribution Processor Logs Error';

// business

export const DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Draft Channel Contribution Upload';
export const DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Draft Channel Contribution Upload Success';
export const DRAFT_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Draft Channel Contribution Upload Error';
export const GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Generate Channel Contribution Upload';
export const GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Generate Channel Contribution Upload Success';
export const GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Generate Channel Contribution Upload Error';
export const FLIP_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Flip Channel Contribution Upload';
export const FLIP_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Flip Channel Contribution Upload Success';
export const FLIP_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Flip Channel Contribution Upload Error';
export const RECALCULATE_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Recalculate Channel Contribution Upload';
export const RECALCULATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Recalculate Channel Contribution Upload Success';
export const RECALCULATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Recalculate Channel Contribution Upload Error';
export const VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Validate Channel Contribution Upload';
export const VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Validate Channel Contribution Upload Success';
export const VALIDATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Validate Channel Contribution Upload Error';
export const RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Resolve Channel Contribution Upload';
export const RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Resolve Channel Contribution Upload Success';
export const RESOLVE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Resolve Channel Contribution Upload Error';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Scrub Channel Contribution Upload';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Scrub Channel Contribution Upload Success';
export const SCRUB_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Scrub Channel Contribution Upload Error';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Flush Channel Contribution Upload';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Flush Channel Contribution Upload Success';
export const FLUSH_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Flush Channel Contribution Upload Error';
export const PROCESS_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Process Channel Contribution Upload';
export const PROCESS_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Process Channel Contribution Upload Success';
export const PROCESS_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Process Channel Contribution Upload Error';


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


// contributions
export const findRejectedContributionsAction = createAction(
    FIND_REJECTED_CONTRIBUTIONS,
    props<ContributionChannelProcessor>());

export const findRejectedContributionsSuccessAction = createAction(
    FIND_REJECTED_CONTRIBUTIONS_SUCCESS,
    props<{ contributions: Contribution[] }>());

export const findRejectedContributionsErrorAction = createAction(
    FIND_REJECTED_CONTRIBUTIONS_ERROR,
    props<ApplicationError>());

// summaries
export const findContributionChannelProcessorSummariesAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_SUMMARIES,
    props<ContributionChannelProcessor>());

export const findContributionChannelProcessorSummariesSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_SUMMARIES_SUCCESS,
    props<{ summaries: ContributionChannelProcessorSummary[] }>());

export const findContributionChannelProcessorSummariesErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_SUMMARIES_ERROR,
    props<ApplicationError>());

// transactions
export const findContributionChannelProcessorTransactionsAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TRANSACTIONS,
    props<ContributionChannelProcessor>());

export const findContributionChannelProcessorTransactionsSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TRANSACTIONS_SUCCESS,
    props<{ transactions: ContributionChannelProcessorTransaction[] }>());

export const findContributionChannelProcessorTransactionsErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TRANSACTIONS_ERROR,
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

export const generateContributionChannelProcessorAction = createAction(
    GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const generateContributionChannelProcessorSuccessAction = createAction(
    GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const generateContributionChannelProcessorsErrorAction = createAction(
    GENERATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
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
export const flipContributionChannelProcessorAction = createAction(
    FLIP_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const flipContributionChannelProcessorSuccessAction = createAction(
    FLIP_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const flipContributionChannelProcessorsErrorAction = createAction(
    FLIP_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());

export const recalculateContributionChannelProcessorAction = createAction(
    RECALCULATE_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const recalculateContributionChannelProcessorSuccessAction = createAction(
    RECALCULATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const recalculateContributionChannelProcessorsErrorAction = createAction(
    RECALCULATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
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

export const processContributionChannelProcessorAction = createAction(
    PROCESS_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const processContributionChannelProcessorSuccessAction = createAction(
    PROCESS_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ApplicationSuccess>());

export const processContributionChannelProcessorsErrorAction = createAction(
    PROCESS_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());
