import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ApplicationNotificationType} from "@app/shared/models/application-notification-type.enum";

export interface ApplicationNotification extends MetaObject {
    uuid: string;
    message: string;
    notificationType: ApplicationNotificationType;
    postedDate:Date;
}

export interface ApplicationNotificationResult {
    data: ApplicationNotification[];
    totalSize: number;
    page: number;
}

export const initApplicationNotification: ApplicationNotification = {
    postedDate: undefined,
    notificationType: undefined,
    message: "", uuid: ""
};

export const initApplicationNotifications: ApplicationNotification[] = [];

export const initApplicationNotificationResult: ApplicationNotificationResult = {
    data: [], totalSize: 0, page: 0
};

