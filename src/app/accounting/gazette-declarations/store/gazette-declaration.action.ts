import {createAction, props} from '@ngrx/store';
import {
    GazetteDeclaration,
    GazetteDeclarationRecordSummary,
    GazetteDeclarationRecordSummaryResult,
    GazetteDeclarationResult,
    GazetteDeclarationTaskSummary,
    GazetteDeclarationTaskSummaryResult
} from '@app/shared/models/gazette-declaration.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {GazetteDeclarationTaskStarter} from "@app/shared/models/gazette-declaration-task-starter.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {GazetteDeclarationAccount} from "@app/shared/models/gazette-declaration-account.model";
import {GazetteDeclarationVoucher} from "@app/shared/models/gazette-declaration-voucher.model";
import {GazetteDeclarationTransaction} from "@app/shared/models/gazette-declaration-transaction.model";
import {GazetteDeclarationDocument} from "@app/shared/models/gazette-declaration-document.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Voucher} from "@app/shared/models/voucher.model";

export const FIND_ASSIGNED_GAZETTE_DECLARATIONS = '[GazetteDeclaration] Find Assigned GazetteDeclarations';
export const FIND_ASSIGNED_GAZETTE_DECLARATIONS_SUCCESS = '[GazetteDeclaration] Find Assigned GazetteDeclarations Success';
export const FIND_ASSIGNED_GAZETTE_DECLARATIONS_ERROR = '[GazetteDeclaration] Find Assigned GazetteDeclarations Error';
export const FIND_POOLED_GAZETTE_DECLARATIONS = '[GazetteDeclaration] Find Pooled GazetteDeclarations';
export const FIND_POOLED_GAZETTE_DECLARATIONS_SUCCESS = '[GazetteDeclaration] Find Pooled GazetteDeclarations Success';
export const FIND_POOLED_GAZETTE_DECLARATIONS_ERROR = '[GazetteDeclaration] Find Pooled GazetteDeclarations Error';
export const FIND_ARCHIVED_GAZETTE_DECLARATIONS = '[GazetteDeclaration] Find Archived GazetteDeclarations';
export const FIND_ARCHIVED_GAZETTE_DECLARATIONS_SUCCESS = '[GazetteDeclaration] Find Archived GazetteDeclarations Success';
export const FIND_ARCHIVED_GAZETTE_DECLARATIONS_ERROR = '[GazetteDeclaration] Find Archived GazetteDeclarations Error';
export const COUNT_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Count  GazetteDeclarations Task';
export const COUNT_GAZETTE_DECLARATION_TASK_SUCCESS = '[GazetteDeclaration] Count  GazetteDeclarations Task Success';
export const COUNT_GAZETTE_DECLARATION_TASK_ERROR = '[GazetteDeclaration] Count  GazetteDeclarations Task Error';

export const FIND_GAZETTE_DECLARATION_TASK_BY_TASK_ID = '[GazetteDeclaration] Find GazetteDeclaration Task By Task Id';
export const FIND_GAZETTE_DECLARATION_TASK_BY_TASK_ID_SUCCESS = '[GazetteDeclaration] Find GazetteDeclaration Task By Task Id Success';
export const FIND_GAZETTE_DECLARATION_TASK_BY_TASK_ID_ERROR = '[GazetteDeclaration] Find GazetteDeclaration Task By Task Id Error';
export const FIND_GAZETTE_DECLARATION_RECORD_BY_RECORD_ID = '[GazetteDeclaration] Find GazetteDeclaration Record By Record Id';
export const FIND_GAZETTE_DECLARATION_RECORD_BY_RECORD_ID_SUCCESS = '[GazetteDeclaration] Find GazetteDeclaration Record By Record Id Success';
export const FIND_GAZETTE_DECLARATION_RECORD_BY_RECORD_ID_ERROR = '[GazetteDeclaration] Find GazetteDeclaration Record By Record Id Error';
export const START_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Start GazetteDeclaration Task';
export const START_GAZETTE_DECLARATION_TASK_SUCCESS = '[GazetteDeclaration] Start GazetteDeclaration Task Success';
export const START_GAZETTE_DECLARATION_TASK_ERROR = '[GazetteDeclaration] Start GazetteDeclaration Task Error';
export const CLAIM_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Claim GazetteDeclaration Task';
export const CLAIM_GAZETTE_DECLARATION_TASK_SUCCESS = '[GazetteDeclaration] Claim GazetteDeclaration Task Success';
export const RELEASE_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Release GazetteDeclaration Task';
export const RELEASE_GAZETTE_DECLARATION_TASK_SUCCESS = '[GazetteDeclaration] Release GazetteDeclaration Task Success';
export const COMPLETE_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Complete GazetteDeclaration Task';
export const COMPLETE_AND_PRINT_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Complete And Print GazetteDeclaration Task';
export const COMPLETE_GAZETTE_DECLARATION_TASK_SUCCESS = '[GazetteDeclaration] Complete GazetteDeclaration Task Success';
export const COMPLETE_GAZETTE_DECLARATION_TASK_ERROR = '[GazetteDeclaration] Complete GazetteDeclaration Task Error';
export const CANCEL_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Cancel GazetteDeclaration Task';
export const CANCEL_GAZETTE_DECLARATION_TASK_SUCCESS = '[GazetteDeclaration] Cancel GazetteDeclaration Task Success';
export const CANCEL_GAZETTE_DECLARATION_TASK_ERROR = '[GazetteDeclaration] Cancel GazetteDeclaration Task Error';
export const REMOVE_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Remove GazetteDeclaration Task';
export const REMOVE_GAZETTE_DECLARATION_TASK_SUCCESS = '[GazetteDeclaration] Remove GazetteDeclaration Task Success';
export const REMOVE_GAZETTE_DECLARATION_TASK_ERROR = '[GazetteDeclaration] Remove GazetteDeclaration Task Error';

export const FIND_PAGED_GAZETTE_DECLARATIONS = '[GazetteDeclaration] Find Paged GazetteDeclarations';
export const FIND_PAGED_GAZETTE_DECLARATIONS_SUCCESS = '[GazetteDeclaration] Find Paged GazetteDeclarations Success';
export const FIND_PAGED_GAZETTE_DECLARATIONS_ERROR = '[GazetteDeclaration] Find Paged GazetteDeclarations Error';
export const FIND_GAZETTE_DECLARATION_BY_REFERENCE_NO = '[GazetteDeclaration] Find Assigned GazetteDeclaration By Reference No';
export const FIND_GAZETTE_DECLARATION_BY_REFERENCE_NO_SUCCESS = '[GazetteDeclaration] Find Assigned GazetteDeclaration By Reference No Success';
export const FIND_GAZETTE_DECLARATION_BY_REFERENCE_NO_ERROR = '[GazetteDeclaration] Find Assigned GazetteDeclaration By Reference No Error';
export const UPDATE_GAZETTE_DECLARATION = '[GazetteDeclaration] Update GazetteDeclaration';
export const UPDATE_GAZETTE_DECLARATION_SUCCESS = '[GazetteDeclaration] Update GazetteDeclaration Success';
export const UPDATE_GAZETTE_DECLARATION_ERROR = '[GazetteDeclaration] Update GazetteDeclaration Error';

export const QUERY_GAZETTE_DECLARATION_TASK = '[GazetteDeclaration] Query GazetteDeclaration task';
export const QUERY_GAZETTE_DECLARATION_TASK_SUCCESS = '[GazetteDeclaration] Query GazetteDeclaration task success';
export const QUERY_GAZETTE_DECLARATION_TASK_ERROR = '[GazetteDeclaration] Query GazetteDeclaration task error';
export const LOAD_GAZETTE_DECLARATION = '[GazetteDeclaration] Load GazetteDeclaration';
export const RESET_GAZETTE_DECLARATION = '[GazetteDeclaration] Reset GazetteDeclaration';

// related
// account
export const FIND_GAZETTE_DECLARATION_ACCOUNTS = '[GazetteDeclaration] Find GazetteDeclaration Account';
export const FIND_GAZETTE_DECLARATION_ACCOUNTS_SUCCESS = '[GazetteDeclaration] Find GazetteDeclaration Account  Success';
export const FIND_GAZETTE_DECLARATION_ACCOUNTS_ERROR = '[GazetteDeclaration] Find GazetteDeclaration Account  Error';
// voucher
export const FIND_GAZETTE_DECLARATION_VOUCHERS = '[GazetteDeclaration] Find GazetteDeclaration Voucher';
export const FIND_GAZETTE_DECLARATION_VOUCHERS_SUCCESS = '[GazetteDeclaration] Find GazetteDeclaration Voucher  Success';
export const FIND_GAZETTE_DECLARATION_VOUCHERS_ERROR = '[GazetteDeclaration] Find GazetteDeclaration Voucher  Error';

// transactions
export const FIND_GAZETTE_DECLARATION_TRANSACTIONS = '[GazetteDeclaration] Find Gazette Declaration Transactions';
export const FIND_GAZETTE_DECLARATION_TRANSACTIONS_SUCCESS = '[GazetteDeclaration] Find Gazette Declaration TransactionsSuccess';
export const FIND_GAZETTE_DECLARATION_TRANSACTIONS_ERROR = '[GazetteDeclaration] Find Gazette Declaration Transactions Error';
export const ADD_GAZETTE_DECLARATION_TRANSACTION = '[GazetteDeclaration] Add Gazette Declaration Transaction';
export const ADD_GAZETTE_DECLARATION_TRANSACTION_SUCCESS = '[GazetteDeclaration] Add Gazette Declaration Transaction Success';
export const ADD_GAZETTE_DECLARATION_TRANSACTION_ERROR = '[GazetteDeclaration] Add Gazette Declaration Transaction Error';
export const UPDATE_GAZETTE_DECLARATION_TRANSACTION = '[GazetteDeclaration] Update Gazette Declaration Transaction';
export const UPDATE_GAZETTE_DECLARATION_TRANSACTION_SUCCESS = '[GazetteDeclaration] Update Gazette Declaration Transaction Success';
export const UPDATE_GAZETTE_DECLARATION_TRANSACTION_ERROR = '[GazetteDeclaration] Update Gazette Declaration Transaction Error';
export const DELETE_GAZETTE_DECLARATION_TRANSACTION = '[GazetteDeclaration] Delete Gazette Declaration Transaction';
export const DELETE_GAZETTE_DECLARATION_TRANSACTION_SUCCESS = '[GazetteDeclaration] Delete Gazette Declaration Transaction Success';
export const DELETE_GAZETTE_DECLARATION_TRANSACTION_ERROR = '[GazetteDeclaration] Delete Gazette Declaration Transaction Error';

// documents
export const FIND_GAZETTE_DECLARATION_DOCUMENTS = '[GazetteDeclaration] Find  Gazette Declaration Doc';
export const FIND_GAZETTE_DECLARATION_DOCUMENTS_SUCCESS = '[GazetteDeclaration] Find  Gazette Declaration Doc By Id Success';
export const FIND_GAZETTE_DECLARATION_DOCUMENTS_ERROR = '[GazetteDeclaration] Find  Gazette Declaration Doc By Id Error';
// todo: add, delete

// dormant accounts and vouchers
export const FIND_DORMANT_CONTRIBUTOR_ACCOUNTS = '[GazetteDeclaration] Find dormant contributor accounts';
export const FIND_DORMANT_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[GazetteDeclaration] Find dormant contributor accounts success';
export const FIND_DORMANT_CONTRIBUTOR_ACCOUNTS_ERROR = '[GazetteDeclaration] Find dormant contributor accounts error';
export const FIND_DORMANT_VOUCHERS = '[GazetteDeclaration] Find dormant vouchers';
export const FIND_DORMANT_VOUCHERS_SUCCESS = '[GazetteDeclaration] Find dormant vouchers success';
export const FIND_DORMANT_VOUCHERS_ERROR = '[GazetteDeclaration] Find dormant vouchers error';


export const findGazetteDeclarationByReferenceNoAction = createAction(
    FIND_GAZETTE_DECLARATION_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findGazetteDeclarationByReferenceNoSuccessAction = createAction(
    FIND_GAZETTE_DECLARATION_BY_REFERENCE_NO_SUCCESS,
    props<GazetteDeclaration>());

export const findGazetteDeclarationByReferenceNoErrorAction = createAction(
    FIND_GAZETTE_DECLARATION_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedGazetteDeclarationsAction = createAction(
    FIND_ASSIGNED_GAZETTE_DECLARATIONS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedGazetteDeclarationsSuccessAction = createAction(
    FIND_ASSIGNED_GAZETTE_DECLARATIONS_SUCCESS,
    props<GazetteDeclarationTaskSummaryResult>());

export const findAssignedGazetteDeclarationsErrorAction = createAction(
    FIND_ASSIGNED_GAZETTE_DECLARATIONS_ERROR,
    props<ApplicationError>());

export const findPooledGazetteDeclarationsAction = createAction(
    FIND_POOLED_GAZETTE_DECLARATIONS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledGazetteDeclarationsSuccessAction = createAction(
    FIND_POOLED_GAZETTE_DECLARATIONS_SUCCESS,
    props<GazetteDeclarationTaskSummaryResult>());

export const findPooledGazetteDeclarationsErrorAction = createAction(
    FIND_POOLED_GAZETTE_DECLARATIONS_ERROR,
    props<ApplicationError>());

export const findArchivedGazetteDeclarationsAction = createAction(
    FIND_ARCHIVED_GAZETTE_DECLARATIONS,
    props<{ filter: string, fromDate: Date, toDate: Date, flowState: FlowState, limit: number, page: number }>());

export const findArchivedGazetteDeclarationsSuccessAction = createAction(
    FIND_ARCHIVED_GAZETTE_DECLARATIONS_SUCCESS,
    props<GazetteDeclarationRecordSummaryResult>());

export const findArchivedGazetteDeclarationsErrorAction = createAction(
    FIND_ARCHIVED_GAZETTE_DECLARATIONS_ERROR,
    props<ApplicationError>());

export const countGazetteDeclarationTaskAction = createAction(
    COUNT_GAZETTE_DECLARATION_TASK);

export const countGazetteDeclarationTaskSuccessAction = createAction(
    COUNT_GAZETTE_DECLARATION_TASK_SUCCESS,
    props<TaskCount>());

export const countGazetteDeclarationTaskErrorAction = createAction(
    COUNT_GAZETTE_DECLARATION_TASK_ERROR,
    props<ApplicationError>());


export const findPagedGazetteDeclarationsAction = createAction(
    FIND_PAGED_GAZETTE_DECLARATIONS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedGazetteDeclarationsSuccessAction = createAction(
    FIND_PAGED_GAZETTE_DECLARATIONS_SUCCESS,
    props<GazetteDeclarationResult>());

export const findPagedGazetteDeclarationsErrorAction = createAction(
    FIND_PAGED_GAZETTE_DECLARATIONS_ERROR,
    props<ApplicationError>());

export const findGazetteDeclarationTaskByTaskIdAction = createAction(
    FIND_GAZETTE_DECLARATION_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findGazetteDeclarationTaskByTaskIdSuccessAction = createAction(
    FIND_GAZETTE_DECLARATION_TASK_BY_TASK_ID_SUCCESS,
    props<GazetteDeclarationTaskSummary>());

export const findGazetteDeclarationTaskByTaskIdErrorAction = createAction(
    FIND_GAZETTE_DECLARATION_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const findGazetteDeclarationRecordByRecordIdAction = createAction(
    FIND_GAZETTE_DECLARATION_RECORD_BY_RECORD_ID,
    props<{ recordId: string }>());

export const findGazetteDeclarationRecordByRecordIdSuccessAction = createAction(
    FIND_GAZETTE_DECLARATION_RECORD_BY_RECORD_ID_SUCCESS,
    props<GazetteDeclarationRecordSummary>());

export const findGazetteDeclarationRecordByRecordIdErrorAction = createAction(
    FIND_GAZETTE_DECLARATION_RECORD_BY_RECORD_ID_ERROR,
    props<ApplicationError>());

export const claimGazetteDeclarationTaskAction = createAction(
    CLAIM_GAZETTE_DECLARATION_TASK,
    props<{ taskId: string }>());

export const claimGazetteDeclarationTaskSuccessAction = createAction(
    CLAIM_GAZETTE_DECLARATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const releaseGazetteDeclarationTaskAction = createAction(
    RELEASE_GAZETTE_DECLARATION_TASK,
    props<{ taskId: string }>());

export const releaseGazetteDeclarationTaskSuccessAction = createAction(
    RELEASE_GAZETTE_DECLARATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeGazetteDeclarationTaskAction = createAction(
    COMPLETE_GAZETTE_DECLARATION_TASK,
    props<{ taskId: string }>());

export const completeGazetteDeclarationTaskSuccessAction = createAction(
    COMPLETE_GAZETTE_DECLARATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelGazetteDeclarationTaskAction = createAction(
    CANCEL_GAZETTE_DECLARATION_TASK,
    props<GazetteDeclarationTaskSummary>());

export const cancelGazetteDeclarationTaskSuccessAction = createAction(
    CANCEL_GAZETTE_DECLARATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelGazetteDeclarationTaskErrorAction = createAction(
    CANCEL_GAZETTE_DECLARATION_TASK_ERROR,
    props<ApplicationError>());

export const startGazetteDeclarationTaskAction = createAction(
    START_GAZETTE_DECLARATION_TASK,
    props<GazetteDeclarationTaskStarter>());

export const startGazetteDeclarationTaskSuccessAction = createAction(
    START_GAZETTE_DECLARATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startGazetteDeclarationTaskErrorAction = createAction(
    START_GAZETTE_DECLARATION_TASK_ERROR,
    props<ApplicationError>());

export const updateGazetteDeclarationAction = createAction(
    UPDATE_GAZETTE_DECLARATION,
    props<GazetteDeclaration>());

export const updateGazetteDeclarationSuccessAction = createAction(
    UPDATE_GAZETTE_DECLARATION_SUCCESS,
    props<GazetteDeclaration>());

export const updateGazetteDeclarationErrorAction = createAction(
    UPDATE_GAZETTE_DECLARATION_ERROR,
    props<ApplicationError>());

export const removeGazetteDeclarationTaskAction = createAction(
    REMOVE_GAZETTE_DECLARATION_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeGazetteDeclarationTaskSuccessAction = createAction(
    REMOVE_GAZETTE_DECLARATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeGazetteDeclarationTaskErrorAction = createAction(
    REMOVE_GAZETTE_DECLARATION_TASK_ERROR,
    props<ApplicationError>());

export const queryGazetteDeclarationTaskAction = createAction(
    QUERY_GAZETTE_DECLARATION_TASK,
    props<{ taskId: string, body: TaskQuerier }>());

export const QueryGazetteDeclarationTaskSuccessAction = createAction(
    QUERY_GAZETTE_DECLARATION_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const queryGazetteDeclarationTaskErrorAction = createAction(
    QUERY_GAZETTE_DECLARATION_TASK_ERROR,
    props<ApplicationError>());

export const loadGazetteDeclarationAction = createAction(
    LOAD_GAZETTE_DECLARATION,
    props<GazetteDeclaration>());

export const resetGazetteDeclarationAction = createAction(
    RESET_GAZETTE_DECLARATION);


//  account
export const findGazetteDeclarationAccountsAction = createAction(
    FIND_GAZETTE_DECLARATION_ACCOUNTS,
    props<GazetteDeclaration>());

export const findGazetteDeclarationAccountsSuccessAction = createAction(
    FIND_GAZETTE_DECLARATION_ACCOUNTS_SUCCESS,
    props<{ accounts: GazetteDeclarationAccount[] }>());

export const findGazetteDeclarationAccountsErrorAction = createAction(
    FIND_GAZETTE_DECLARATION_ACCOUNTS_ERROR,
    props<ApplicationError>());

//  voucher
export const findGazetteDeclarationVouchersAction = createAction(
    FIND_GAZETTE_DECLARATION_VOUCHERS,
    props<GazetteDeclaration>());

export const findGazetteDeclarationVouchersSuccessAction = createAction(
    FIND_GAZETTE_DECLARATION_VOUCHERS_SUCCESS,
    props<{ vouchers: GazetteDeclarationVoucher[] }>());

export const findGazetteDeclarationVouchersErrorAction = createAction(
    FIND_GAZETTE_DECLARATION_VOUCHERS_ERROR,
    props<ApplicationError>());

//  transaction
export const findGazetteDeclarationTransactionsAction = createAction(
    FIND_GAZETTE_DECLARATION_TRANSACTIONS,
    props<GazetteDeclaration>());

export const findGazetteDeclarationTransactionsSuccessAction = createAction(
    FIND_GAZETTE_DECLARATION_TRANSACTIONS_SUCCESS,
    props<{ transactions: GazetteDeclarationTransaction[] }>());

export const findGazetteDeclarationTransactionsErrorAction = createAction(
    FIND_GAZETTE_DECLARATION_TRANSACTIONS_ERROR,
    props<ApplicationError>());

export const addGazetteDeclarationTransactionAction = createAction(
    ADD_GAZETTE_DECLARATION_TRANSACTION,
    props<{
        declaration: GazetteDeclaration,
        transaction: GazetteDeclarationTransaction
    }>());

export const addGazetteDeclarationTransactionSuccessAction = createAction(
    ADD_GAZETTE_DECLARATION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const addGazetteDeclarationTransactionErrorAction = createAction(
    ADD_GAZETTE_DECLARATION_TRANSACTION_ERROR,
    props<ApplicationError>());

export const updateGazetteDeclarationTransactionAction = createAction(
    UPDATE_GAZETTE_DECLARATION_TRANSACTION,
    props<{
        declaration: GazetteDeclaration,
        transaction: GazetteDeclarationTransaction
    }>());

export const updateGazetteDeclarationTransactionSuccessAction = createAction(
    UPDATE_GAZETTE_DECLARATION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateGazetteDeclarationTransactionErrorAction = createAction(
    UPDATE_GAZETTE_DECLARATION_TRANSACTION_ERROR,
    props<ApplicationError>());

export const deleteGazetteDeclarationTransactionAction = createAction(
    DELETE_GAZETTE_DECLARATION_TRANSACTION,
    props<{
        declaration: GazetteDeclaration,
        transaction: GazetteDeclarationTransaction
    }>());

export const deleteGazetteDeclarationTransactionSuccessAction = createAction(
    DELETE_GAZETTE_DECLARATION_TRANSACTION_SUCCESS,
    props<ApplicationSuccess>());

export const deleteGazetteDeclarationTransactionErrorAction = createAction(
    DELETE_GAZETTE_DECLARATION_TRANSACTION_ERROR,
    props<ApplicationError>());


// documents
export const findGazetteDeclarationDocumentsAction = createAction(
    FIND_GAZETTE_DECLARATION_DOCUMENTS,
    props<GazetteDeclaration>());

export const findGazetteDeclarationDocumentsSuccessAction = createAction(
    FIND_GAZETTE_DECLARATION_DOCUMENTS_SUCCESS,
    props<{ documents: GazetteDeclarationDocument[] }>());

export const findGazetteDeclarationDocumentsErrorAction = createAction(
    FIND_GAZETTE_DECLARATION_DOCUMENTS_ERROR,
    props<ApplicationError>());

// dormant accounts, vouchers
export const findDormantContributorAccountsAction = createAction(
    FIND_DORMANT_CONTRIBUTOR_ACCOUNTS,
    props<{ declarationDate: Date }>());

export const findDormantContributorAccountsSuccessAction = createAction(
    FIND_DORMANT_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<{ accounts: ContributorAccount[] }>());

export const findDormantContributorAccountsErrorAction = createAction(
    FIND_DORMANT_CONTRIBUTOR_ACCOUNTS_ERROR,
    props<ApplicationError>());

export const findDormantVouchersAction = createAction(
    FIND_DORMANT_VOUCHERS,
    props<{ declarationDate: Date }>());

export const findDormantVouchersSuccessAction = createAction(
    FIND_DORMANT_VOUCHERS_SUCCESS,
    props<{ vouchers: Voucher[] }>());

export const findDormantVouchersErrorAction = createAction(
    FIND_DORMANT_VOUCHERS_ERROR,
    props<ApplicationError>());
