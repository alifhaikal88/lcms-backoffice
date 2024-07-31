import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {RankCode, RankCodeResult} from '@app/shared/models/rank-code.model';

export const FIND_PAGED_RANK_CODES = '[RankCode] Find Paged Rank Codes';
export const FIND_PAGED_RANK_CODES_SUCCESS = '[RankCode] Find Paged Rank Codes Success';
export const FIND_PAGED_RANK_CODES_ERROR = '[RankCode] Find Paged Rank Codes Error';
export const FIND_RANK_CODES = '[RankCode] Find Rank Codes';
export const FIND_RANK_CODES_SUCCESS = '[RankCode] Find Rank Codes Success';
export const FIND_RANK_CODES_ERROR = '[RankCode] Find Rank Codes Error';
export const FIND_RANK_CODE_BY_CODE = '[RankCode] Find Rank Code By Code';
export const FIND_RANK_CODE_BY_CODE_SUCCESS = '[RankCode] Find Rank Code By Code Success';
export const FIND_RANK_CODE_BY_CODE_ERROR = '[RankCode] Find Rank Code By Code Error';
export const SAVE_RANK_CODE = '[RankCode] Save Rank Code';
export const SAVE_RANK_CODE_SUCCESS = '[RankCode] Save Rank Code Success';
export const SAVE_RANK_CODE_ERROR = '[RankCode] Save Rank Code Error';
export const UPDATE_RANK_CODE = '[RankCode] Update Rank Code';
export const UPDATE_RANK_CODE_SUCCESS = '[RankCode] Update Rank Code Success';
export const UPDATE_RANK_CODE_ERROR = '[RankCode] Update Rank Code Error';
export const REMOVE_RANK_CODE = '[RankCode] Remove Rank Code';
export const REMOVE_RANK_CODE_SUCCESS = '[RankCode] Remove Rank Code Success';
export const REMOVE_RANK_CODE_ERROR = '[RankCode] Remove Rank Code Error';


export const findPagedRankCodesAction = createAction(
    FIND_PAGED_RANK_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedRankCodesSuccessAction = createAction(
    FIND_PAGED_RANK_CODES_SUCCESS,
    props<RankCodeResult>());

export const findPagedRankCodesErrorAction = createAction(
    FIND_PAGED_RANK_CODES_ERROR,
    props<ApplicationError>());


export const findRankCodesAction = createAction(
    FIND_RANK_CODES,
    props<{ filter: string }>());

export const findRankCodesSuccessAction = createAction(
    FIND_RANK_CODES_SUCCESS,
    props<{ rankCodes: RankCode[] }>());

export const findRankCodesErrorAction = createAction(
    FIND_RANK_CODES_ERROR,
    props<ApplicationError>());

export const findRankCodeByCodeAction = createAction(
    FIND_RANK_CODE_BY_CODE,
    props<{ id: number }>());

export const findRankCodeByCodeSuccessAction = createAction(
    FIND_RANK_CODE_BY_CODE_SUCCESS,
    props<RankCode>());

export const findRankCodeByCodeErrorAction = createAction(
    FIND_RANK_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveRankCodeAction = createAction(
    SAVE_RANK_CODE,
    props<RankCode>());

export const saveRankCodeSuccessAction = createAction(
    SAVE_RANK_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveRankCodeErrorAction = createAction(
    SAVE_RANK_CODE_ERROR,
    props<ApplicationError>());

export const updateRankCodeAction = createAction(
    UPDATE_RANK_CODE,
    props<RankCode>());

export const updateRankCodeSuccessAction = createAction(
    UPDATE_RANK_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateRankCodeErrorAction = createAction(
    UPDATE_RANK_CODE_ERROR,
    props<ApplicationError>());

export const removeRankCodeAction = createAction(
    REMOVE_RANK_CODE,
    props<RankCode>());

export const removeRankCodeSuccessAction = createAction(
    REMOVE_RANK_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeRankCodeErrorAction = createAction(
    REMOVE_RANK_CODE_ERROR,
    props<ApplicationError>());

