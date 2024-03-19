import {Group, GroupResult, initGroup, initGroupResult, initGroups} from '@app/shared/models/group.model';
import {GroupMember, initGroupMembers} from "@app/shared/models/group-member.model";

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
