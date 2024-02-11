import {
    initEventResult,
    initEvents,
    initEvent,
    Event,
    EventResult
} from '@app/shared/models/event.model';

export interface EventState {
    eventResult: EventResult;
    events: Event[];
    event: Event;
}


export const initState: EventState = {
    event: initEvent,
    events: initEvents,
    eventResult: initEventResult,
};
