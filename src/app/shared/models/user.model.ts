import {MetaObject} from '@app/shared/models/meta-object.model';
import {StateCode} from '@app/shared/models/state-code.model';

export interface User extends MetaObject {
    name: string;
    realName: string;
    email: string;
    phone: string;
    role: number;
}


export interface UserResult {
    data: User[];
    totalSize: number;
    page: number;
}

export const initUsersState: User[] = [];

export const initUserState: User = {
    id: null,
    name: "",
    realName: "",
    email: "",
    phone: "",
    role: 0,
};

export const initUserResultState: UserResult = {
    data: [], totalSize: 0, page: 0
};
