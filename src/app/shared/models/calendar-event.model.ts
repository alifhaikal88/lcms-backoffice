export interface CalendarEvent {
    id: string;
    title: string;
    color: string;
    start: string;
    end: string;
    classNames?: string[];
}

export interface CalendarEventResult {
    data: CalendarEvent[];
    totalSize: number;
    page: number;
}

export const initCalendarEventState: CalendarEvent = {
    id: null,
    title: "",
    start: "",
    end: "",
    color: "",
    classNames: ['striped'],
};

export const initCalendarEventsState: CalendarEvent[] = [];

export const initCalendarEventResultState: CalendarEventResult = {
    data: [], totalSize: 0, page: 0
};
