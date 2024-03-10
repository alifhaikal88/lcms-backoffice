import {Action, createReducer, on} from '@ngrx/store';
import {
    findGroupByIdSuccessAction,
    findGroupMembersSuccessAction,
    findPagedGroupsSuccessAction
} from "@app/identity/groups/state/group.action";
import {GroupState, initState} from "@app/identity/groups/state/group.state";

const reducer = createReducer(
    initState,
    on(findPagedGroupsSuccessAction, (state, result) => {
        return {...state, groupResult: result};
    }),
    on(findGroupByIdSuccessAction, (state, group) => {
        return {...state, group: group};
    }),
    on(findGroupMembersSuccessAction, (state, {members}) => {
        return {...state, groupMembers: members};
    })
);

export function groupReducer(state: GroupState | undefined, action: Action) {
    return reducer(state, action);
}
