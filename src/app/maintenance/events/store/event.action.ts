import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Event, EventResult} from '@app/shared/models/event.model';
import {EventCallback} from "@app/shared/models/event-callback.model";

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

// callback
export const FIND_EVENT_CALLBACKS = '[Event] Find Event Callback';
export const FIND_EVENT_CALLBACKS_SUCCESS = '[Event] Find Event Callback  Success';
export const FIND_EVENT_CALLBACKS_ERROR = '[Event] Find Event Callback  Error';
export const ADD_EVENT_CALLBACK = '[Event] Add Event Callback';
export const ADD_EVENT_CALLBACK_SUCCESS = '[Event] Add Event Callback  Success';
export const ADD_EVENT_CALLBACK_ERROR = '[Event] Add Event Callback  Error';
export const UPDATE_EVENT_CALLBACK = '[Event] Update Event Callback';
export const UPDATE_EVENT_CALLBACK_SUCCESS = '[Event] Update Event Callback  Success';
export const UPDATE_EVENT_CALLBACK_ERROR = '[Event] Update Event Callback  Error';
export const DELETE_EVENT_CALLBACK = '[Event] Delete Event Callback';
export const DELETE_EVENT_CALLBACK_SUCCESS = '[Event] Delete Event Callback  Success';
export const DELETE_EVENT_CALLBACK_ERROR = '[Event] Delete Event Callback  Error';


export const findPagedEventsAction = createAction(
    FIND_PAGED_EVENTS,
    props<{ filter: string, limit: number, page: number }>());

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


//  callback

export const findEventCallbacksAction = createAction(
    FIND_EVENT_CALLBACKS,
    props<Event>());

export const findEventCallbacksSuccessAction = createAction(
    FIND_EVENT_CALLBACKS_SUCCESS,
    props<{ callbacks: EventCallback[] }>());

export const findEventCallbacksErrorAction = createAction(
    FIND_EVENT_CALLBACKS_ERROR,
    props<ApplicationError>());

export const addEventCallbackAction = createAction(
    ADD_EVENT_CALLBACK,
    props<{ event: Event, callback: EventCallback }>());

export const addEventCallbackSuccessAction = createAction(
    ADD_EVENT_CALLBACK_SUCCESS,
    props<ApplicationSuccess>());

export const addEventCallbackErrorAction = createAction(
    ADD_EVENT_CALLBACK_ERROR,
    props<ApplicationError>());

export const updateEventCallbackAction = createAction(
    UPDATE_EVENT_CALLBACK,
    props<{ event: Event, callback: EventCallback }>());

export const updateEventCallbackSuccessAction = createAction(
    UPDATE_EVENT_CALLBACK_SUCCESS,
    props<ApplicationSuccess>());

export const updateEventCallbackErrorAction = createAction(
    UPDATE_EVENT_CALLBACK_ERROR,
    props<ApplicationError>());

export const deleteEventCallbackAction = createAction(
    DELETE_EVENT_CALLBACK,
    props<{ event: Event, callback: EventCallback }>());

export const deleteEventCallbackSuccessAction = createAction(
    DELETE_EVENT_CALLBACK_SUCCESS,
    props<ApplicationSuccess>());

export const deleteEventCallbackErrorAction = createAction(
    DELETE_EVENT_CALLBACK_ERROR,
    props<ApplicationError>());
