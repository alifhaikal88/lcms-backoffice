import {createAction, props} from '@ngrx/store';
import {
    ContributionChannelProcessor,
    ContributionChannelProcessorRecordSummary,
    ContributionChannelProcessorRecordSummaryResult,
    ContributionChannelProcessorResult,
    ContributionChannelProcessorTaskSummary,
    ContributionChannelProcessorTaskSummaryResult
} from '@app/shared/models/contribution-channel-processor.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {
    ContributionChannelProcessorTaskStarter
} from "@app/shared/models/contribution-channel-processor-task-starter.model";
import {
    ContributionChannelProcessorTransaction
} from "@app/shared/models/contribution-channel-processor-transaction.model";
import {Contribution} from "@app/shared/models/contribution.model";
import {ContributionChannelProcessorSummary} from "@app/shared/models/contribution-channel-processor-summary.model";
import {ContributionChannelProcessorLog} from "@app/shared/models/contribution-channel-processor-log.model";
import {ContributionChannelProcessorDrafter} from "@app/shared/models/contribution-channel-processor-drafter.model";

export const FIND_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Assigned ContributionChannelProcessors';
export const FIND_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Assigned ContributionChannelProcessors Success';
export const FIND_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Assigned ContributionChannelProcessors Error';
export const FIND_POOLED_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Pooled ContributionChannelProcessors';
export const FIND_POOLED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Pooled ContributionChannelProcessors Success';
export const FIND_POOLED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Pooled ContributionChannelProcessors Error';

export const FIND_RECORD_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Archived ContributionChannelProcessors';
export const FIND_RECORD_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Archived ContributionChannelProcessors Success';
export const FIND_RECORD_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Archived ContributionChannelProcessors Error';

export const FIND_ARCHIVED_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Archived ContributionChannelProcessors';
export const FIND_ARCHIVED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Archived ContributionChannelProcessors Success';
export const FIND_ARCHIVED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Archived ContributionChannelProcessors Error';

export const COUNT_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Count Assigned ContributionChannelProcessors';
export const COUNT_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Count Assigned ContributionChannelProcessors Success';
export const COUNT_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Count Assigned ContributionChannelProcessors Error';
export const COUNT_POOLED_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Count Pooled ContributionChannelProcessors';
export const COUNT_POOLED_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Count Pooled ContributionChannelProcessors Success';
export const COUNT_POOLED_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Count Pooled ContributionChannelProcessors Error';

export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_BY_TASK_ID = '[ContributionChannelProcessor] Find ContributionChannelProcessor Task By Task Id';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_BY_TASK_ID_SUCCESS = '[ContributionChannelProcessor] Find ContributionChannelProcessor Task By Task Id Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_BY_TASK_ID_ERROR = '[ContributionChannelProcessor] Find ContributionChannelProcessor Task By Task Id Error';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_RECORD_BY_RECORD_ID = '[ContributionChannelProcessor] Find ContributionChannelProcessor Record By Record Id';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_RECORD_BY_RECORD_ID_SUCCESS = '[ContributionChannelProcessor] Find ContributionChannelProcessor Record By Record Id Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_RECORD_BY_RECORD_ID_ERROR = '[ContributionChannelProcessor] Find ContributionChannelProcessor Record By Record Id Error';
export const START_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] Start ContributionChannelProcessor Task';
export const START_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS = '[ContributionChannelProcessor] Start ContributionChannelProcessor Task Success';
export const START_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR = '[ContributionChannelProcessor] Start ContributionChannelProcessor Task Error';
export const CLAIM_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] Claim ContributionChannelProcessor Task';
export const CLAIM_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS = '[ContributionChannelProcessor] Claim ContributionChannelProcessor Task Success';
export const RELEASE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] Release ContributionChannelProcessor Task';
export const RELEASE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS = '[ContributionChannelProcessor] Release ContributionChannelProcessor Task Success';
export const COMPLETE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] Complete ContributionChannelProcessor Task';
export const COMPLETE_AND_PRINT_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] Complete And Print ContributionChannelProcessor Task';
export const COMPLETE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS = '[ContributionChannelProcessor] Complete ContributionChannelProcessor Task Success';
export const COMPLETE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR = '[ContributionChannelProcessor] Complete ContributionChannelProcessor Task Error';
export const CANCEL_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] Cancel ContributionChannelProcessor Task';
export const CANCEL_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS = '[ContributionChannelProcessor] Cancel ContributionChannelProcessor Task Success';
export const CANCEL_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR = '[ContributionChannelProcessor] Cancel ContributionChannelProcessor Task Error';
export const REMOVE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] Remove ContributionChannelProcessor Task';
export const REMOVE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS = '[ContributionChannelProcessor] Remove ContributionChannelProcessor Task Success';
export const REMOVE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR = '[ContributionChannelProcessor] Remove ContributionChannelProcessor Task Error';

export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS = '[ContributionChannelProcessor] Find Paged ContributionChannelProcessors';
export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS = '[ContributionChannelProcessor] Find Paged ContributionChannelProcessors Success';
export const FIND_PAGED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR = '[ContributionChannelProcessor] Find Paged ContributionChannelProcessors Error';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID = '[ContributionChannelProcessor] Find Assigned ContributionChannelProcessor By Reference No';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID_SUCCESS = '[ContributionChannelProcessor] Find Assigned ContributionChannelProcessor By Reference No Success';
export const FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID_ERROR = '[ContributionChannelProcessor] Find Assigned ContributionChannelProcessor By Reference No Error';
export const UPDATE_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Update ContributionChannelProcessor';
export const UPDATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS = '[ContributionChannelProcessor] Update ContributionChannelProcessor Success';
export const UPDATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR = '[ContributionChannelProcessor] Update ContributionChannelProcessor Error';

export const QUERY_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] Query ContributionChannelProcessor task';
export const QUERY_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS = '[ContributionChannelProcessor] Query ContributionChannelProcessor task success';
export const QUERY_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR = '[ContributionChannelProcessor] Query ContributionChannelProcessor task error';
export const NEW_CONTRIBUTION_CHANNEL_PROCESSOR_TASK = '[ContributionChannelProcessor] New ContributionChannelProcessor';
export const RELOAD_CONTRIBUTION_CHANNEL_PROCESSOR_PAGE = '[ContributionChannelProcessor] Reload ContributionChannelProcessor page';
export const LOAD_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Load ContributionChannelProcessor';
export const RESET_CONTRIBUTION_CHANNEL_PROCESSOR = '[ContributionChannelProcessor] Reset ContributionChannelProcessor';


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


export const findContributionChannelProcessorByUuidAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID,
    props<{ uuid: string }>());


export const findContributionChannelProcessorByUuidSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID_SUCCESS,
    props<ContributionChannelProcessor>());

export const findContributionChannelProcessorByUuidErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_BY_UUID_ERROR,
    props<ApplicationError>());

export const findRecordContributionChannelProcessorsAction = createAction(
    FIND_RECORD_CONTRIBUTION_CHANNEL_PROCESSORS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordContributionChannelProcessorsSuccessAction = createAction(
    FIND_RECORD_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS,
    props<ContributionChannelProcessorRecordSummaryResult>());

export const findRecordContributionChannelProcessorsErrorAction = createAction(
    FIND_RECORD_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR,
    props<ApplicationError>());

export const findAssignedContributionChannelProcessorsAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSORS,
    props<{ filter?: string, page?: number }>());

export const findAssignedContributionChannelProcessorsSuccessAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS,
    props<ContributionChannelProcessorTaskSummaryResult>());

export const findAssignedContributionChannelProcessorsErrorAction = createAction(
    FIND_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR,
    props<ApplicationError>());

export const findPooledContributionChannelProcessorsAction = createAction(
    FIND_POOLED_CONTRIBUTION_CHANNEL_PROCESSORS,
    props<{ filter: string, page: number }>());

export const findPooledContributionChannelProcessorsSuccessAction = createAction(
    FIND_POOLED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS,
    props<ContributionChannelProcessorTaskSummaryResult>());

export const findPooledContributionChannelProcessorsErrorAction = createAction(
    FIND_POOLED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR,
    props<ApplicationError>());

export const findArchivedContributionChannelProcessorsAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_CHANNEL_PROCESSORS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedContributionChannelProcessorsSuccessAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_CHANNEL_PROCESSORS_SUCCESS,
    props<ContributionChannelProcessorRecordSummaryResult>());

export const findArchivedContributionChannelProcessorsErrorAction = createAction(
    FIND_ARCHIVED_CONTRIBUTION_CHANNEL_PROCESSORS_ERROR,
    props<ApplicationError>());

export const countAssignedContributionChannelProcessorAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSOR);

export const countAssignedContributionChannelProcessorSuccessAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<{ count: number }>());

export const countAssignedContributionChannelProcessorErrorAction = createAction(
    COUNT_ASSIGNED_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());

export const countPooledContributionChannelProcessorAction = createAction(
    COUNT_POOLED_CONTRIBUTION_CHANNEL_PROCESSOR);

export const countPooledContributionChannelProcessorSuccessAction = createAction(
    COUNT_POOLED_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<{ count: number }>());

export const countPooledContributionChannelProcessorErrorAction = createAction(
    COUNT_POOLED_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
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

export const findContributionChannelProcessorTaskByTaskIdAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findContributionChannelProcessorTaskByTaskIdSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_BY_TASK_ID_SUCCESS,
    props<ContributionChannelProcessorTaskSummary>());

export const findContributionChannelProcessorTaskByTaskIdErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findContributionChannelProcessorRecordByRecordIdAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findContributionChannelProcessorRecordByRecordIdSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_RECORD_BY_RECORD_ID_SUCCESS,
    props<ContributionChannelProcessorRecordSummary>());

export const findContributionChannelProcessorRecordByRecordIdErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_PROCESSOR_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimContributionChannelProcessorTaskAction = createAction(
    CLAIM_CONTRIBUTION_CHANNEL_PROCESSOR_TASK,
    props<{ taskIds: string[] }>());

export const claimContributionChannelProcessorTaskSuccessAction = createAction(
    CLAIM_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseContributionChannelProcessorTaskAction = createAction(
    RELEASE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK,
    props<{ taskId: string }>());

export const releaseContributionChannelProcessorTaskSuccessAction = createAction(
    RELEASE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeContributionChannelProcessorTaskAction = createAction(
    COMPLETE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK,
    props<{ taskId: string }>());

export const completeContributionChannelProcessorTaskSuccessAction = createAction(
    COMPLETE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributionChannelProcessorTaskAction = createAction(
    CANCEL_CONTRIBUTION_CHANNEL_PROCESSOR_TASK,
    props<ContributionChannelProcessorTaskSummary>());

export const cancelContributionChannelProcessorTaskSuccessAction = createAction(
    CANCEL_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelContributionChannelProcessorTaskErrorAction = createAction(
    CANCEL_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR,
    props<ApplicationError>());

export const startContributionChannelProcessorTaskAction = createAction(
    START_CONTRIBUTION_CHANNEL_PROCESSOR_TASK,
    props<ContributionChannelProcessorTaskStarter>());

export const startContributionChannelProcessorTaskSuccessAction = createAction(
    START_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startContributionChannelProcessorTaskErrorAction = createAction(
    START_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR,
    props<ApplicationError>());

export const updateContributionChannelProcessorAction = createAction(
    UPDATE_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const updateContributionChannelProcessorSuccessAction = createAction(
    UPDATE_CONTRIBUTION_CHANNEL_PROCESSOR_SUCCESS,
    props<ContributionChannelProcessor>());

export const updateContributionChannelProcessorErrorAction = createAction(
    UPDATE_CONTRIBUTION_CHANNEL_PROCESSOR_ERROR,
    props<ApplicationError>());

export const removeContributionChannelProcessorTaskAction = createAction(
    REMOVE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeContributionChannelProcessorTaskSuccessAction = createAction(
    REMOVE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributionChannelProcessorTaskErrorAction = createAction(
    REMOVE_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR,
    props<ApplicationError>());

export const queryContributionChannelProcessorTaskAction = createAction(
    QUERY_CONTRIBUTION_CHANNEL_PROCESSOR_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryContributionChannelProcessorTaskSuccessAction = createAction(
    QUERY_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryContributionChannelProcessorTaskErrorAction = createAction(
    QUERY_CONTRIBUTION_CHANNEL_PROCESSOR_TASK_ERROR,
    props<ApplicationError>());

export const newContributionChannelProcessorTaskAction = createAction(
    NEW_CONTRIBUTION_CHANNEL_PROCESSOR_TASK);

export const reloadContributionChannelProcessorPageAction = createAction(
    RELOAD_CONTRIBUTION_CHANNEL_PROCESSOR_PAGE);

export const loadContributionChannelProcessorAction = createAction(
    LOAD_CONTRIBUTION_CHANNEL_PROCESSOR,
    props<ContributionChannelProcessor>());

export const resetContributionChannelProcessorAction = createAction(
    RESET_CONTRIBUTION_CHANNEL_PROCESSOR);


//  related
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
