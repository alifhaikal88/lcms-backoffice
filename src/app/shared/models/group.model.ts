import {Principal} from './principal.model';
import {PrincipalType} from "@app/shared/models/principal-type.enum";
import {UserResult} from "@app/shared/models/user.model";

export interface Group extends Principal {
    memberCount: number;
    description: string;
}

export interface GroupResult {
    totalSize: number;
    data: Group[];
    page: number;
}

export const initGroupResult: GroupResult = {
    data: [], totalSize: 0, page: 0
};

export const initGroups: Group[] = [];

    export const initGroup: Group = {
    id: null,
    memberCount: null,
    name: null,
    description: null,
    enabled: null,
    locked: null,
    principalType: PrincipalType.GROUP,
};

