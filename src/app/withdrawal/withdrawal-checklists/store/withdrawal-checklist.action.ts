import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {WithdrawalChecklist, WithdrawalChecklistResult} from "@app/shared/models/withdrawal-checklist.model";

export const FIND_PAGED_WITHDRAWAL_CHECKLISTS = '[WithdrawalChecklist] Find Paged WithdrawalChecklists';
export const FIND_PAGED_WITHDRAWAL_CHECKLISTS_SUCCESS = '[WithdrawalChecklist] Find Paged WithdrawalChecklists Success';
export const FIND_PAGED_WITHDRAWAL_CHECKLISTS_ERROR = '[WithdrawalChecklist] Find Paged WithdrawalChecklists Error';
export const LOOKUP_WITHDRAWAL_CHECKLISTS = '[WithdrawalChecklist] Lookup WithdrawalChecklists';
export const LOOKUP_WITHDRAWAL_CHECKLISTS_SUCCESS = '[WithdrawalChecklist] Lookup WithdrawalChecklists Success';
export const LOOKUP_WITHDRAWAL_CHECKLISTS_ERROR = '[WithdrawalChecklist] Lookup WithdrawalChecklists Error';
export const FIND_WITHDRAWAL_CHECKLIST_BY_ID = '[WithdrawalChecklist] Find WithdrawalChecklist By Id ';
export const FIND_WITHDRAWAL_CHECKLIST_BY_ID_SUCCESS = '[WithdrawalChecklist] Find WithdrawalChecklist By Id Success';
export const FIND_WITHDRAWAL_CHECKLIST_BY_ID_ERROR = '[WithdrawalChecklist] Find WithdrawalChecklist By Id Error';
export const UPDATE_WITHDRAWAL_CHECKLIST = '[WithdrawalChecklist] Update WithdrawalChecklist';
export const UPDATE_WITHDRAWAL_CHECKLIST_SUCCESS = '[WithdrawalChecklist] Update WithdrawalChecklist Success';
export const UPDATE_WITHDRAWAL_CHECKLIST_ERROR = '[WithdrawalChecklist] Update WithdrawalChecklist Error';
// business


// navigate
export const NAVIGATE_TO_WITHDRAWAL_CHECKLIST = '[WithdrawalChecklist] Navigate to WithdrawalChecklist';
export const NAVIGATE_TO_WITHDRAWAL_CHECKLISTS = '[WithdrawalChecklist] Navigate to WithdrawalChecklist';

export const findPagedWithdrawalChecklistsAction = createAction(
    FIND_PAGED_WITHDRAWAL_CHECKLISTS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedWithdrawalChecklistsSuccessAction = createAction(
    FIND_PAGED_WITHDRAWAL_CHECKLISTS_SUCCESS,
    props<WithdrawalChecklistResult>());

export const findPagedWithdrawalChecklistsErrorAction = createAction(
    FIND_PAGED_WITHDRAWAL_CHECKLISTS_ERROR,
    props<ApplicationError>());
export const lookupWithdrawalChecklistsAction = createAction(
    LOOKUP_WITHDRAWAL_CHECKLISTS,
    props<{ filter: string }>());

export const lookupWithdrawalChecklistsSuccessAction = createAction(
    LOOKUP_WITHDRAWAL_CHECKLISTS_SUCCESS,
    props<{ choices: WithdrawalChecklist[] }>());

export const lookupWithdrawalChecklistsErrorAction = createAction(
    LOOKUP_WITHDRAWAL_CHECKLISTS_ERROR,
    props<ApplicationError>());

export const findWithdrawalChecklistByIdAction = createAction(
    FIND_WITHDRAWAL_CHECKLIST_BY_ID,
    props<{ id: number }>());

export const findWithdrawalChecklistByIdSuccessAction = createAction(
    FIND_WITHDRAWAL_CHECKLIST_BY_ID_SUCCESS,
    props<WithdrawalChecklist>());

export const findWithdrawalChecklistByIdErrorAction = createAction(
    FIND_WITHDRAWAL_CHECKLIST_BY_ID_ERROR,
    props<ApplicationError>());

export const updateWithdrawalChecklistAction = createAction(
    UPDATE_WITHDRAWAL_CHECKLIST,
    props<WithdrawalChecklist>());

export const updateWithdrawalChecklistSuccessAction = createAction(
    UPDATE_WITHDRAWAL_CHECKLIST_SUCCESS,
    props<ApplicationSuccess>());

export const updateWithdrawalChecklistErrorAction = createAction(
    UPDATE_WITHDRAWAL_CHECKLIST_ERROR,
    props<ApplicationError>());


// related


// navigate
export const navigateToWithdrawalChecklistAction = createAction(
    NAVIGATE_TO_WITHDRAWAL_CHECKLIST,
    props<{ id: number }>());

export const navigateToWithdrawalChecklistsAction = createAction(
    NAVIGATE_TO_WITHDRAWAL_CHECKLISTS);
