import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributionCode, ContributionCodeResult} from '@app/shared/models/contribution-code.model';

export const FIND_PAGED_CONTRIBUTION_CODES = '[ContributionCode] Find Paged Contribution Codes';
export const FIND_PAGED_CONTRIBUTION_CODES_SUCCESS = '[ContributionCode] Find Paged Contribution Codes Success';
export const FIND_PAGED_CONTRIBUTION_CODES_ERROR = '[ContributionCode] Find Paged Contribution Codes Error';
export const LOOKUP_CONTRIBUTION_CODES = '[ContributionCode] Lookup Contribution Codes';
export const LOOKUP_CONTRIBUTION_CODES_SUCCESS = '[ContributionCode] Lookup Contribution Codes Success';
export const LOOKUP_CONTRIBUTION_CODES_ERROR = '[ContributionCode] Lookup Contribution Codes Error';
export const FIND_CONTRIBUTION_CODE_BY_CODE = '[ContributionCode] Find Contribution Code By Code';
export const FIND_CONTRIBUTION_CODE_BY_CODE_SUCCESS = '[ContributionCode] Find Contribution Code By Code Success';
export const FIND_CONTRIBUTION_CODE_BY_CODE_ERROR = '[ContributionCode] Find Contribution Code By Code Error';
export const SAVE_CONTRIBUTION_CODE = '[ContributionCode] Save Contribution Code';
export const SAVE_CONTRIBUTION_CODE_SUCCESS = '[ContributionCode] Save Contribution Code Success';
export const SAVE_CONTRIBUTION_CODE_ERROR = '[ContributionCode] Save Contribution Code Error';
export const UPDATE_CONTRIBUTION_CODE = '[ContributionCode] Update Contribution Code';
export const UPDATE_CONTRIBUTION_CODE_SUCCESS = '[ContributionCode] Update Contribution Code Success';
export const UPDATE_CONTRIBUTION_CODE_ERROR = '[ContributionCode] Update Contribution Code Error';
export const REMOVE_CONTRIBUTION_CODE = '[ContributionCode] Remove Contribution Code';
export const REMOVE_CONTRIBUTION_CODE_SUCCESS = '[ContributionCode] Remove Contribution Code Success';
export const REMOVE_CONTRIBUTION_CODE_ERROR = '[ContributionCode] Remove Contribution Code Error';


export const findPagedContributionCodesAction = createAction(
    FIND_PAGED_CONTRIBUTION_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedContributionCodesSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTION_CODES_SUCCESS,
    props<ContributionCodeResult>());

export const findPagedContributionCodesErrorAction = createAction(
    FIND_PAGED_CONTRIBUTION_CODES_ERROR,
    props<ApplicationError>());


export const lookupContributionCodesAction = createAction(
    LOOKUP_CONTRIBUTION_CODES,
    props<{ filter: string }>());

export const lookupContributionCodesSuccessAction = createAction(
    LOOKUP_CONTRIBUTION_CODES_SUCCESS,
    props<{ choices: ContributionCode[] }>());

export const lookupContributionCodesErrorAction = createAction(
    LOOKUP_CONTRIBUTION_CODES_ERROR,
    props<ApplicationError>());

export const findContributionCodeByCodeAction = createAction(
    FIND_CONTRIBUTION_CODE_BY_CODE,
    props<{ id: number }>());

export const findContributionCodeByCodeSuccessAction = createAction(
    FIND_CONTRIBUTION_CODE_BY_CODE_SUCCESS,
    props<ContributionCode>());

export const findContributionCodeByCodeErrorAction = createAction(
    FIND_CONTRIBUTION_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveContributionCodeAction = createAction(
    SAVE_CONTRIBUTION_CODE,
    props<ContributionCode>());

export const saveContributionCodeSuccessAction = createAction(
    SAVE_CONTRIBUTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveContributionCodeErrorAction = createAction(
    SAVE_CONTRIBUTION_CODE_ERROR,
    props<ApplicationError>());

export const updateContributionCodeAction = createAction(
    UPDATE_CONTRIBUTION_CODE,
    props<ContributionCode>());

export const updateContributionCodeSuccessAction = createAction(
    UPDATE_CONTRIBUTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributionCodeErrorAction = createAction(
    UPDATE_CONTRIBUTION_CODE_ERROR,
    props<ApplicationError>());

export const removeContributionCodeAction = createAction(
    REMOVE_CONTRIBUTION_CODE,
    props<ContributionCode>());

export const removeContributionCodeSuccessAction = createAction(
    REMOVE_CONTRIBUTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeContributionCodeErrorAction = createAction(
    REMOVE_CONTRIBUTION_CODE_ERROR,
    props<ApplicationError>());

