import {MetaObject} from 'src/app/shared/models/meta-object.model';

export interface ApplicationNotification extends MetaObject {
    uuid: string;
    message: string;
}

export interface ApplicationNotificationResult {
    data: ApplicationNotification[];
    totalSize: number;
    page: number;
}

export const initApplicationNotification: ApplicationNotification = {
    message: "", uuid: ""
};

export const initApplicationNotifications: ApplicationNotification[] = [];

export const initApplicationNotificationResult: ApplicationNotificationResult = {
    data: [], totalSize: 0, page: 0
};

