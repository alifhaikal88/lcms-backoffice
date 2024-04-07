import {createAction, props} from '@ngrx/store';
import {
    DividendCalculation,
    DividendCalculationRecordSummary,
    DividendCalculationRecordSummaryResult,
    DividendCalculationResult,
    DividendCalculationTaskSummary,
    DividendCalculationTaskSummaryResult
} from '@app/shared/models/dividend-calculation.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {DividendCalculationTaskStarter} from "@app/shared/models/dividend-calculation-task-starter.model";
import {DividendCalculationOption} from "@app/shared/models/dividend-calculation-option.model";
import {DividendCalculationCandidate} from "@app/shared/models/dividend-calculation-candidate.model";
import {DividendCalculationCandidateSummary} from "@app/shared/models/dividend-calculation-candidate-summary.model";
import {DividendCalculationPayoutSummary} from "@app/shared/models/dividend-calculation-payout-summary.model";

export const FIND_ASSIGNED_DIVIDEND_CALCULATIONS = '[DividendCalculation] Find Assigned DividendCalculations';
export const FIND_ASSIGNED_DIVIDEND_CALCULATIONS_SUCCESS = '[DividendCalculation] Find Assigned DividendCalculations Success';
export const FIND_ASSIGNED_DIVIDEND_CALCULATIONS_ERROR = '[DividendCalculation] Find Assigned DividendCalculations Error';
export const FIND_POOLED_DIVIDEND_CALCULATIONS = '[DividendCalculation] Find Pooled DividendCalculations';
export const FIND_POOLED_DIVIDEND_CALCULATIONS_SUCCESS = '[DividendCalculation] Find Pooled DividendCalculations Success';
export const FIND_POOLED_DIVIDEND_CALCULATIONS_ERROR = '[DividendCalculation] Find Pooled DividendCalculations Error';

export const FIND_RECORD_DIVIDEND_CALCULATIONS = '[DividendCalculation] Find Archived DividendCalculations';
export const FIND_RECORD_DIVIDEND_CALCULATIONS_SUCCESS = '[DividendCalculation] Find Archived DividendCalculations Success';
export const FIND_RECORD_DIVIDEND_CALCULATIONS_ERROR = '[DividendCalculation] Find Archived DividendCalculations Error';

export const FIND_ARCHIVED_DIVIDEND_CALCULATIONS = '[DividendCalculation] Find Archived DividendCalculations';
export const FIND_ARCHIVED_DIVIDEND_CALCULATIONS_SUCCESS = '[DividendCalculation] Find Archived DividendCalculations Success';
export const FIND_ARCHIVED_DIVIDEND_CALCULATIONS_ERROR = '[DividendCalculation] Find Archived DividendCalculations Error';

export const COUNT_ASSIGNED_DIVIDEND_CALCULATION = '[DividendCalculation] Count Assigned DividendCalculations';
export const COUNT_ASSIGNED_DIVIDEND_CALCULATION_SUCCESS = '[DividendCalculation] Count Assigned DividendCalculations Success';
export const COUNT_ASSIGNED_DIVIDEND_CALCULATION_ERROR = '[DividendCalculation] Count Assigned DividendCalculations Error';
export const COUNT_POOLED_DIVIDEND_CALCULATION = '[DividendCalculation] Count Pooled DividendCalculations';
export const COUNT_POOLED_DIVIDEND_CALCULATION_SUCCESS = '[DividendCalculation] Count Pooled DividendCalculations Success';
export const COUNT_POOLED_DIVIDEND_CALCULATION_ERROR = '[DividendCalculation] Count Pooled DividendCalculations Error';

export const FIND_DIVIDEND_CALCULATION_TASK_BY_TASK_ID = '[DividendCalculation] Find DividendCalculation Task By Task Id';
export const FIND_DIVIDEND_CALCULATION_TASK_BY_TASK_ID_SUCCESS = '[DividendCalculation] Find DividendCalculation Task By Task Id Success';
export const FIND_DIVIDEND_CALCULATION_TASK_BY_TASK_ID_ERROR = '[DividendCalculation] Find DividendCalculation Task By Task Id Error';
export const FIND_DIVIDEND_CALCULATION_RECORD_BY_RECORD_ID = '[DividendCalculation] Find DividendCalculation Record By Record Id';
export const FIND_DIVIDEND_CALCULATION_RECORD_BY_RECORD_ID_SUCCESS = '[DividendCalculation] Find DividendCalculation Record By Record Id Success';
export const FIND_DIVIDEND_CALCULATION_RECORD_BY_RECORD_ID_ERROR = '[DividendCalculation] Find DividendCalculation Record By Record Id Error';
export const START_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] Start DividendCalculation Task';
export const START_DIVIDEND_CALCULATION_TASK_SUCCESS = '[DividendCalculation] Start DividendCalculation Task Success';
export const START_DIVIDEND_CALCULATION_TASK_ERROR = '[DividendCalculation] Start DividendCalculation Task Error';
export const CLAIM_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] Claim DividendCalculation Task';
export const CLAIM_DIVIDEND_CALCULATION_TASK_SUCCESS = '[DividendCalculation] Claim DividendCalculation Task Success';
export const RELEASE_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] Release DividendCalculation Task';
export const RELEASE_DIVIDEND_CALCULATION_TASK_SUCCESS = '[DividendCalculation] Release DividendCalculation Task Success';
export const COMPLETE_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] Complete DividendCalculation Task';
export const COMPLETE_AND_PRINT_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] Complete And Print DividendCalculation Task';
export const COMPLETE_DIVIDEND_CALCULATION_TASK_SUCCESS = '[DividendCalculation] Complete DividendCalculation Task Success';
export const COMPLETE_DIVIDEND_CALCULATION_TASK_ERROR = '[DividendCalculation] Complete DividendCalculation Task Error';
export const CANCEL_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] Cancel DividendCalculation Task';
export const CANCEL_DIVIDEND_CALCULATION_TASK_SUCCESS = '[DividendCalculation] Cancel DividendCalculation Task Success';
export const CANCEL_DIVIDEND_CALCULATION_TASK_ERROR = '[DividendCalculation] Cancel DividendCalculation Task Error';
export const REMOVE_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] Remove DividendCalculation Task';
export const REMOVE_DIVIDEND_CALCULATION_TASK_SUCCESS = '[DividendCalculation] Remove DividendCalculation Task Success';
export const REMOVE_DIVIDEND_CALCULATION_TASK_ERROR = '[DividendCalculation] Remove DividendCalculation Task Error';

export const FIND_PAGED_DIVIDEND_CALCULATIONS = '[DividendCalculation] Find Paged DividendCalculations';
export const FIND_PAGED_DIVIDEND_CALCULATIONS_SUCCESS = '[DividendCalculation] Find Paged DividendCalculations Success';
export const FIND_PAGED_DIVIDEND_CALCULATIONS_ERROR = '[DividendCalculation] Find Paged DividendCalculations Error';
export const FIND_DIVIDEND_CALCULATION_BY_REFERENCE_NO = '[DividendCalculation] Find Assigned DividendCalculation By Reference No';
export const FIND_DIVIDEND_CALCULATION_BY_REFERENCE_NO_SUCCESS = '[DividendCalculation] Find Assigned DividendCalculation By Reference No Success';
export const FIND_DIVIDEND_CALCULATION_BY_REFERENCE_NO_ERROR = '[DividendCalculation] Find Assigned DividendCalculation By Reference No Error';
export const UPDATE_DIVIDEND_CALCULATION = '[DividendCalculation] Update DividendCalculation';
export const UPDATE_DIVIDEND_CALCULATION_SUCCESS = '[DividendCalculation] Update DividendCalculation Success';
export const UPDATE_DIVIDEND_CALCULATION_ERROR = '[DividendCalculation] Update DividendCalculation Error';

export const QUERY_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] Query DividendCalculation task';
export const QUERY_DIVIDEND_CALCULATION_TASK_SUCCESS = '[DividendCalculation] Query DividendCalculation task success';
export const QUERY_DIVIDEND_CALCULATION_TASK_ERROR = '[DividendCalculation] Query DividendCalculation task error';
export const NEW_DIVIDEND_CALCULATION_TASK = '[DividendCalculation] New DividendCalculation';
export const RELOAD_DIVIDEND_CALCULATION_PAGE = '[DividendCalculation] Reload DividendCalculation page';
export const LOAD_DIVIDEND_CALCULATION = '[DividendCalculation] Load DividendCalculation';
export const RESET_DIVIDEND_CALCULATION = '[DividendCalculation] Reset DividendCalculation';

// candidate
export const FIND_DIVIDEND_CALCULATION_CANDIDATES = '[DividendCalculation] Find DividendCalculation Candidate';
export const FIND_DIVIDEND_CALCULATION_CANDIDATES_SUCCESS = '[DividendCalculation] Find DividendCalculation Candidate  Success';
export const FIND_DIVIDEND_CALCULATION_CANDIDATES_ERROR = '[DividendCalculation] Find DividendCalculation Candidate  Error';

// candidate
export const FIND_DIVIDEND_CALCULATION_CANDIDATE_SUMMARIES = '[DividendCalculation] Find DividendCalculation Candidate Summary';
export const FIND_DIVIDEND_CALCULATION_CANDIDATE_SUMMARIES_SUCCESS = '[DividendCalculation] Find DividendCalculation Candidate Summary Success';
export const FIND_DIVIDEND_CALCULATION_CANDIDATE_SUMMARIES_ERROR = '[DividendCalculation] Find DividendCalculation Candidate Summary Error';

// payout
export const FIND_DIVIDEND_CALCULATION_PAYOUT_SUMMARIES = '[DividendCalculation] Find DividendCalculation Payout Summary';
export const FIND_DIVIDEND_CALCULATION_PAYOUT_SUMMARIES_SUCCESS = '[DividendCalculation] Find DividendCalculation Payout Summary Success';
export const FIND_DIVIDEND_CALCULATION_PAYOUT_SUMMARIES_ERROR = '[DividendCalculation] Find DividendCalculation Payout Summary Error';

// option
export const FIND_DIVIDEND_CALCULATION_OPTIONS = '[DividendCalculation] Find DividendCalculation Option';
export const FIND_DIVIDEND_CALCULATION_OPTIONS_SUCCESS = '[DividendCalculation] Find DividendCalculation Option  Success';
export const FIND_DIVIDEND_CALCULATION_OPTIONS_ERROR = '[DividendCalculation] Find DividendCalculation Option  Error';
export const ADD_DIVIDEND_CALCULATION_OPTION = '[DividendCalculation] Add DividendCalculation Option';
export const ADD_DIVIDEND_CALCULATION_OPTION_SUCCESS = '[DividendCalculation] Add DividendCalculation Option  Success';
export const ADD_DIVIDEND_CALCULATION_OPTION_ERROR = '[DividendCalculation] Add DividendCalculation Option  Error';
export const UPDATE_DIVIDEND_CALCULATION_OPTION = '[DividendCalculation] Update DividendCalculation Option';
export const UPDATE_DIVIDEND_CALCULATION_OPTION_SUCCESS = '[DividendCalculation] Update DividendCalculation Option  Success';
export const UPDATE_DIVIDEND_CALCULATION_OPTION_ERROR = '[DividendCalculation] Update DividendCalculation Option  Error';
export const DELETE_DIVIDEND_CALCULATION_OPTION = '[DividendCalculation] Delete DividendCalculation Option';
export const DELETE_DIVIDEND_CALCULATION_OPTION_SUCCESS = '[DividendCalculation] Delete DividendCalculation Option  Success';
export const DELETE_DIVIDEND_CALCULATION_OPTION_ERROR = '[DividendCalculation] Delete DividendCalculation Option  Error';
export const RUN_DIVIDEND_CALCULATION_OPTION = '[DividendCalculation] Run DividendCalculation Option';
export const RUN_DIVIDEND_CALCULATION_OPTION_SUCCESS = '[DividendCalculation] Run DividendCalculation Option  Success';
export const RUN_DIVIDEND_CALCULATION_OPTION_ERROR = '[DividendCalculation] Run DividendCalculation Option  Error';
export const SELECT_DIVIDEND_CALCULATION_OPTION = '[DividendCalculation] Select DividendCalculation Option';
export const SELECT_DIVIDEND_CALCULATION_OPTION_SUCCESS = '[DividendCalculation] Select DividendCalculation Option  Success';
export const SELECT_DIVIDEND_CALCULATION_OPTION_ERROR = '[DividendCalculation] Select DividendCalculation Option  Error';


export const findDividendCalculationByReferenceNoAction = createAction(
    FIND_DIVIDEND_CALCULATION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findDividendCalculationByReferenceNoSuccessAction = createAction(
    FIND_DIVIDEND_CALCULATION_BY_REFERENCE_NO_SUCCESS,
    props<DividendCalculation>());

export const findDividendCalculationByReferenceNoErrorAction = createAction(
    FIND_DIVIDEND_CALCULATION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordDividendCalculationsAction = createAction(
    FIND_RECORD_DIVIDEND_CALCULATIONS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordDividendCalculationsSuccessAction = createAction(
    FIND_RECORD_DIVIDEND_CALCULATIONS_SUCCESS,
    props<DividendCalculationRecordSummaryResult>());

export const findRecordDividendCalculationsErrorAction = createAction(
    FIND_RECORD_DIVIDEND_CALCULATIONS_ERROR,
    props<ApplicationError>());

export const findAssignedDividendCalculationsAction = createAction(
    FIND_ASSIGNED_DIVIDEND_CALCULATIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedDividendCalculationsSuccessAction = createAction(
    FIND_ASSIGNED_DIVIDEND_CALCULATIONS_SUCCESS,
    props<DividendCalculationTaskSummaryResult>());

export const findAssignedDividendCalculationsErrorAction = createAction(
    FIND_ASSIGNED_DIVIDEND_CALCULATIONS_ERROR,
    props<ApplicationError>());

export const findPooledDividendCalculationsAction = createAction(
    FIND_POOLED_DIVIDEND_CALCULATIONS,
    props<{ filter: string, page: number }>());

export const findPooledDividendCalculationsSuccessAction = createAction(
    FIND_POOLED_DIVIDEND_CALCULATIONS_SUCCESS,
    props<DividendCalculationTaskSummaryResult>());

export const findPooledDividendCalculationsErrorAction = createAction(
    FIND_POOLED_DIVIDEND_CALCULATIONS_ERROR,
    props<ApplicationError>());

export const findArchivedDividendCalculationsAction = createAction(
    FIND_ARCHIVED_DIVIDEND_CALCULATIONS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedDividendCalculationsSuccessAction = createAction(
    FIND_ARCHIVED_DIVIDEND_CALCULATIONS_SUCCESS,
    props<DividendCalculationRecordSummaryResult>());

export const findArchivedDividendCalculationsErrorAction = createAction(
    FIND_ARCHIVED_DIVIDEND_CALCULATIONS_ERROR,
    props<ApplicationError>());

export const countAssignedDividendCalculationAction = createAction(
    COUNT_ASSIGNED_DIVIDEND_CALCULATION);

export const countAssignedDividendCalculationSuccessAction = createAction(
    COUNT_ASSIGNED_DIVIDEND_CALCULATION_SUCCESS,
    props<{ count: number }>());

export const countAssignedDividendCalculationErrorAction = createAction(
    COUNT_ASSIGNED_DIVIDEND_CALCULATION_ERROR,
    props<ApplicationError>());

export const countPooledDividendCalculationAction = createAction(
    COUNT_POOLED_DIVIDEND_CALCULATION);

export const countPooledDividendCalculationSuccessAction = createAction(
    COUNT_POOLED_DIVIDEND_CALCULATION_SUCCESS,
    props<{ count: number }>());

export const countPooledDividendCalculationErrorAction = createAction(
    COUNT_POOLED_DIVIDEND_CALCULATION_ERROR,
    props<ApplicationError>());

export const findPagedDividendCalculationsAction = createAction(
    FIND_PAGED_DIVIDEND_CALCULATIONS,
    props<{ filter: string, page: number }>());

export const findPagedDividendCalculationsSuccessAction = createAction(
    FIND_PAGED_DIVIDEND_CALCULATIONS_SUCCESS,
    props<DividendCalculationResult>());

export const findPagedDividendCalculationsErrorAction = createAction(
    FIND_PAGED_DIVIDEND_CALCULATIONS_ERROR,
    props<ApplicationError>());

export const findDividendCalculationTaskByTaskIdAction = createAction(
    FIND_DIVIDEND_CALCULATION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findDividendCalculationTaskByTaskIdSuccessAction = createAction(
    FIND_DIVIDEND_CALCULATION_TASK_BY_TASK_ID_SUCCESS,
    props<DividendCalculationTaskSummary>());

export const findDividendCalculationTaskByTaskIdErrorAction = createAction(
    FIND_DIVIDEND_CALCULATION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findDividendCalculationRecordByRecordIdAction = createAction(
    FIND_DIVIDEND_CALCULATION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findDividendCalculationRecordByRecordIdSuccessAction = createAction(
    FIND_DIVIDEND_CALCULATION_RECORD_BY_RECORD_ID_SUCCESS,
    props<DividendCalculationRecordSummary>());

export const findDividendCalculationRecordByRecordIdErrorAction = createAction(
    FIND_DIVIDEND_CALCULATION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimDividendCalculationTaskAction = createAction(
    CLAIM_DIVIDEND_CALCULATION_TASK,
    props<{ taskId: string }>());

export const claimDividendCalculationTaskSuccessAction = createAction(
    CLAIM_DIVIDEND_CALCULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseDividendCalculationTaskAction = createAction(
    RELEASE_DIVIDEND_CALCULATION_TASK,
    props<{ taskId: string }>());

export const releaseDividendCalculationTaskSuccessAction = createAction(
    RELEASE_DIVIDEND_CALCULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeDividendCalculationTaskAction = createAction(
    COMPLETE_DIVIDEND_CALCULATION_TASK,
    props<{ taskId: string }>());

export const completeDividendCalculationTaskSuccessAction = createAction(
    COMPLETE_DIVIDEND_CALCULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDividendCalculationTaskAction = createAction(
    CANCEL_DIVIDEND_CALCULATION_TASK,
    props<DividendCalculationTaskSummary>());

export const cancelDividendCalculationTaskSuccessAction = createAction(
    CANCEL_DIVIDEND_CALCULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDividendCalculationTaskErrorAction = createAction(
    CANCEL_DIVIDEND_CALCULATION_TASK_ERROR,
    props<ApplicationError>());

export const startDividendCalculationTaskAction = createAction(
    START_DIVIDEND_CALCULATION_TASK,
    props<DividendCalculationTaskStarter>());

export const startDividendCalculationTaskSuccessAction = createAction(
    START_DIVIDEND_CALCULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startDividendCalculationTaskErrorAction = createAction(
    START_DIVIDEND_CALCULATION_TASK_ERROR,
    props<ApplicationError>());

export const updateDividendCalculationAction = createAction(
    UPDATE_DIVIDEND_CALCULATION,
    props<DividendCalculation>());

export const updateDividendCalculationSuccessAction = createAction(
    UPDATE_DIVIDEND_CALCULATION_SUCCESS,
    props<DividendCalculation>());

export const updateDividendCalculationErrorAction = createAction(
    UPDATE_DIVIDEND_CALCULATION_ERROR,
    props<ApplicationError>());

export const removeDividendCalculationTaskAction = createAction(
    REMOVE_DIVIDEND_CALCULATION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeDividendCalculationTaskSuccessAction = createAction(
    REMOVE_DIVIDEND_CALCULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeDividendCalculationTaskErrorAction = createAction(
    REMOVE_DIVIDEND_CALCULATION_TASK_ERROR,
    props<ApplicationError>());

export const queryDividendCalculationTaskAction = createAction(
    QUERY_DIVIDEND_CALCULATION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryDividendCalculationTaskSuccessAction = createAction(
    QUERY_DIVIDEND_CALCULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryDividendCalculationTaskErrorAction = createAction(
    QUERY_DIVIDEND_CALCULATION_TASK_ERROR,
    props<ApplicationError>());

export const newDividendCalculationTaskAction = createAction(
    NEW_DIVIDEND_CALCULATION_TASK);

export const reloadDividendCalculationPageAction = createAction(
    RELOAD_DIVIDEND_CALCULATION_PAGE);

export const loadDividendCalculationAction = createAction(
    LOAD_DIVIDEND_CALCULATION,
    props<DividendCalculation>());

export const resetDividendCalculationAction = createAction(
    RESET_DIVIDEND_CALCULATION);


//  candidate
export const findDividendCalculationCandidatesAction = createAction(
    FIND_DIVIDEND_CALCULATION_CANDIDATES,
    props<DividendCalculation>());

export const findDividendCalculationCandidatesSuccessAction = createAction(
    FIND_DIVIDEND_CALCULATION_CANDIDATES_SUCCESS,
    props<{ candidates: DividendCalculationCandidate[] }>());

export const findDividendCalculationCandidatesErrorAction = createAction(
    FIND_DIVIDEND_CALCULATION_CANDIDATES_ERROR,
    props<ApplicationError>());

//  candidate summaries
export const findDividendCalculationCandidateSummariesAction = createAction(
    FIND_DIVIDEND_CALCULATION_CANDIDATE_SUMMARIES,
    props<DividendCalculation>());

export const findDividendCalculationCandidateSummariesSuccessAction = createAction(
    FIND_DIVIDEND_CALCULATION_CANDIDATE_SUMMARIES_SUCCESS,
    props<{ summaries: DividendCalculationCandidateSummary[] }>());

export const findDividendCalculationCandidateSummariesErrorAction = createAction(
    FIND_DIVIDEND_CALCULATION_CANDIDATE_SUMMARIES_ERROR,
    props<ApplicationError>());

//  payout summaries
export const findDividendCalculationPayoutSummariesAction = createAction(
    FIND_DIVIDEND_CALCULATION_PAYOUT_SUMMARIES,
    props<DividendCalculation>());

export const findDividendCalculationPayoutSummariesSuccessAction = createAction(
    FIND_DIVIDEND_CALCULATION_PAYOUT_SUMMARIES_SUCCESS,
    props<{ summaries: DividendCalculationPayoutSummary[] }>());

export const findDividendCalculationPayoutSummariesErrorAction = createAction(
    FIND_DIVIDEND_CALCULATION_PAYOUT_SUMMARIES_ERROR,
    props<ApplicationError>());

//  option

export const findDividendCalculationOptionsAction = createAction(
    FIND_DIVIDEND_CALCULATION_OPTIONS,
    props<DividendCalculation>());

export const findDividendCalculationOptionsSuccessAction = createAction(
    FIND_DIVIDEND_CALCULATION_OPTIONS_SUCCESS,
    props<{ options: DividendCalculationOption[] }>());

export const findDividendCalculationOptionsErrorAction = createAction(
    FIND_DIVIDEND_CALCULATION_OPTIONS_ERROR,
    props<ApplicationError>());

export const addDividendCalculationOptionAction = createAction(
    ADD_DIVIDEND_CALCULATION_OPTION,
    props<{ calculation: DividendCalculation, option: DividendCalculationOption }>());

export const addDividendCalculationOptionSuccessAction = createAction(
    ADD_DIVIDEND_CALCULATION_OPTION_SUCCESS,
    props<ApplicationSuccess>());

export const addDividendCalculationOptionErrorAction = createAction(
    ADD_DIVIDEND_CALCULATION_OPTION_ERROR,
    props<ApplicationError>());

export const updateDividendCalculationOptionAction = createAction(
    UPDATE_DIVIDEND_CALCULATION_OPTION,
    props<{ calculation: DividendCalculation, option: DividendCalculationOption }>());

export const updateDividendCalculationOptionSuccessAction = createAction(
    UPDATE_DIVIDEND_CALCULATION_OPTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateDividendCalculationOptionErrorAction = createAction(
    UPDATE_DIVIDEND_CALCULATION_OPTION_ERROR,
    props<ApplicationError>());

export const deleteDividendCalculationOptionAction = createAction(
    DELETE_DIVIDEND_CALCULATION_OPTION,
    props<{ calculation: DividendCalculation, option: DividendCalculationOption }>());

export const deleteDividendCalculationOptionSuccessAction = createAction(
    DELETE_DIVIDEND_CALCULATION_OPTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteDividendCalculationOptionErrorAction = createAction(
    DELETE_DIVIDEND_CALCULATION_OPTION_ERROR,
    props<ApplicationError>());

export const runDividendCalculationOptionAction = createAction(
    RUN_DIVIDEND_CALCULATION_OPTION,
    props<{ calculation: DividendCalculation, option: DividendCalculationOption }>());

export const runDividendCalculationOptionSuccessAction = createAction(
    RUN_DIVIDEND_CALCULATION_OPTION_SUCCESS,
    props<ApplicationSuccess>());

export const runDividendCalculationOptionErrorAction = createAction(
    RUN_DIVIDEND_CALCULATION_OPTION_ERROR,
    props<ApplicationError>());
export const selectDividendCalculationOptionAction = createAction(
    SELECT_DIVIDEND_CALCULATION_OPTION,
    props<{ calculation: DividendCalculation, option: DividendCalculationOption }>());

export const selectDividendCalculationOptionSuccessAction = createAction(
    SELECT_DIVIDEND_CALCULATION_OPTION_SUCCESS,
    props<ApplicationSuccess>());

export const selectDividendCalculationOptionErrorAction = createAction(
    SELECT_DIVIDEND_CALCULATION_OPTION_ERROR,
    props<ApplicationError>());

