import {createAction, props} from '@ngrx/store';
import {
    DividendSimulation,
    DividendSimulationRecordSummary,
    DividendSimulationRecordSummaryResult,
    DividendSimulationResult,
    DividendSimulationTaskSummary,
    DividendSimulationTaskSummaryResult
} from '@app/shared/models/dividend-simulation.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {DividendSimulationTaskStarter} from "@app/shared/models/dividend-simulation-task-starter.model";

export const FIND_ASSIGNED_DIVIDEND_SIMULATIONS = '[DividendSimulation] Find Assigned DividendSimulations';
export const FIND_ASSIGNED_DIVIDEND_SIMULATIONS_SUCCESS = '[DividendSimulation] Find Assigned DividendSimulations Success';
export const FIND_ASSIGNED_DIVIDEND_SIMULATIONS_ERROR = '[DividendSimulation] Find Assigned DividendSimulations Error';
export const FIND_POOLED_DIVIDEND_SIMULATIONS = '[DividendSimulation] Find Pooled DividendSimulations';
export const FIND_POOLED_DIVIDEND_SIMULATIONS_SUCCESS = '[DividendSimulation] Find Pooled DividendSimulations Success';
export const FIND_POOLED_DIVIDEND_SIMULATIONS_ERROR = '[DividendSimulation] Find Pooled DividendSimulations Error';

export const FIND_RECORD_DIVIDEND_SIMULATIONS = '[DividendSimulation] Find Archived DividendSimulations';
export const FIND_RECORD_DIVIDEND_SIMULATIONS_SUCCESS = '[DividendSimulation] Find Archived DividendSimulations Success';
export const FIND_RECORD_DIVIDEND_SIMULATIONS_ERROR = '[DividendSimulation] Find Archived DividendSimulations Error';

export const FIND_ARCHIVED_DIVIDEND_SIMULATIONS = '[DividendSimulation] Find Archived DividendSimulations';
export const FIND_ARCHIVED_DIVIDEND_SIMULATIONS_SUCCESS = '[DividendSimulation] Find Archived DividendSimulations Success';
export const FIND_ARCHIVED_DIVIDEND_SIMULATIONS_ERROR = '[DividendSimulation] Find Archived DividendSimulations Error';

export const COUNT_ASSIGNED_DIVIDEND_SIMULATION = '[DividendSimulation] Count Assigned DividendSimulations';
export const COUNT_ASSIGNED_DIVIDEND_SIMULATION_SUCCESS = '[DividendSimulation] Count Assigned DividendSimulations Success';
export const COUNT_ASSIGNED_DIVIDEND_SIMULATION_ERROR = '[DividendSimulation] Count Assigned DividendSimulations Error';
export const COUNT_POOLED_DIVIDEND_SIMULATION = '[DividendSimulation] Count Pooled DividendSimulations';
export const COUNT_POOLED_DIVIDEND_SIMULATION_SUCCESS = '[DividendSimulation] Count Pooled DividendSimulations Success';
export const COUNT_POOLED_DIVIDEND_SIMULATION_ERROR = '[DividendSimulation] Count Pooled DividendSimulations Error';

export const FIND_DIVIDEND_SIMULATION_TASK_BY_TASK_ID = '[DividendSimulation] Find DividendSimulation Task By Task Id';
export const FIND_DIVIDEND_SIMULATION_TASK_BY_TASK_ID_SUCCESS = '[DividendSimulation] Find DividendSimulation Task By Task Id Success';
export const FIND_DIVIDEND_SIMULATION_TASK_BY_TASK_ID_ERROR = '[DividendSimulation] Find DividendSimulation Task By Task Id Error';
export const FIND_DIVIDEND_SIMULATION_RECORD_BY_RECORD_ID = '[DividendSimulation] Find DividendSimulation Record By Record Id';
export const FIND_DIVIDEND_SIMULATION_RECORD_BY_RECORD_ID_SUCCESS = '[DividendSimulation] Find DividendSimulation Record By Record Id Success';
export const FIND_DIVIDEND_SIMULATION_RECORD_BY_RECORD_ID_ERROR = '[DividendSimulation] Find DividendSimulation Record By Record Id Error';
export const START_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] Start DividendSimulation Task';
export const START_DIVIDEND_SIMULATION_TASK_SUCCESS = '[DividendSimulation] Start DividendSimulation Task Success';
export const START_DIVIDEND_SIMULATION_TASK_ERROR = '[DividendSimulation] Start DividendSimulation Task Error';
export const CLAIM_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] Claim DividendSimulation Task';
export const CLAIM_DIVIDEND_SIMULATION_TASK_SUCCESS = '[DividendSimulation] Claim DividendSimulation Task Success';
export const RELEASE_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] Release DividendSimulation Task';
export const RELEASE_DIVIDEND_SIMULATION_TASK_SUCCESS = '[DividendSimulation] Release DividendSimulation Task Success';
export const COMPLETE_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] Complete DividendSimulation Task';
export const COMPLETE_AND_PRINT_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] Complete And Print DividendSimulation Task';
export const COMPLETE_DIVIDEND_SIMULATION_TASK_SUCCESS = '[DividendSimulation] Complete DividendSimulation Task Success';
export const COMPLETE_DIVIDEND_SIMULATION_TASK_ERROR = '[DividendSimulation] Complete DividendSimulation Task Error';
export const CANCEL_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] Cancel DividendSimulation Task';
export const CANCEL_DIVIDEND_SIMULATION_TASK_SUCCESS = '[DividendSimulation] Cancel DividendSimulation Task Success';
export const CANCEL_DIVIDEND_SIMULATION_TASK_ERROR = '[DividendSimulation] Cancel DividendSimulation Task Error';
export const REMOVE_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] Remove DividendSimulation Task';
export const REMOVE_DIVIDEND_SIMULATION_TASK_SUCCESS = '[DividendSimulation] Remove DividendSimulation Task Success';
export const REMOVE_DIVIDEND_SIMULATION_TASK_ERROR = '[DividendSimulation] Remove DividendSimulation Task Error';

export const FIND_PAGED_DIVIDEND_SIMULATIONS = '[DividendSimulation] Find Paged DividendSimulations';
export const FIND_PAGED_DIVIDEND_SIMULATIONS_SUCCESS = '[DividendSimulation] Find Paged DividendSimulations Success';
export const FIND_PAGED_DIVIDEND_SIMULATIONS_ERROR = '[DividendSimulation] Find Paged DividendSimulations Error';
export const FIND_DIVIDEND_SIMULATION_BY_REFERENCE_NO = '[DividendSimulation] Find Assigned DividendSimulation By Reference No';
export const FIND_DIVIDEND_SIMULATION_BY_REFERENCE_NO_SUCCESS = '[DividendSimulation] Find Assigned DividendSimulation By Reference No Success';
export const FIND_DIVIDEND_SIMULATION_BY_REFERENCE_NO_ERROR = '[DividendSimulation] Find Assigned DividendSimulation By Reference No Error';
export const UPDATE_DIVIDEND_SIMULATION = '[DividendSimulation] Update DividendSimulation';
export const UPDATE_DIVIDEND_SIMULATION_SUCCESS = '[DividendSimulation] Update DividendSimulation Success';
export const UPDATE_DIVIDEND_SIMULATION_ERROR = '[DividendSimulation] Update DividendSimulation Error';

export const QUERY_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] Query DividendSimulation task';
export const QUERY_DIVIDEND_SIMULATION_TASK_SUCCESS = '[DividendSimulation] Query DividendSimulation task success';
export const QUERY_DIVIDEND_SIMULATION_TASK_ERROR = '[DividendSimulation] Query DividendSimulation task error';
export const NEW_DIVIDEND_SIMULATION_TASK = '[DividendSimulation] New DividendSimulation';
export const RELOAD_DIVIDEND_SIMULATION_PAGE = '[DividendSimulation] Reload DividendSimulation page';
export const LOAD_DIVIDEND_SIMULATION = '[DividendSimulation] Load DividendSimulation';
export const RESET_DIVIDEND_SIMULATION = '[DividendSimulation] Reset DividendSimulation';

// transaction
export const FIND_DIVIDEND_SIMULATION_TRANSACTIONS = '[DividendSimulation] Find DividendSimulation Transaction';
export const FIND_DIVIDEND_SIMULATION_TRANSACTIONS_SUCCESS = '[DividendSimulation] Find DividendSimulation Transaction  Success';
export const FIND_DIVIDEND_SIMULATION_TRANSACTIONS_ERROR = '[DividendSimulation] Find DividendSimulation Transaction  Error';
export const ADD_DIVIDEND_SIMULATION_TRANSACTION = '[DividendSimulation] Add DividendSimulation Transaction';
export const ADD_DIVIDEND_SIMULATION_TRANSACTION_SUCCESS = '[DividendSimulation] Add DividendSimulation Transaction  Success';
export const ADD_DIVIDEND_SIMULATION_TRANSACTION_ERROR = '[DividendSimulation] Add DividendSimulation Transaction  Error';
export const UPDATE_DIVIDEND_SIMULATION_TRANSACTION = '[DividendSimulation] Update DividendSimulation Transaction';
export const UPDATE_DIVIDEND_SIMULATION_TRANSACTION_SUCCESS = '[DividendSimulation] Update DividendSimulation Transaction  Success';
export const UPDATE_DIVIDEND_SIMULATION_TRANSACTION_ERROR = '[DividendSimulation] Update DividendSimulation Transaction  Error';
export const DELETE_DIVIDEND_SIMULATION_TRANSACTION = '[DividendSimulation] Delete DividendSimulation Transaction';
export const DELETE_DIVIDEND_SIMULATION_TRANSACTION_SUCCESS = '[DividendSimulation] Delete DividendSimulation Transaction  Success';
export const DELETE_DIVIDEND_SIMULATION_TRANSACTION_ERROR = '[DividendSimulation] Delete DividendSimulation Transaction  Error';

export const findDividendSimulationByReferenceNoAction = createAction(
    FIND_DIVIDEND_SIMULATION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findDividendSimulationByReferenceNoSuccessAction = createAction(
    FIND_DIVIDEND_SIMULATION_BY_REFERENCE_NO_SUCCESS,
    props<DividendSimulation>());

export const findDividendSimulationByReferenceNoErrorAction = createAction(
    FIND_DIVIDEND_SIMULATION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findRecordDividendSimulationsAction = createAction(
    FIND_RECORD_DIVIDEND_SIMULATIONS,
    props<{
        filter: string,
        page: number,
        flowState: FlowState,
        fromDate: Date,
        toDate: Date
    }>());

export const findRecordDividendSimulationsSuccessAction = createAction(
    FIND_RECORD_DIVIDEND_SIMULATIONS_SUCCESS,
    props<DividendSimulationRecordSummaryResult>());

export const findRecordDividendSimulationsErrorAction = createAction(
    FIND_RECORD_DIVIDEND_SIMULATIONS_ERROR,
    props<ApplicationError>());

export const findAssignedDividendSimulationsAction = createAction(
    FIND_ASSIGNED_DIVIDEND_SIMULATIONS,
    props<{ filter?: string, page?: number }>());

export const findAssignedDividendSimulationsSuccessAction = createAction(
    FIND_ASSIGNED_DIVIDEND_SIMULATIONS_SUCCESS,
    props<DividendSimulationTaskSummaryResult>());

export const findAssignedDividendSimulationsErrorAction = createAction(
    FIND_ASSIGNED_DIVIDEND_SIMULATIONS_ERROR,
    props<ApplicationError>());

export const findPooledDividendSimulationsAction = createAction(
    FIND_POOLED_DIVIDEND_SIMULATIONS,
    props<{ filter: string, page: number }>());

export const findPooledDividendSimulationsSuccessAction = createAction(
    FIND_POOLED_DIVIDEND_SIMULATIONS_SUCCESS,
    props<DividendSimulationTaskSummaryResult>());

export const findPooledDividendSimulationsErrorAction = createAction(
    FIND_POOLED_DIVIDEND_SIMULATIONS_ERROR,
    props<ApplicationError>());

export const findArchivedDividendSimulationsAction = createAction(
    FIND_ARCHIVED_DIVIDEND_SIMULATIONS,
    props<{ filter: string, page: number, fromDate: Date, toDate: Date }>());

export const findArchivedDividendSimulationsSuccessAction = createAction(
    FIND_ARCHIVED_DIVIDEND_SIMULATIONS_SUCCESS,
    props<DividendSimulationRecordSummaryResult>());

export const findArchivedDividendSimulationsErrorAction = createAction(
    FIND_ARCHIVED_DIVIDEND_SIMULATIONS_ERROR,
    props<ApplicationError>());

export const countAssignedDividendSimulationAction = createAction(
    COUNT_ASSIGNED_DIVIDEND_SIMULATION);

export const countAssignedDividendSimulationSuccessAction = createAction(
    COUNT_ASSIGNED_DIVIDEND_SIMULATION_SUCCESS,
    props<{ count: number }>());

export const countAssignedDividendSimulationErrorAction = createAction(
    COUNT_ASSIGNED_DIVIDEND_SIMULATION_ERROR,
    props<ApplicationError>());

export const countPooledDividendSimulationAction = createAction(
    COUNT_POOLED_DIVIDEND_SIMULATION);

export const countPooledDividendSimulationSuccessAction = createAction(
    COUNT_POOLED_DIVIDEND_SIMULATION_SUCCESS,
    props<{ count: number }>());

export const countPooledDividendSimulationErrorAction = createAction(
    COUNT_POOLED_DIVIDEND_SIMULATION_ERROR,
    props<ApplicationError>());

export const findPagedDividendSimulationsAction = createAction(
    FIND_PAGED_DIVIDEND_SIMULATIONS,
    props<{ filter: string, page: number }>());

export const findPagedDividendSimulationsSuccessAction = createAction(
    FIND_PAGED_DIVIDEND_SIMULATIONS_SUCCESS,
    props<DividendSimulationResult>());

export const findPagedDividendSimulationsErrorAction = createAction(
    FIND_PAGED_DIVIDEND_SIMULATIONS_ERROR,
    props<ApplicationError>());

export const findDividendSimulationTaskByTaskIdAction = createAction(
    FIND_DIVIDEND_SIMULATION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findDividendSimulationTaskByTaskIdSuccessAction = createAction(
    FIND_DIVIDEND_SIMULATION_TASK_BY_TASK_ID_SUCCESS,
    props<DividendSimulationTaskSummary>());

export const findDividendSimulationTaskByTaskIdErrorAction = createAction(
    FIND_DIVIDEND_SIMULATION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findDividendSimulationRecordByRecordIdAction = createAction(
    FIND_DIVIDEND_SIMULATION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findDividendSimulationRecordByRecordIdSuccessAction = createAction(
    FIND_DIVIDEND_SIMULATION_RECORD_BY_RECORD_ID_SUCCESS,
    props<DividendSimulationRecordSummary>());

export const findDividendSimulationRecordByRecordIdErrorAction = createAction(
    FIND_DIVIDEND_SIMULATION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimDividendSimulationTaskAction = createAction(
    CLAIM_DIVIDEND_SIMULATION_TASK,
    props<{ taskId: string }>());

export const claimDividendSimulationTaskSuccessAction = createAction(
    CLAIM_DIVIDEND_SIMULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseDividendSimulationTaskAction = createAction(
    RELEASE_DIVIDEND_SIMULATION_TASK,
    props<{ taskId: string }>());

export const releaseDividendSimulationTaskSuccessAction = createAction(
    RELEASE_DIVIDEND_SIMULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeDividendSimulationTaskAction = createAction(
    COMPLETE_DIVIDEND_SIMULATION_TASK,
    props<{ taskId: string }>());

export const completeDividendSimulationTaskSuccessAction = createAction(
    COMPLETE_DIVIDEND_SIMULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDividendSimulationTaskAction = createAction(
    CANCEL_DIVIDEND_SIMULATION_TASK,
    props<DividendSimulationTaskSummary>());

export const cancelDividendSimulationTaskSuccessAction = createAction(
    CANCEL_DIVIDEND_SIMULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelDividendSimulationTaskErrorAction = createAction(
    CANCEL_DIVIDEND_SIMULATION_TASK_ERROR,
    props<ApplicationError>());

export const startDividendSimulationTaskAction = createAction(
    START_DIVIDEND_SIMULATION_TASK,
    props<DividendSimulationTaskStarter>());

export const startDividendSimulationTaskSuccessAction = createAction(
    START_DIVIDEND_SIMULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startDividendSimulationTaskErrorAction = createAction(
    START_DIVIDEND_SIMULATION_TASK_ERROR,
    props<ApplicationError>());

export const updateDividendSimulationAction = createAction(
    UPDATE_DIVIDEND_SIMULATION,
    props<DividendSimulation>());

export const updateDividendSimulationSuccessAction = createAction(
    UPDATE_DIVIDEND_SIMULATION_SUCCESS,
    props<DividendSimulation>());

export const updateDividendSimulationErrorAction = createAction(
    UPDATE_DIVIDEND_SIMULATION_ERROR,
    props<ApplicationError>());

export const removeDividendSimulationTaskAction = createAction(
    REMOVE_DIVIDEND_SIMULATION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeDividendSimulationTaskSuccessAction = createAction(
    REMOVE_DIVIDEND_SIMULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeDividendSimulationTaskErrorAction = createAction(
    REMOVE_DIVIDEND_SIMULATION_TASK_ERROR,
    props<ApplicationError>());

export const queryDividendSimulationTaskAction = createAction(
    QUERY_DIVIDEND_SIMULATION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryDividendSimulationTaskSuccessAction = createAction(
    QUERY_DIVIDEND_SIMULATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryDividendSimulationTaskErrorAction = createAction(
    QUERY_DIVIDEND_SIMULATION_TASK_ERROR,
    props<ApplicationError>());

export const newDividendSimulationTaskAction = createAction(
    NEW_DIVIDEND_SIMULATION_TASK);

export const reloadDividendSimulationPageAction = createAction(
    RELOAD_DIVIDEND_SIMULATION_PAGE);

export const loadDividendSimulationAction = createAction(
    LOAD_DIVIDEND_SIMULATION,
    props<DividendSimulation>());

export const resetDividendSimulationAction = createAction(
    RESET_DIVIDEND_SIMULATION);

//  transaction

// export const findDividendSimulationTransactionsAction = createAction(
//     FIND_DIVIDEND_SIMULATION_TRANSACTIONS,
//     props<DividendSimulation>());
//
// export const findDividendSimulationTransactionsSuccessAction = createAction(
//     FIND_DIVIDEND_SIMULATION_TRANSACTIONS_SUCCESS,
//     props<{ transactions: DividendSimulationTransaction[] }>());
//
// export const findDividendSimulationTransactionsErrorAction = createAction(
//     FIND_DIVIDEND_SIMULATION_TRANSACTIONS_ERROR,
//     props<ApplicationError>());
//
// export const addDividendSimulationTransactionAction = createAction(
//     ADD_DIVIDEND_SIMULATION_TRANSACTION,
//     props<{ journal: DividendSimulation, transaction: DividendSimulationTransaction }>());
//
// export const addDividendSimulationTransactionSuccessAction = createAction(
//     ADD_DIVIDEND_SIMULATION_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const addDividendSimulationTransactionErrorAction = createAction(
//     ADD_DIVIDEND_SIMULATION_TRANSACTION_ERROR,
//     props<ApplicationError>());
//
// export const updateDividendSimulationTransactionAction = createAction(
//     UPDATE_DIVIDEND_SIMULATION_TRANSACTION,
//     props<{ journal: DividendSimulation, transaction: DividendSimulationTransaction }>());
//
// export const updateDividendSimulationTransactionSuccessAction = createAction(
//     UPDATE_DIVIDEND_SIMULATION_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const updateDividendSimulationTransactionErrorAction = createAction(
//     UPDATE_DIVIDEND_SIMULATION_TRANSACTION_ERROR,
//     props<ApplicationError>());
//
// export const deleteDividendSimulationTransactionAction = createAction(
//     DELETE_DIVIDEND_SIMULATION_TRANSACTION,
//     props<{ journal: DividendSimulation, transaction: DividendSimulationTransaction }>());
//
// export const deleteDividendSimulationTransactionSuccessAction = createAction(
//     DELETE_DIVIDEND_SIMULATION_TRANSACTION_SUCCESS,
//     props<ApplicationSuccess>());
//
// export const deleteDividendSimulationTransactionErrorAction = createAction(
//     DELETE_DIVIDEND_SIMULATION_TRANSACTION_ERROR,
//     props<ApplicationError>());

