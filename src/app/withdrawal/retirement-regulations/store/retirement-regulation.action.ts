import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {RetirementRegulation, RetirementRegulationResult} from '@app/shared/models/retirement-regulation.model';

export const FIND_PAGED_RETIREMENT_REGULATIONS = '[RetirementRegulation] Find Paged Eligibility Codes';
export const FIND_PAGED_RETIREMENT_REGULATIONS_SUCCESS = '[RetirementRegulation] Find Paged Eligibility Codes Success';
export const FIND_PAGED_RETIREMENT_REGULATIONS_ERROR = '[RetirementRegulation] Find Paged Eligibility Codes Error';
export const LOOKUP_RETIREMENT_REGULATIONS = '[RetirementRegulation] Lookup Eligibility Codes';
export const LOOKUP_RETIREMENT_REGULATIONS_SUCCESS = '[RetirementRegulation] Lookup Eligibility Codes Success';
export const LOOKUP_RETIREMENT_REGULATIONS_ERROR = '[RetirementRegulation] Lookup Eligibility Codes Error';
export const FIND_RETIREMENT_REGULATION_BY_CODE = '[RetirementRegulation] Find Eligibility Code By Code';
export const FIND_RETIREMENT_REGULATION_BY_CODE_SUCCESS = '[RetirementRegulation] Find Eligibility Code By Code Success';
export const FIND_RETIREMENT_REGULATION_BY_CODE_ERROR = '[RetirementRegulation] Find Eligibility Code By Code Error';
export const SAVE_RETIREMENT_REGULATION = '[RetirementRegulation] Save Eligibility Code';
export const SAVE_RETIREMENT_REGULATION_SUCCESS = '[RetirementRegulation] Save Eligibility Code Success';
export const SAVE_RETIREMENT_REGULATION_ERROR = '[RetirementRegulation] Save Eligibility Code Error';
export const UPDATE_RETIREMENT_REGULATION = '[RetirementRegulation] Update Eligibility Code';
export const UPDATE_RETIREMENT_REGULATION_SUCCESS = '[RetirementRegulation] Update Eligibility Code Success';
export const UPDATE_RETIREMENT_REGULATION_ERROR = '[RetirementRegulation] Update Eligibility Code Error';
export const REMOVE_RETIREMENT_REGULATION = '[RetirementRegulation] Remove Eligibility Code';
export const REMOVE_RETIREMENT_REGULATION_SUCCESS = '[RetirementRegulation] Remove Eligibility Code Success';
export const REMOVE_RETIREMENT_REGULATION_ERROR = '[RetirementRegulation] Remove Eligibility Code Error';


export const findPagedRetirementRegulationsAction = createAction(
    FIND_PAGED_RETIREMENT_REGULATIONS,
    props<{ filter: string, page: number }>());

export const findPagedRetirementRegulationsSuccessAction = createAction(
    FIND_PAGED_RETIREMENT_REGULATIONS_SUCCESS,
    props<RetirementRegulationResult>());

export const findPagedRetirementRegulationsErrorAction = createAction(
    FIND_PAGED_RETIREMENT_REGULATIONS_ERROR,
    props<ApplicationError>());


export const lookupRetirementRegulationsAction = createAction(
    LOOKUP_RETIREMENT_REGULATIONS,
    props<{ filter: string }>());

export const lookupRetirementRegulationsSuccessAction = createAction(
    LOOKUP_RETIREMENT_REGULATIONS_SUCCESS,
    props<{ choices: RetirementRegulation[] }>());

export const lookupRetirementRegulationsErrorAction = createAction(
    LOOKUP_RETIREMENT_REGULATIONS_ERROR,
    props<ApplicationError>());

export const findRetirementRegulationByCodeAction = createAction(
    FIND_RETIREMENT_REGULATION_BY_CODE,
    props<{ id: number }>());

export const findRetirementRegulationByCodeSuccessAction = createAction(
    FIND_RETIREMENT_REGULATION_BY_CODE_SUCCESS,
    props<RetirementRegulation>());

export const findRetirementRegulationByCodeErrorAction = createAction(
    FIND_RETIREMENT_REGULATION_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveRetirementRegulationAction = createAction(
    SAVE_RETIREMENT_REGULATION,
    props<RetirementRegulation>());

export const saveRetirementRegulationSuccessAction = createAction(
    SAVE_RETIREMENT_REGULATION_SUCCESS,
    props<ApplicationSuccess>());

export const saveRetirementRegulationErrorAction = createAction(
    SAVE_RETIREMENT_REGULATION_ERROR,
    props<ApplicationError>());

export const updateRetirementRegulationAction = createAction(
    UPDATE_RETIREMENT_REGULATION,
    props<RetirementRegulation>());

export const updateRetirementRegulationSuccessAction = createAction(
    UPDATE_RETIREMENT_REGULATION_SUCCESS,
    props<ApplicationSuccess>());

export const updateRetirementRegulationErrorAction = createAction(
    UPDATE_RETIREMENT_REGULATION_ERROR,
    props<ApplicationError>());

export const removeRetirementRegulationAction = createAction(
    REMOVE_RETIREMENT_REGULATION,
    props<RetirementRegulation>());

export const removeRetirementRegulationSuccessAction = createAction(
    REMOVE_RETIREMENT_REGULATION_SUCCESS,
    props<ApplicationSuccess>());

export const removeRetirementRegulationErrorAction = createAction(
    REMOVE_RETIREMENT_REGULATION_ERROR,
    props<ApplicationError>());

