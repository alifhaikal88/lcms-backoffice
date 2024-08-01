import {createAction, props} from '@ngrx/store';
import {
    PartnerGarnishment,
    PartnerGarnishmentRecordSummary,
    PartnerGarnishmentRecordSummaryResult,
    PartnerGarnishmentResult,
    PartnerGarnishmentTaskSummary,
    PartnerGarnishmentTaskSummaryResult
} from '@app/shared/models/partner-garnishment.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {PartnerGarnishmentTaskStarter} from "@app/shared/models/partner-garnishment-task-starter.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {PartnerGarnishmentTransaction} from "@app/shared/models/partner-garnishment-transaction.model";
import {PartnerGarnishmentDocument} from "@app/shared/models/partner-garnishment-document.model";

export const FIND_ASSIGNED_PARTNER_GARNISHMENTS = '[PartnerGarnishment] Find Assigned PartnerGarnishments';
export const FIND_ASSIGNED_PARTNER_GARNISHMENTS_SUCCESS = '[PartnerGarnishment] Find Assigned PartnerGarnishments Success';
export const FIND_ASSIGNED_PARTNER_GARNISHMENTS_ERROR = '[PartnerGarnishment] Find Assigned PartnerGarnishments Error';
export const FIND_POOLED_PARTNER_GARNISHMENTS = '[PartnerGarnishment] Find Pooled PartnerGarnishments';
export const FIND_POOLED_PARTNER_GARNISHMENTS_SUCCESS = '[PartnerGarnishment] Find Pooled PartnerGarnishments Success';
export const FIND_POOLED_PARTNER_GARNISHMENTS_ERROR = '[PartnerGarnishment] Find Pooled PartnerGarnishments Error';
export const FIND_ARCHIVED_PARTNER_GARNISHMENTS = '[PartnerGarnishment] Find Archived PartnerGarnishments';
export const FIND_ARCHIVED_PARTNER_GARNISHMENTS_SUCCESS = '[PartnerGarnishment] Find Archived PartnerGarnishments Success';
export const FIND_ARCHIVED_PARTNER_GARNISHMENTS_ERROR = '[PartnerGarnishment] Find Archived PartnerGarnishments Error';
export const COUNT_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Count  PartnerGarnishments Task';
export const COUNT_PARTNER_GARNISHMENT_TASK_SUCCESS = '[PartnerGarnishment] Count  PartnerGarnishments Task Success';
export const COUNT_PARTNER_GARNISHMENT_TASK_ERROR = '[PartnerGarnishment] Count  PartnerGarnishments Task Error';

export const FIND_PARTNER_GARNISHMENT_TASK_BY_TASK_ID = '[PartnerGarnishment] Find PartnerGarnishment Task By Task Id';
export const FIND_PARTNER_GARNISHMENT_TASK_BY_TASK_ID_SUCCESS = '[PartnerGarnishment] Find PartnerGarnishment Task By Task Id Success';
export const FIND_PARTNER_GARNISHMENT_TASK_BY_TASK_ID_ERROR = '[PartnerGarnishment] Find PartnerGarnishment Task By Task Id Error';
export const FIND_PARTNER_GARNISHMENT_RECORD_BY_RECORD_ID = '[PartnerGarnishment] Find PartnerGarnishment Record By Record Id';
export const FIND_PARTNER_GARNISHMENT_RECORD_BY_RECORD_ID_SUCCESS = '[PartnerGarnishment] Find PartnerGarnishment Record By Record Id Success';
export const FIND_PARTNER_GARNISHMENT_RECORD_BY_RECORD_ID_ERROR = '[PartnerGarnishment] Find PartnerGarnishment Record By Record Id Error';
export const START_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Start PartnerGarnishment Task';
export const START_PARTNER_GARNISHMENT_TASK_SUCCESS = '[PartnerGarnishment] Start PartnerGarnishment Task Success';
export const START_PARTNER_GARNISHMENT_TASK_ERROR = '[PartnerGarnishment] Start PartnerGarnishment Task Error';
export const CLAIM_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Claim PartnerGarnishment Task';
export const CLAIM_PARTNER_GARNISHMENT_TASK_SUCCESS = '[PartnerGarnishment] Claim PartnerGarnishment Task Success';
export const RELEASE_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Release PartnerGarnishment Task';
export const RELEASE_PARTNER_GARNISHMENT_TASK_SUCCESS = '[PartnerGarnishment] Release PartnerGarnishment Task Success';
export const COMPLETE_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Complete PartnerGarnishment Task';
export const COMPLETE_AND_PRINT_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Complete And Print PartnerGarnishment Task';
export const COMPLETE_PARTNER_GARNISHMENT_TASK_SUCCESS = '[PartnerGarnishment] Complete PartnerGarnishment Task Success';
export const COMPLETE_PARTNER_GARNISHMENT_TASK_ERROR = '[PartnerGarnishment] Complete PartnerGarnishment Task Error';
export const CANCEL_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Cancel PartnerGarnishment Task';
export const CANCEL_PARTNER_GARNISHMENT_TASK_SUCCESS = '[PartnerGarnishment] Cancel PartnerGarnishment Task Success';
export const CANCEL_PARTNER_GARNISHMENT_TASK_ERROR = '[PartnerGarnishment] Cancel PartnerGarnishment Task Error';
export const REMOVE_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Remove PartnerGarnishment Task';
export const REMOVE_PARTNER_GARNISHMENT_TASK_SUCCESS = '[PartnerGarnishment] Remove PartnerGarnishment Task Success';
export const REMOVE_PARTNER_GARNISHMENT_TASK_ERROR = '[PartnerGarnishment] Remove PartnerGarnishment Task Error';

export const FIND_PAGED_PARTNER_GARNISHMENTS = '[PartnerGarnishment] Find Paged PartnerGarnishments';
export const FIND_PAGED_PARTNER_GARNISHMENTS_SUCCESS = '[PartnerGarnishment] Find Paged PartnerGarnishments Success';
export const FIND_PAGED_PARTNER_GARNISHMENTS_ERROR = '[PartnerGarnishment] Find Paged PartnerGarnishments Error';
export const FIND_PARTNER_GARNISHMENT_BY_REFERENCE_NO = '[PartnerGarnishment] Find Assigned PartnerGarnishment By Reference No';
export const FIND_PARTNER_GARNISHMENT_BY_REFERENCE_NO_SUCCESS = '[PartnerGarnishment] Find Assigned PartnerGarnishment By Reference No Success';
export const FIND_PARTNER_GARNISHMENT_BY_REFERENCE_NO_ERROR = '[PartnerGarnishment] Find Assigned PartnerGarnishment By Reference No Error';
export const UPDATE_PARTNER_GARNISHMENT = '[PartnerGarnishment] Update PartnerGarnishment';
export const UPDATE_PARTNER_GARNISHMENT_SUCCESS = '[PartnerGarnishment] Update PartnerGarnishment Success';
export const UPDATE_PARTNER_GARNISHMENT_ERROR = '[PartnerGarnishment] Update PartnerGarnishment Error';

export const QUERY_PARTNER_GARNISHMENT_TASK = '[PartnerGarnishment] Query PartnerGarnishment task';
export const QUERY_PARTNER_GARNISHMENT_TASK_SUCCESS = '[PartnerGarnishment] Query PartnerGarnishment task success';
export const QUERY_PARTNER_GARNISHMENT_TASK_ERROR = '[PartnerGarnishment] Query PartnerGarnishment task error';
export const LOAD_PARTNER_GARNISHMENT = '[PartnerGarnishment] Load PartnerGarnishment';
export const RESET_PARTNER_GARNISHMENT = '[PartnerGarnishment] Reset PartnerGarnishment';

// related
// transactions
export const FIND_PARTNER_GARNISHMENT_TRANSACTIONS = '[PartnerGarnishment] Find Partner_Garnishment Transactions';
export const FIND_PARTNER_GARNISHMENT_TRANSACTIONS_SUCCESS = '[PartnerGarnishment] Find Partner_Garnishment TransactionsSuccess';
export const FIND_PARTNER_GARNISHMENT_TRANSACTIONS_ERROR = '[PartnerGarnishment] Find Partner_Garnishment Transactions Error';
export const ADD_PARTNER_GARNISHMENT_TRANSACTION = '[PartnerGarnishment] Add Partner_Garnishment Transaction';
export const ADD_PARTNER_GARNISHMENT_TRANSACTION_SUCCESS = '[PartnerGarnishment] Add Partner_Garnishment Transaction Success';
export const ADD_PARTNER_GARNISHMENT_TRANSACTION_ERROR = '[PartnerGarnishment] Add Partner_Garnishment Transaction Error';
export const UPDATE_PARTNER_GARNISHMENT_TRANSACTION = '[PartnerGarnishment] Update Partner_Garnishment Transaction';
export const UPDATE_PARTNER_GARNISHMENT_TRANSACTION_SUCCESS = '[PartnerGarnishment] Update Partner_Garnishment Transaction Success';
export const UPDATE_PARTNER_GARNISHMENT_TRANSACTION_ERROR = '[PartnerGarnishment] Update Partner_Garnishment Transaction Error';
export const DELETE_PARTNER_GARNISHMENT_TRANSACTION = '[PartnerGarnishment] Delete Partner_Garnishment Transaction';
export const DELETE_PARTNER_GARNISHMENT_TRANSACTION_SUCCESS = '[PartnerGarnishment] Delete Partner_Garnishment Transaction Success';
export const DELETE_PARTNER_GARNISHMENT_TRANSACTION_ERROR = '[PartnerGarnishment] Delete Partner_Garnishment Transaction Error';

// documents
export const FIND_PARTNER_GARNISHMENT_DOCUMENTS = '[PartnerGarnishment] Find  Partner_Garnishment Doc';
export const FIND_PARTNER_GARNISHMENT_DOCUMENTS_SUCCESS = '[PartnerGarnishment] Find  Partner_Garnishment Doc By Id Success';
export const FIND_PARTNER_GARNISHMENT_DOCUMENTS_ERROR = '[PartnerGarnishment] Find  Partner_Garnishment Doc By Id Error';
// todo: add, delete


export const findPartnerGarnishmentByReferenceNoAction = createAction(
    FIND_PARTNER_GARNISHMENT_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findPartnerGarnishmentByReferenceNoSuccessAction = createAction(
    FIND_PARTNER_GARNISHMENT_BY_REFERENCE_NO_SUCCESS,
    props<PartnerGarnishment>());

export const findPartnerGarnishmentByReferenceNoErrorAction = createAction(
    FIND_PARTNER_GARNISHMENT_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedPartnerGarnishmentsAction = createAction(
    FIND_ASSIGNED_PARTNER_GARNISHMENTS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedPartnerGarnishmentsSuccessAction = createAction(
    FIND_ASSIGNED_PARTNER_GARNISHMENTS_SUCCESS,
    props<PartnerGarnishmentTaskSummaryResult>());

export const findAssignedPartnerGarnishmentsErrorAction = createAction(
    FIND_ASSIGNED_PARTNER_GARNISHMENTS_ERROR,
    props<ApplicationError>());

export const findPooledPartnerGarnishmentsAction = createAction(
    FIND_POOLED_PARTNER_GARNISHMENTS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledPartnerGarnishmentsSuccessAction = createAction(
    FIND_POOLED_PARTNER_GARNISHMENTS_SUCCESS,
    props<PartnerGarnishmentTaskSummaryResult>());

export const findPooledPartnerGarnishmentsErrorAction = createAction(
    FIND_POOLED_PARTNER_GARNISHMENTS_ERROR,
    props<ApplicationError>());

export const findArchivedPartnerGarnishmentsAction = createAction(
    FIND_ARCHIVED_PARTNER_GARNISHMENTS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number }>());

export const findArchivedPartnerGarnishmentsSuccessAction = createAction(
    FIND_ARCHIVED_PARTNER_GARNISHMENTS_SUCCESS,
    props<PartnerGarnishmentRecordSummaryResult>());

export const findArchivedPartnerGarnishmentsErrorAction = createAction(
    FIND_ARCHIVED_PARTNER_GARNISHMENTS_ERROR,
    props<ApplicationError>());

export const countPartnerGarnishmentTaskAction = createAction(
    COUNT_PARTNER_GARNISHMENT_TASK);

export const countPartnerGarnishmentTaskSuccessAction = createAction(
    COUNT_PARTNER_GARNISHMENT_TASK_SUCCESS,
    props<TaskCount>());

export const countPartnerGarnishmentTaskErrorAction = createAction(
    COUNT_PARTNER_GARNISHMENT_TASK_ERROR,
    props<ApplicationError>());


export const findPagedPartnerGarnishmentsAction = createAction(
    FIND_PAGED_PARTNER_GARNISHMENTS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedPartnerGarnishmentsSuccessAction = createAction(
    FIND_PAGED_PARTNER_GARNISHMENTS_SUCCESS,
    props<PartnerGarnishmentResult>());

export const findPagedPartnerGarnishmentsErrorAction = createAction(
    FIND_PAGED_PARTNER_GARNISHMENTS_ERROR,
    props<ApplicationError>());

export const findPartnerGarnishmentTaskByTaskIdAction = createAction(
    FIND_PARTNER_GARNISHMENT_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findPartnerGarnishmentTaskByTaskIdSuccessAction = createAction(
    FIND_PARTNER_GARNISHMENT_TASK_BY_TASK_ID_SUCCESS,
    props<PartnerGarnishmentTaskSummary>());

export const findPartnerGarnishmentTaskByTaskIdErrorAction = createAction(
    FIND_PARTNER_GARNISHMENT_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findPartnerGarnishmentRecordByRecordIdAction = createAction(
    FIND_PARTNER_GARNISHMENT_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findPartnerGarnishmentRecordByRecordIdSuccessAction = createAction(
    FIND_PARTNER_GARNISHMENT_RECORD_BY_RECORD_ID_SUCCESS,
    props<PartnerGarnishmentRecordSummary>());

export const findPartnerGarnishmentRecordByRecordIdErrorAction = createAction(
    FIND_PARTNER_GARNISHMENT_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimPartnerGarnishmentTaskAction = createAction(
    CLAIM_PARTNER_GARNISHMENT_TASK,
    props<{ taskId: string }>());

export const claimPartnerGarnishmentTaskSuccessAction = createAction(
    CLAIM_PARTNER_GARNISHMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releasePartnerGarnishmentTaskAction = createAction(
    RELEASE_PARTNER_GARNISHMENT_TASK,
    props<{ taskId: string }>());

export const releasePartnerGarnishmentTaskSuccessAction = createAction(
    RELEASE_PARTNER_GARNISHMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completePartnerGarnishmentTaskAction = createAction(
    COMPLETE_PARTNER_GARNISHMENT_TASK,
    props<{ taskId: string }>());

export const completePartnerGarnishmentTaskSuccessAction = createAction(
    COMPLETE_PARTNER_GARNISHMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelPartnerGarnishmentTaskAction = createAction(
    CANCEL_PARTNER_GARNISHMENT_TASK,
    props<PartnerGarnishmentTaskSummary>());

export const cancelPartnerGarnishmentTaskSuccessAction = createAction(
    CANCEL_PARTNER_GARNISHMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelPartnerGarnishmentTaskErrorAction = createAction(
    CANCEL_PARTNER_GARNISHMENT_TASK_ERROR,
    props<ApplicationError>());

export const startPartnerGarnishmentTaskAction = createAction(
    START_PARTNER_GARNISHMENT_TASK,
    props<PartnerGarnishmentTaskStarter>());

export const startPartnerGarnishmentTaskSuccessAction = createAction(
    START_PARTNER_GARNISHMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startPartnerGarnishmentTaskErrorAction = createAction(
    START_PARTNER_GARNISHMENT_TASK_ERROR,
    props<ApplicationError>());

export const updatePartnerGarnishmentAction = createAction(
    UPDATE_PARTNER_GARNISHMENT,
    props<PartnerGarnishment>());

export const updatePartnerGarnishmentSuccessAction = createAction(
    UPDATE_PARTNER_GARNISHMENT_SUCCESS,
    props<PartnerGarnishment>());

export const updatePartnerGarnishmentErrorAction = createAction(
    UPDATE_PARTNER_GARNISHMENT_ERROR,
    props<ApplicationError>());

export const removePartnerGarnishmentTaskAction = createAction(
    REMOVE_PARTNER_GARNISHMENT_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removePartnerGarnishmentTaskSuccessAction = createAction(
    REMOVE_PARTNER_GARNISHMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removePartnerGarnishmentTaskErrorAction = createAction(
    REMOVE_PARTNER_GARNISHMENT_TASK_ERROR,
    props<ApplicationError>());

export const queryPartnerGarnishmentTaskAction = createAction(
    QUERY_PARTNER_GARNISHMENT_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryPartnerGarnishmentTaskSuccessAction = createAction(
    QUERY_PARTNER_GARNISHMENT_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryPartnerGarnishmentTaskErrorAction = createAction(
    QUERY_PARTNER_GARNISHMENT_TASK_ERROR,
    props<ApplicationError>());

export const loadPartnerGarnishmentAction = createAction(
    LOAD_PARTNER_GARNISHMENT,
    props<PartnerGarnishment>());

export const resetPartnerGarnishmentAction = createAction(
    RESET_PARTNER_GARNISHMENT);

//  transaction
export const findPartnerGarnishmentTransactionsAction = createAction(
    FIND_PARTNER_GARNISHMENT_TRANSACTIONS,
    props<PartnerGarnishment>());

export const findPartnerGarnishmentTransactionsSuccessAction = createAction(
    FIND_PARTNER_GARNISHMENT_TRANSACTIONS_SUCCESS,
    props<{ transactions: PartnerGarnishmentTransaction[] }>());

export const findPartnerGarnishmentTransactionsErrorAction = createAction(
    FIND_PARTNER_GARNISHMENT_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addPartnerGarnishmentTransactionAction = createAction(
    ADD_PARTNER_GARNISHMENT_TRANSACTION,
    props<{
        garnishment: PartnerGarnishment,
        transaction: PartnerGarnishmentTransaction
    }>());

export const addPartnerGarnishmentTransactionSuccessAction = createAction(
    ADD_PARTNER_GARNISHMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addPartnerGarnishmentTransactionErrorAction = createAction(
    ADD_PARTNER_GARNISHMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updatePartnerGarnishmentTransactionAction = createAction(
    UPDATE_PARTNER_GARNISHMENT_TRANSACTION,
    props<{
        garnishment: PartnerGarnishment,
        transaction: PartnerGarnishmentTransaction
    }>());

export const updatePartnerGarnishmentTransactionSuccessAction = createAction(
    UPDATE_PARTNER_GARNISHMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updatePartnerGarnishmentTransactionErrorAction = createAction(
    UPDATE_PARTNER_GARNISHMENT_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deletePartnerGarnishmentTransactionAction = createAction(
    DELETE_PARTNER_GARNISHMENT_TRANSACTION,
    props<{
        garnishment: PartnerGarnishment,
        transaction: PartnerGarnishmentTransaction
    }>());

export const deletePartnerGarnishmentTransactionSuccessAction = createAction(
    DELETE_PARTNER_GARNISHMENT_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deletePartnerGarnishmentTransactionErrorAction = createAction(
    DELETE_PARTNER_GARNISHMENT_TRANSACTION_ERROR,
    props<ApplicationError>());


// documents
export const findPartnerGarnishmentDocumentsAction = createAction(
    FIND_PARTNER_GARNISHMENT_DOCUMENTS,
    props<PartnerGarnishment>());

export const findPartnerGarnishmentDocumentsSuccessAction = createAction(
    FIND_PARTNER_GARNISHMENT_DOCUMENTS_SUCCESS,
    props<{ documents: PartnerGarnishmentDocument[] }>());

export const findPartnerGarnishmentDocumentsErrorAction = createAction(
    FIND_PARTNER_GARNISHMENT_DOCUMENTS_ERROR,
    props<ApplicationError>());

