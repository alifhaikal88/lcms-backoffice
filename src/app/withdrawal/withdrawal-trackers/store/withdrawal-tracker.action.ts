import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {WithdrawalTracker, WithdrawalTrackerResult} from "@app/shared/models/withdrawal-tracker.model";

export const FIND_PAGED_WITHDRAWAL_TRACKERS = '[WithdrawalTracker] Find Paged Withdrawal Trackers';
export const FIND_PAGED_WITHDRAWAL_TRACKERS_SUCCESS = '[WithdrawalTracker] Find Paged Withdrawal Trackers Success';
export const FIND_PAGED_WITHDRAWAL_TRACKERS_ERROR = '[WithdrawalTracker] Find Paged Withdrawal Trackers Error';
export const FIND_WITHDRAWAL_TRACKER_BY_UUID = '[WithdrawalTracker] Find Eos Code By Uuid';
export const FIND_WITHDRAWAL_TRACKER_BY_UUID_SUCCESS = '[WithdrawalTracker] Find Eos Code By Uuid Success';
export const FIND_WITHDRAWAL_TRACKER_BY_UUID_ERROR = '[WithdrawalTracker] Find Eos Code By Uuid Error';


export const findPagedWithdrawalTrackersAction = createAction(
    FIND_PAGED_WITHDRAWAL_TRACKERS,
    props<{ filter: string, page: number }>());

export const findPagedWithdrawalTrackersSuccessAction = createAction(
    FIND_PAGED_WITHDRAWAL_TRACKERS_SUCCESS,
    props<WithdrawalTrackerResult>());

export const findPagedWithdrawalTrackersErrorAction = createAction(
    FIND_PAGED_WITHDRAWAL_TRACKERS_ERROR,
    props<ApplicationError>());

export const findWithdrawalTrackerByUuidAction = createAction(
    FIND_WITHDRAWAL_TRACKER_BY_UUID,
    props<{ uuid: string }>());

export const findWithdrawalTrackerByUuidSuccessAction = createAction(
    FIND_WITHDRAWAL_TRACKER_BY_UUID_SUCCESS,
    props<WithdrawalTracker>());

export const findWithdrawalTrackerByUuidErrorAction = createAction(
    FIND_WITHDRAWAL_TRACKER_BY_UUID_ERROR,
    props<ApplicationError>());
