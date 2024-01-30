import {Action, createAction, props} from '@ngrx/store';
import {Group, GroupResult} from "@app/shared/models/group.model";
import {GroupMember} from "@app/shared/models/group-member.model";
import {ApplicationError} from "@app/shared/models/application-error.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

export const FIND_PAGED_GROUPS = '[Group] find Paged Groups';
export const FIND_PAGED_GROUPS_SUCCESS = '[Group] find Paged Groups Success';
export const FIND_PAGED_GROUPS_ERROR = '[Group] find Paged Groups Error';
export const FIND_GROUP_BY_ID = '[Group] find Group By GroupId';
export const FIND_GROUP_BY_ID_SUCCESS = '[Group] find Group By GroupId Success';
export const FIND_GROUP_BY_ID_ERROR = '[Group] find Group By GroupId Error';
export const FIND_GROUP_MEMBERS = '[Group] find Group Member';
export const FIND_GROUP_MEMBERS_SUCCESS = '[Group] find Group Member Success';
export const FIND_GROUP_MEMBERS_ERROR = '[Group] find Group Member Error';
export const SAVE_GROUP = '[Group] save Group';
export const SAVE_GROUP_SUCCESS = '[Group] save Group Success';
export const SAVE_GROUP_ERROR = '[Group] save Group Error';
export const UPDATE_GROUP = '[Group] update Group';
export const UPDATE_GROUP_SUCCESS = '[Group] update Group Success';
export const UPDATE_GROUP_ERROR = '[Group] update Group Error';
export const REMOVE_GROUP = '[Group] remove Group';
export const REMOVE_GROUP_SUCCESS = '[Group] remove Group Success';
export const REMOVE_GROUP_ERROR = '[Group] remove Group Error';

// member
export const ADD_GROUP_MEMBER = '[Group] add Group Member ';
export const ADD_GROUP_MEMBER_SUCCESS = '[Group] add Group Member  Success';
export const ADD_GROUP_MEMBER_ERROR = '[Group] add Group Member  Error';
export const UPDATE_GROUP_MEMBER = '[Group] update Group Member ';
export const UPDATE_GROUP_MEMBER_SUCCESS = '[Group] update Group Member  Success';
export const UPDATE_GROUP_MEMBER_ERROR = '[Group] update Group Member  Error';
export const REMOVE_GROUP_MEMBER = '[Group] remove Group Member ';
export const REMOVE_GROUP_MEMBER_SUCCESS = '[Group] remove Group Member  Success';
export const REMOVE_GROUP_MEMBER_ERROR = '[Group] remove Group Member  Error';


export const findPagedGroupsAction = createAction(
    FIND_PAGED_GROUPS,
    props<{ filter: string, page: number }>());

export const findPagedGroupsSuccessAction = createAction(
    FIND_PAGED_GROUPS_SUCCESS,
    props<GroupResult>());

export const findPagedGroupsErrorAction = createAction(
    FIND_PAGED_GROUPS_ERROR,
    props<ApplicationError>());

export const findGroupByIdAction = createAction(
    FIND_GROUP_BY_ID,
    props<{ id: number }>());

export const findGroupByIdSuccessAction = createAction(
    FIND_GROUP_BY_ID_SUCCESS,
    props<Group>());

export const findGroupByIdErrorAction = createAction(
    FIND_GROUP_BY_ID_ERROR,
    props<ApplicationError>());

export const findGroupMembersAction = createAction(
    FIND_GROUP_MEMBERS,
    props<Group>());

export const findGroupMembersSuccessAction = createAction(
    FIND_GROUP_MEMBERS_SUCCESS,
    props<{ members: GroupMember[] }>());


export const findGroupMembersErrorAction = createAction(
    FIND_GROUP_MEMBERS_ERROR,
    props<ApplicationError>());

export const addGroupMemberAction = createAction(
    ADD_GROUP_MEMBER,
    props<{ group: Group, member: GroupMember }>());

export const saveGroupAction = createAction(
    SAVE_GROUP,
    props<Group>());

export const saveGroupSuccessAction = createAction(
    SAVE_GROUP_SUCCESS,
    props<ApplicationSuccess>());

export const saveGroupErrorAction = createAction(
    SAVE_GROUP_ERROR,
    props<ApplicationError>());

export const updateGroupAction = createAction(
    UPDATE_GROUP,
    props<Group>());

export const updateGroupSuccessAction = createAction(
    UPDATE_GROUP_SUCCESS,
    props<ApplicationSuccess>());

export const updateGroupErrorAction = createAction(
    UPDATE_GROUP_ERROR,
    props<ApplicationError>());

export const removeGroupAction = createAction(
    REMOVE_GROUP,
    props<Group>());

export const removeGroupSuccessAction = createAction(
    REMOVE_GROUP_SUCCESS,
    props<ApplicationSuccess>());

export const removeGroupErrorAction = createAction(
    REMOVE_GROUP_ERROR,
    props<ApplicationError>());

export const addGroupMemberSuccessAction = createAction(
    ADD_GROUP_MEMBER_SUCCESS,
    props<ApplicationSuccess>());

export const addGroupMemberErrorAction = createAction(
    ADD_GROUP_MEMBER_ERROR,
    props<ApplicationError>());

export const updateGroupMemberAction = createAction(
    UPDATE_GROUP_MEMBER,
    props<{ group: Group, member: GroupMember }>());

export const updateGroupMemberSuccessAction = createAction(
    UPDATE_GROUP_MEMBER_SUCCESS,
    props<ApplicationSuccess>());

export const updateGroupMemberErrorAction = createAction(
    UPDATE_GROUP_MEMBER_ERROR,
    props<ApplicationError>());

export const removeGroupMemberAction = createAction(
    REMOVE_GROUP_MEMBER,
    props<{ group: Group, member: GroupMember }>());

export const removeGroupMemberSuccessAction = createAction(
    REMOVE_GROUP_MEMBER_SUCCESS,
    props<ApplicationSuccess>());

export const removeGroupMemberErrorAction = createAction(
    REMOVE_GROUP_MEMBER_ERROR,
    props<ApplicationError>());

