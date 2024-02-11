import {MetaObject} from '@app/shared/models/meta-object.model';
import {EventType} from "@app/shared/models/event-type.enum";

export interface Event extends MetaObject {
    code: string;
    name: string;
    eventType: EventType;
}

export interface EventResult {
    data: Event[];
    totalSize: number;
    page: number;
}

export const initEvent: Event = {
    code: "",
    createdDate: undefined,
    eventType: EventType.APPLICATION,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    name: ""

};

export const initEvents: Event[] = [];

export const initEventResult: EventResult = {
    data: [], totalSize: 0, page: 0
};
