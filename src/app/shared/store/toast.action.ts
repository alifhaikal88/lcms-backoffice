import {createAction, props} from '@ngrx/store';
import {Message} from 'primeng/api';

export const TOAST_SUCCESS = '[Toast] Toast Success';
export const TOAST_ERROR = '[Toast] Toast Error';
export const TOAST_SUCCESS_WITH_SUMMARY = '[Toast] Toast Success With Summary';
export const TOAST_ERROR_WITH_SUMMARY = '[Toast] Toast Error With Summary';

export const toastSuccessAction = createAction(
    TOAST_SUCCESS,
    props<{ payload: Message }>());

export const toastErrorAction = createAction(
    TOAST_ERROR,
    props<{ payload: Message }>());

export const toastSuccessWithSummaryAction = createAction(
    TOAST_SUCCESS_WITH_SUMMARY,
    props<{ summary: string }>());

export const toastErrorWithSummaryAction = createAction(
    TOAST_ERROR_WITH_SUMMARY,
    props<{ summary: string }>());
