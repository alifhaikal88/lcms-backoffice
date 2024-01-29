import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Department, DepartmentResult} from '@app/shared/models/department.model';

export const FIND_PAGED_STATE_CODES = '[Department] Find Paged State Codes';
export const FIND_PAGED_STATE_CODES_SUCCESS = '[Department] Find Paged State Codes Success';
export const FIND_PAGED_STATE_CODES_ERROR = '[Department] Find Paged State Codes Error';
export const FIND_STATE_CODES = '[Department] Find State Codes';
export const FIND_STATE_CODES_SUCCESS = '[Department] Find State Codes Success';
export const FIND_STATE_CODES_ERROR = '[Department] Find State Codes Error';
export const FIND_STATE_CODE_BY_CODE = '[Department] Find State Code By Code';
export const FIND_STATE_CODE_BY_CODE_SUCCESS = '[Department] Find State Code By Code Success';
export const FIND_STATE_CODE_BY_CODE_ERROR = '[Department] Find State Code By Code Error';
export const SAVE_STATE_CODE = '[Department] Save State Code';
export const SAVE_STATE_CODE_SUCCESS = '[Department] Save State Code Success';
export const SAVE_STATE_CODE_ERROR = '[Department] Save State Code Error';
export const UPDATE_STATE_CODE = '[Department] Update State Code';
export const UPDATE_STATE_CODE_SUCCESS = '[Department] Update State Code Success';
export const UPDATE_STATE_CODE_ERROR = '[Department] Update State Code Error';
export const REMOVE_STATE_CODE = '[Department] Remove State Code';
export const REMOVE_STATE_CODE_SUCCESS = '[Department] Remove State Code Success';
export const REMOVE_STATE_CODE_ERROR = '[Department] Remove State Code Error';


export const findPagedDepartmentsAction = createAction(
    FIND_PAGED_STATE_CODES,
    props<{ filter: string, page: number }>());

export const findPagedDepartmentsSuccessAction = createAction(
    FIND_PAGED_STATE_CODES_SUCCESS,
    props<DepartmentResult>());

export const findPagedDepartmentsErrorAction = createAction(
    FIND_PAGED_STATE_CODES_ERROR,
    props<ApplicationError>());


export const findDepartmentsAction = createAction(
    FIND_STATE_CODES,
    props<{ filter: string }>());

export const findDepartmentsSuccessAction = createAction(
    FIND_STATE_CODES_SUCCESS,
    props<{ departments: Department[] }>());

export const findDepartmentsErrorAction = createAction(
    FIND_STATE_CODES_ERROR,
    props<ApplicationError>());

export const findDepartmentByCodeAction = createAction(
    FIND_STATE_CODE_BY_CODE,
    props<{ code: string }>());

export const findDepartmentByCodeSuccessAction = createAction(
    FIND_STATE_CODE_BY_CODE_SUCCESS,
    props<Department>());

export const findDepartmentByCodeErrorAction = createAction(
    FIND_STATE_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveDepartmentAction = createAction(
    SAVE_STATE_CODE,
    props<Department>());

export const saveDepartmentSuccessAction = createAction(
    SAVE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveDepartmentErrorAction = createAction(
    SAVE_STATE_CODE_ERROR,
    props<ApplicationError>());

export const updateDepartmentAction = createAction(
    UPDATE_STATE_CODE,
    props<Department>());

export const updateDepartmentSuccessAction = createAction(
    UPDATE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateDepartmentErrorAction = createAction(
    UPDATE_STATE_CODE_ERROR,
    props<ApplicationError>());

export const removeDepartmentAction = createAction(
    REMOVE_STATE_CODE,
    props<Department>());

export const removeDepartmentSuccessAction = createAction(
    REMOVE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeDepartmentErrorAction = createAction(
    REMOVE_STATE_CODE_ERROR,
    props<ApplicationError>());

