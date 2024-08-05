import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Department, DepartmentResult} from '@app/shared/models/department.model';

export const FIND_PAGED_DEPARTMENTS = '[Department] Find Paged Departments';
export const FIND_PAGED_DEPARTMENTS_SUCCESS = '[Department] Find Paged Departments Success';
export const FIND_PAGED_DEPARTMENTS_ERROR = '[Department] Find Paged Departments Error';
export const FIND_DEPARTMENTS = '[Department] Find Departments';
export const FIND_DEPARTMENTS_SUCCESS = '[Department] Find Departments Success';
export const FIND_DEPARTMENTS_ERROR = '[Department] Find Departments Error';
export const FIND_DEPARTMENT_BY_CODE = '[Department] Find Department By Code';
export const FIND_DEPARTMENT_BY_CODE_SUCCESS = '[Department] Find Department By Code Success';
export const FIND_DEPARTMENT_BY_CODE_ERROR = '[Department] Find Department By Code Error';
export const SAVE_DEPARTMENT = '[Department] Save Department';
export const SAVE_DEPARTMENT_SUCCESS = '[Department] Save Department Success';
export const SAVE_DEPARTMENT_ERROR = '[Department] Save Department Error';
export const UPDATE_DEPARTMENT = '[Department] Update Department';
export const UPDATE_DEPARTMENT_SUCCESS = '[Department] Update Department Success';
export const UPDATE_DEPARTMENT_ERROR = '[Department] Update Department Error';
export const REMOVE_DEPARTMENT = '[Department] Remove Department';
export const REMOVE_DEPARTMENT_SUCCESS = '[Department] Remove Department Success';
export const REMOVE_DEPARTMENT_ERROR = '[Department] Remove Department Error';


export const findPagedDepartmentsAction = createAction(
    FIND_PAGED_DEPARTMENTS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedDepartmentsSuccessAction = createAction(
    FIND_PAGED_DEPARTMENTS_SUCCESS,
    props<DepartmentResult>());

export const findPagedDepartmentsErrorAction = createAction(
    FIND_PAGED_DEPARTMENTS_ERROR,
    props<ApplicationError>());


export const findDepartmentsAction = createAction(
    FIND_DEPARTMENTS,
    props<{ filter: string }>());

export const findDepartmentsSuccessAction = createAction(
    FIND_DEPARTMENTS_SUCCESS,
    props<{ departments: Department[] }>());

export const findDepartmentsErrorAction = createAction(
    FIND_DEPARTMENTS_ERROR,
    props<ApplicationError>());

export const findDepartmentByCodeAction = createAction(
    FIND_DEPARTMENT_BY_CODE,
    props<{ code: string }>());

export const findDepartmentByCodeSuccessAction = createAction(
    FIND_DEPARTMENT_BY_CODE_SUCCESS,
    props<Department>());

export const findDepartmentByCodeErrorAction = createAction(
    FIND_DEPARTMENT_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveDepartmentAction = createAction(
    SAVE_DEPARTMENT,
    props<Department>());

export const saveDepartmentSuccessAction = createAction(
    SAVE_DEPARTMENT_SUCCESS,
    props<ApplicationSuccess>());

export const saveDepartmentErrorAction = createAction(
    SAVE_DEPARTMENT_ERROR,
    props<ApplicationError>());

export const updateDepartmentAction = createAction(
    UPDATE_DEPARTMENT,
    props<Department>());

export const updateDepartmentSuccessAction = createAction(
    UPDATE_DEPARTMENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateDepartmentErrorAction = createAction(
    UPDATE_DEPARTMENT_ERROR,
    props<ApplicationError>());

export const removeDepartmentAction = createAction(
    REMOVE_DEPARTMENT,
    props<Department>());

export const removeDepartmentSuccessAction = createAction(
    REMOVE_DEPARTMENT_SUCCESS,
    props<ApplicationSuccess>());

export const removeDepartmentErrorAction = createAction(
    REMOVE_DEPARTMENT_ERROR,
    props<ApplicationError>());

