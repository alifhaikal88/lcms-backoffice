import {
    initGroup,
    Group,
    GroupResult, initGroupResult, initGroups
} from '@app/shared/models/group.model';
import {GroupMember, initGroupMembers, initStateGroupMember} from "@app/shared/models/group-member.model";

export interface GroupState {
    groupResult: GroupResult;
    groups: Group[];
    group: Group;
    groupMembers: GroupMember[];
}

export const initState: GroupState = {
    groupResult: initGroupResult,
    groups: initGroups,
    group: initGroup,
    groupMembers: initGroupMembers,
};
