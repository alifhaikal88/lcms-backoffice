import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import {
    ADD_GROUP_MEMBER, addGroupMemberAction,
    addGroupMemberSuccessAction,
    FIND_GROUP_BY_ID,
    FIND_GROUP_MEMBERS,
    FIND_PAGED_GROUPS, findGroupByIdAction,
    findGroupByIdErrorAction, findGroupByIdSuccessAction,
    findGroupMembersAction,
    findGroupMembersErrorAction, findGroupMembersSuccessAction,
    findPagedGroupsAction,
    findPagedGroupsErrorAction, findPagedGroupsSuccessAction,
    REMOVE_GROUP,
    REMOVE_GROUP_MEMBER, removeGroupAction,
    removeGroupErrorAction, removeGroupMemberAction,
    removeGroupMemberErrorAction, removeGroupMemberSuccessAction,
    removeGroupSuccessAction,
    SAVE_GROUP,
    UPDATE_GROUP,
    UPDATE_GROUP_MEMBER, updateGroupAction,
    updateGroupErrorAction, updateGroupMemberAction,
    updateGroupMemberErrorAction, updateGroupMemberSuccessAction,
    updateGroupSuccessAction,
} from './group.action';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {from, Observable, of} from 'rxjs';
import {IdentityService} from "@app/services/identity.service";
import {Router} from "@angular/router";
import {toastSuccessAction} from "@app/shared/state/toast.action";
import {saveGroupAction} from "./group.action";
import {saveGroupSuccessAction} from "./group.action";
import {saveGroupErrorAction} from "./group.action";
import {Store} from "@ngrx/store";

@Injectable()
export class GroupEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private identityService: IdentityService,
                private router: Router) {
    }

    findPagedGroups$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedGroupsAction),
            switchMap(action => this.identityService.findPagedGroups(action.filter, action.page)
                .pipe(
                    map((result) => findPagedGroupsSuccessAction(result)),
                    catchError(error => of(findPagedGroupsErrorAction(error)))
                )
            )
        ));

    findGroupMembers$ = createEffect(() =>
        this.action$.pipe(
            ofType(findGroupMembersAction),
            switchMap(group => this.identityService.findGroupMembers(group)
                .pipe(
                    map((result) => findGroupMembersSuccessAction({members: result})),
                    catchError(error => of(findGroupMembersErrorAction(error)))
                )
            )
        ));

    findGroupById$ = createEffect(() =>
        this.action$.pipe(
            ofType(findGroupByIdAction),
            switchMap(action => this.identityService.findGroupById(action.id)
                .pipe(
                    map((result) => findGroupByIdSuccessAction(result)),
                    catchError(error => of(findGroupByIdErrorAction(error)))
                )
            )
        ));

    saveGroup$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveGroupAction),
            switchMap(action => this.identityService.saveGroup(action)
                .pipe(
                    concatMap((result) => [
                        saveGroupSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Group has been saved'
                            }
                        }),
                    ]),
                    catchError(error => of(saveGroupErrorAction(error))))),
        ));

    updateGroup$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateGroupAction),
            switchMap(action => this.identityService.updateGroup(action)
                .pipe(
                    concatMap((result) => [
                        updateGroupSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Group has been updated'
                            }
                        }),
                    ]),
                    catchError(error => of(updateGroupErrorAction(error))))),
        ));


    removeGroup$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeGroupAction),
            switchMap(action => this.identityService.removeGroup(action)
                .pipe(
                    concatMap((result) => [
                        removeGroupSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Group has been deleted'
                            }
                        }),
                    ]),
                    catchError(error => of(removeGroupErrorAction(error))))),
        ));

    // todo: withLatestFrom
    addGroupMember$ = createEffect(() =>
        this.action$.pipe(
            ofType(addGroupMemberAction),
            switchMap(action => this.identityService.addGroupMember(action.group, action.member)
                .pipe(
                    concatMap((result) => [
                        addGroupMemberSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Group has been updated'
                            }
                        }),
                    ]),
                    catchError(error => of(updateGroupMemberErrorAction(error))))),
        ));


    // todo: withLatestFrom
    updateGroupMember$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateGroupMemberAction),
            switchMap(action => this.identityService.updateGroupMember(action.group, action.member)
                .pipe(
                    concatMap((result) => [
                        updateGroupMemberSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Group has been updated'
                            }
                        }),
                    ]),
                    catchError(error => of(updateGroupMemberErrorAction(error))))),
        ));


    // todo: withLatestFrom
    removeGroupMember$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeGroupMemberAction),
            switchMap(action => this.identityService.addGroupMember(action.group, action.member)
                .pipe(
                    concatMap((result) => [
                        removeGroupMemberSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Group has been updated'
                            }
                        }),
                    ]),
                    catchError(error => of(removeGroupMemberErrorAction(error))))),
        ));

}
