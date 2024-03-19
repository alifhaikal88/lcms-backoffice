import {Action, createReducer, on} from '@ngrx/store';
import {
    findEventByCodeSuccessAction,
    findEventCallbacksSuccessAction,
    findEventsSuccessAction,
    findPagedEventsSuccessAction
} from '@app/maintenance/events/store/event.action';
import {EventState, initState} from '@app/maintenance/events/store/event.state';


const reducer = createReducer(
    initState,
    on(findPagedEventsSuccessAction, (state, result) => {
        return {...state, eventResult: result};
    }),
    on(findEventByCodeSuccessAction, (state, event) => {
        return {...state, event: event};
    }),
    on(findEventsSuccessAction, (state, {events}) => {
        return {...state, events: events};
    }),
    on(findEventCallbacksSuccessAction, (state, {callbacks}) => {
        return {...state, eventCallbacks: callbacks};
    }),
);

export function eventReducer(state: EventState | undefined, action: Action) {
    return reducer(state, action);
}
