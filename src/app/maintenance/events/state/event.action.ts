import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Event, EventResult} from '@app/shared/models/event.model';

export const FIND_PAGED_EVENTS = '[Event] Find Paged Events';
export const FIND_PAGED_EVENTS_SUCCESS = '[Event] Find Paged Events Success';
export const FIND_PAGED_EVENTS_ERROR = '[Event] Find Paged Events Error';
export const FIND_EVENTS = '[Event] Find Events';
export const FIND_EVENTS_SUCCESS = '[Event] Find Events Success';
export const FIND_EVENTS_ERROR = '[Event] Find Events Error';
export const FIND_EVENT_BY_CODE = '[Event] Find Event By Code';
export const FIND_EVENT_BY_CODE_SUCCESS = '[Event] Find Event By Code Success';
export const FIND_EVENT_BY_CODE_ERROR = '[Event] Find Event By Code Error';
export const SAVE_EVENT = '[Event] Save Event';
export const SAVE_EVENT_SUCCESS = '[Event] Save Event Success';
export const SAVE_EVENT_ERROR = '[Event] Save Event Error';
export const UPDATE_EVENT = '[Event] Update Event';
export const UPDATE_EVENT_SUCCESS = '[Event] Update Event Success';
export const UPDATE_EVENT_ERROR = '[Event] Update Event Error';
export const REMOVE_EVENT = '[Event] Remove Event';
export const REMOVE_EVENT_SUCCESS = '[Event] Remove Event Success';
export const REMOVE_EVENT_ERROR = '[Event] Remove Event Error';


export const findPagedEventsAction = createAction(
    FIND_PAGED_EVENTS,
    props<{ filter: string, page: number }>());

export const findPagedEventsSuccessAction = createAction(
    FIND_PAGED_EVENTS_SUCCESS,
    props<EventResult>());

export const findPagedEventsErrorAction = createAction(
    FIND_PAGED_EVENTS_ERROR,
    props<ApplicationError>());


export const findEventsAction = createAction(
    FIND_EVENTS,
    props<{ filter: string }>());

export const findEventsSuccessAction = createAction(
    FIND_EVENTS_SUCCESS,
    props<{ events: Event[] }>());

export const findEventsErrorAction = createAction(
    FIND_EVENTS_ERROR,
    props<ApplicationError>());

export const findEventByCodeAction = createAction(
    FIND_EVENT_BY_CODE,
    props<{ code: string }>());

export const findEventByCodeSuccessAction = createAction(
    FIND_EVENT_BY_CODE_SUCCESS,
    props<Event>());

export const findEventByCodeErrorAction = createAction(
    FIND_EVENT_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveEventAction = createAction(
    SAVE_EVENT,
    props<Event>());

export const saveEventSuccessAction = createAction(
    SAVE_EVENT_SUCCESS,
    props<ApplicationSuccess>());

export const saveEventErrorAction = createAction(
    SAVE_EVENT_ERROR,
    props<ApplicationError>());

export const updateEventAction = createAction(
    UPDATE_EVENT,
    props<Event>());

export const updateEventSuccessAction = createAction(
    UPDATE_EVENT_SUCCESS,
    props<ApplicationSuccess>());

export const updateEventErrorAction = createAction(
    UPDATE_EVENT_ERROR,
    props<ApplicationError>());

export const removeEventAction = createAction(
    REMOVE_EVENT,
    props<Event>());

export const removeEventSuccessAction = createAction(
    REMOVE_EVENT_SUCCESS,
    props<ApplicationSuccess>());

export const removeEventErrorAction = createAction(
    REMOVE_EVENT_ERROR,
    props<ApplicationError>());

