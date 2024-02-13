import {
    initEventResult,
    initEvents,
    initEvent,
    Event,
    EventResult
} from '@app/shared/models/event.model';
import {EventCallback, initEventCallbacks} from "@app/shared/models/event-callback.model";

export interface EventState {
    eventResult: EventResult;
    events: Event[];
    event: Event;
    eventCallbacks: EventCallback[];
}


export const initState: EventState = {
    event: initEvent,
    events: initEvents,
    eventResult: initEventResult,
    eventCallbacks: initEventCallbacks,
};
