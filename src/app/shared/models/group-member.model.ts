import {Principal} from './principal.model';
import {MetaObject} from "@app/shared/models/meta-object.model";

export interface GroupMember extends MetaObject {
    principal?: Principal;
    realName?: string;
}

export const initStateGroupMember: GroupMember = {
    principal: undefined,
    realName: ""
};

export const initGroupMembers: GroupMember[] = [];
