import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedEventsSuccessAction,
    findEventByCodeSuccessAction,
    findEventsSuccessAction, findEventCallbacksSuccessAction
} from '@app/maintenance/events/state/event.action';
import {initState, EventState} from '@app/maintenance/events/state/event.state';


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
