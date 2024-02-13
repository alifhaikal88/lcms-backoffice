import {MetaObject} from '@app/shared/models/meta-object.model';

export interface EventCallback extends MetaObject {
    uuid: string;
    description: string;
    event: Event | null;
}

export interface EventCallbackResult {
    data: EventCallback[];
    totalSize: number;
    page: number;
}

export const initEventCallback: EventCallback = {
    createdDate: undefined,
    description: "",
    event: undefined,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    uuid: ""

};

export const initEventCallbacks: EventCallback[] = [];

export const initEventCallbackResult: EventCallbackResult = {
    data: [], totalSize: 0, page: 0
};
