import {Principal} from "@app/shared/models/principal.model";
import {PrincipalType} from "@app/shared/models/principal-type.enum";

export interface User extends Principal {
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

export const initUsers: User[] = [];

export const initUser: User = {
    id: null,
    name: "",
    realName: "",
    email: "",
    phone: "",
    role: 0,
    createdDate: undefined,
    enabled: false,
    label: "",
    locked: false,
    metaState: undefined,
    modifiedDate: undefined,
    principalType: PrincipalType.USER

};

export const initUserResult: UserResult = {
    data: [], totalSize: 0, page: 0
};
