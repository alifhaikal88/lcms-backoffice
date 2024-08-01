import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {UniversityCode, UniversityCodeResult} from '@app/shared/models/university-code.model';

export const FIND_PAGED_UNIVERSITY_CODES = '[UniversityCode] Find Paged University Codes';
export const FIND_PAGED_UNIVERSITY_CODES_SUCCESS = '[UniversityCode] Find Paged University Codes Success';
export const FIND_PAGED_UNIVERSITY_CODES_ERROR = '[UniversityCode] Find Paged University Codes Error';
export const LOOKUP_UNIVERSITY_CODES = '[UniversityCode] Lookup University Codes';
export const LOOKUP_UNIVERSITY_CODES_SUCCESS = '[UniversityCode] Lookup University Codes Success';
export const LOOKUP_UNIVERSITY_CODES_ERROR = '[UniversityCode] Lookup University Codes Error';
export const FIND_UNIVERSITY_CODE_BY_CODE = '[UniversityCode] Find University Code By Code';
export const FIND_UNIVERSITY_CODE_BY_CODE_SUCCESS = '[UniversityCode] Find University Code By Code Success';
export const FIND_UNIVERSITY_CODE_BY_CODE_ERROR = '[UniversityCode] Find University Code By Code Error';
export const SAVE_UNIVERSITY_CODE = '[UniversityCode] Save University Code';
export const SAVE_UNIVERSITY_CODE_SUCCESS = '[UniversityCode] Save University Code Success';
export const SAVE_UNIVERSITY_CODE_ERROR = '[UniversityCode] Save University Code Error';
export const UPDATE_UNIVERSITY_CODE = '[UniversityCode] Update University Code';
export const UPDATE_UNIVERSITY_CODE_SUCCESS = '[UniversityCode] Update University Code Success';
export const UPDATE_UNIVERSITY_CODE_ERROR = '[UniversityCode] Update University Code Error';
export const REMOVE_UNIVERSITY_CODE = '[UniversityCode] Remove University Code';
export const REMOVE_UNIVERSITY_CODE_SUCCESS = '[UniversityCode] Remove University Code Success';
export const REMOVE_UNIVERSITY_CODE_ERROR = '[UniversityCode] Remove University Code Error';


export const findPagedUniversityCodesAction = createAction(
    FIND_PAGED_UNIVERSITY_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedUniversityCodesSuccessAction = createAction(
    FIND_PAGED_UNIVERSITY_CODES_SUCCESS,
    props<UniversityCodeResult>());

export const findPagedUniversityCodesErrorAction = createAction(
    FIND_PAGED_UNIVERSITY_CODES_ERROR,
    props<ApplicationError>());


export const lookupUniversityCodesAction = createAction(
    LOOKUP_UNIVERSITY_CODES,
    props<{ filter: string }>());

export const lookupUniversityCodesSuccessAction = createAction(
    LOOKUP_UNIVERSITY_CODES_SUCCESS,
    props<{ choices: UniversityCode[] }>());

export const lookupUniversityCodesErrorAction = createAction(
    LOOKUP_UNIVERSITY_CODES_ERROR,
    props<ApplicationError>());

export const findUniversityCodeByCodeAction = createAction(
    FIND_UNIVERSITY_CODE_BY_CODE,
    props<{ id: number }>());

export const findUniversityCodeByCodeSuccessAction = createAction(
    FIND_UNIVERSITY_CODE_BY_CODE_SUCCESS,
    props<UniversityCode>());

export const findUniversityCodeByCodeErrorAction = createAction(
    FIND_UNIVERSITY_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveUniversityCodeAction = createAction(
    SAVE_UNIVERSITY_CODE,
    props<UniversityCode>());

export const saveUniversityCodeSuccessAction = createAction(
    SAVE_UNIVERSITY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveUniversityCodeErrorAction = createAction(
    SAVE_UNIVERSITY_CODE_ERROR,
    props<ApplicationError>());

export const updateUniversityCodeAction = createAction(
    UPDATE_UNIVERSITY_CODE,
    props<UniversityCode>());

export const updateUniversityCodeSuccessAction = createAction(
    UPDATE_UNIVERSITY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateUniversityCodeErrorAction = createAction(
    UPDATE_UNIVERSITY_CODE_ERROR,
    props<ApplicationError>());

export const removeUniversityCodeAction = createAction(
    REMOVE_UNIVERSITY_CODE,
    props<UniversityCode>());

export const removeUniversityCodeSuccessAction = createAction(
    REMOVE_UNIVERSITY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeUniversityCodeErrorAction = createAction(
    REMOVE_UNIVERSITY_CODE_ERROR,
    props<ApplicationError>());

