import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {SectionCode, SectionCodeResult} from '@app/shared/models/section-code.model';

export const FIND_PAGED_SECTION_CODES = '[SectionCode] Find Paged Section Codes';
export const FIND_PAGED_SECTION_CODES_SUCCESS = '[SectionCode] Find Paged Section Codes Success';
export const FIND_PAGED_SECTION_CODES_ERROR = '[SectionCode] Find Paged Section Codes Error';
export const FIND_SECTION_CODES = '[SectionCode] Find Section Codes';
export const FIND_SECTION_CODES_SUCCESS = '[SectionCode] Find Section Codes Success';
export const FIND_SECTION_CODES_ERROR = '[SectionCode] Find Section Codes Error';
export const FIND_SECTION_CODE_BY_CODE = '[SectionCode] Find Section Code By Code';
export const FIND_SECTION_CODE_BY_CODE_SUCCESS = '[SectionCode] Find Section Code By Code Success';
export const FIND_SECTION_CODE_BY_CODE_ERROR = '[SectionCode] Find Section Code By Code Error';
export const SAVE_SECTION_CODE = '[SectionCode] Save Section Code';
export const SAVE_SECTION_CODE_SUCCESS = '[SectionCode] Save Section Code Success';
export const SAVE_SECTION_CODE_ERROR = '[SectionCode] Save Section Code Error';
export const UPDATE_SECTION_CODE = '[SectionCode] Update Section Code';
export const UPDATE_SECTION_CODE_SUCCESS = '[SectionCode] Update Section Code Success';
export const UPDATE_SECTION_CODE_ERROR = '[SectionCode] Update Section Code Error';
export const REMOVE_SECTION_CODE = '[SectionCode] Remove Section Code';
export const REMOVE_SECTION_CODE_SUCCESS = '[SectionCode] Remove Section Code Success';
export const REMOVE_SECTION_CODE_ERROR = '[SectionCode] Remove Section Code Error';


export const findPagedSectionCodesAction = createAction(
    FIND_PAGED_SECTION_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedSectionCodesSuccessAction = createAction(
    FIND_PAGED_SECTION_CODES_SUCCESS,
    props<SectionCodeResult>());

export const findPagedSectionCodesErrorAction = createAction(
    FIND_PAGED_SECTION_CODES_ERROR,
    props<ApplicationError>());


export const findSectionCodesAction = createAction(
    FIND_SECTION_CODES,
    props<{ filter: string }>());

export const findSectionCodesSuccessAction = createAction(
    FIND_SECTION_CODES_SUCCESS,
    props<{ sectionCodes: SectionCode[] }>());

export const findSectionCodesErrorAction = createAction(
    FIND_SECTION_CODES_ERROR,
    props<ApplicationError>());

export const findSectionCodeByCodeAction = createAction(
    FIND_SECTION_CODE_BY_CODE,
    props<{ id: number }>());

export const findSectionCodeByCodeSuccessAction = createAction(
    FIND_SECTION_CODE_BY_CODE_SUCCESS,
    props<SectionCode>());

export const findSectionCodeByCodeErrorAction = createAction(
    FIND_SECTION_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveSectionCodeAction = createAction(
    SAVE_SECTION_CODE,
    props<SectionCode>());

export const saveSectionCodeSuccessAction = createAction(
    SAVE_SECTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveSectionCodeErrorAction = createAction(
    SAVE_SECTION_CODE_ERROR,
    props<ApplicationError>());

export const updateSectionCodeAction = createAction(
    UPDATE_SECTION_CODE,
    props<SectionCode>());

export const updateSectionCodeSuccessAction = createAction(
    UPDATE_SECTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateSectionCodeErrorAction = createAction(
    UPDATE_SECTION_CODE_ERROR,
    props<ApplicationError>());

export const removeSectionCodeAction = createAction(
    REMOVE_SECTION_CODE,
    props<SectionCode>());

export const removeSectionCodeSuccessAction = createAction(
    REMOVE_SECTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeSectionCodeErrorAction = createAction(
    REMOVE_SECTION_CODE_ERROR,
    props<ApplicationError>());

