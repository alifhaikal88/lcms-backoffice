import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {SequenceGenerator, SequenceGeneratorResult} from '@app/shared/models/sequence-generator.model';

export const FIND_PAGED_STATE_CODES = '[SequenceGenerator] Find Paged Sequence Generators';
export const FIND_PAGED_STATE_CODES_SUCCESS = '[SequenceGenerator] Find Paged Sequence Generators Success';
export const FIND_PAGED_STATE_CODES_ERROR = '[SequenceGenerator] Find Paged Sequence Generators Error';
export const FIND_STATE_CODES = '[SequenceGenerator] Find Sequence Generators';
export const FIND_STATE_CODES_SUCCESS = '[SequenceGenerator] Find Sequence Generators Success';
export const FIND_STATE_CODES_ERROR = '[SequenceGenerator] Find Sequence Generators Error';
export const FIND_STATE_CODE_BY_CODE = '[SequenceGenerator] Find Sequence Generator By Code';
export const FIND_STATE_CODE_BY_CODE_SUCCESS = '[SequenceGenerator] Find Sequence Generator By Code Success';
export const FIND_STATE_CODE_BY_CODE_ERROR = '[SequenceGenerator] Find Sequence Generator By Code Error';
export const SAVE_STATE_CODE = '[SequenceGenerator] Save Sequence Generator';
export const SAVE_STATE_CODE_SUCCESS = '[SequenceGenerator] Save Sequence Generator Success';
export const SAVE_STATE_CODE_ERROR = '[SequenceGenerator] Save Sequence Generator Error';
export const UPDATE_STATE_CODE = '[SequenceGenerator] Update Sequence Generator';
export const UPDATE_STATE_CODE_SUCCESS = '[SequenceGenerator] Update Sequence Generator Success';
export const UPDATE_STATE_CODE_ERROR = '[SequenceGenerator] Update Sequence Generator Error';
export const REMOVE_STATE_CODE = '[SequenceGenerator] Remove Sequence Generator';
export const REMOVE_STATE_CODE_SUCCESS = '[SequenceGenerator] Remove Sequence Generator Success';
export const REMOVE_STATE_CODE_ERROR = '[SequenceGenerator] Remove Sequence Generator Error';


export const findPagedSequenceGeneratorsAction = createAction(
    FIND_PAGED_STATE_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedSequenceGeneratorsSuccessAction = createAction(
    FIND_PAGED_STATE_CODES_SUCCESS,
    props<SequenceGeneratorResult>());

export const findPagedSequenceGeneratorsErrorAction = createAction(
    FIND_PAGED_STATE_CODES_ERROR,
    props<ApplicationError>());


export const findSequenceGeneratorsAction = createAction(
    FIND_STATE_CODES,
    props<{ filter: string }>());

export const findSequenceGeneratorsSuccessAction = createAction(
    FIND_STATE_CODES_SUCCESS,
    props<{ sequenceGenerators: SequenceGenerator[] }>());

export const findSequenceGeneratorsErrorAction = createAction(
    FIND_STATE_CODES_ERROR,
    props<ApplicationError>());

export const findSequenceGeneratorByCodeAction = createAction(
    FIND_STATE_CODE_BY_CODE,
    props<{ code: string }>());

export const findSequenceGeneratorByCodeSuccessAction = createAction(
    FIND_STATE_CODE_BY_CODE_SUCCESS,
    props<SequenceGenerator>());

export const findSequenceGeneratorByCodeErrorAction = createAction(
    FIND_STATE_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveSequenceGeneratorAction = createAction(
    SAVE_STATE_CODE,
    props<SequenceGenerator>());

export const saveSequenceGeneratorSuccessAction = createAction(
    SAVE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveSequenceGeneratorErrorAction = createAction(
    SAVE_STATE_CODE_ERROR,
    props<ApplicationError>());

export const updateSequenceGeneratorAction = createAction(
    UPDATE_STATE_CODE,
    props<SequenceGenerator>());

export const updateSequenceGeneratorSuccessAction = createAction(
    UPDATE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateSequenceGeneratorErrorAction = createAction(
    UPDATE_STATE_CODE_ERROR,
    props<ApplicationError>());

export const removeSequenceGeneratorAction = createAction(
    REMOVE_STATE_CODE,
    props<SequenceGenerator>());

export const removeSequenceGeneratorSuccessAction = createAction(
    REMOVE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeSequenceGeneratorErrorAction = createAction(
    REMOVE_STATE_CODE_ERROR,
    props<ApplicationError>());

