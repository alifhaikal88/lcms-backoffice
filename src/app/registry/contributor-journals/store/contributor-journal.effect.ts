import {catchError, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, Effect, ofType} from '@ngrx/effects';
import {Action, select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {concatMap} from 'rxjs/internal/operators';
import {AppState} from '@app/core/core.state';
import {MaintenanceService} from '@app/services/registry.service';
import {ContributorJournal} from '@app/shared/models/contributor-journal.model';
import {
    selectContributorJournal
} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {
    addContributorJournalDocumentAction,
    addContributorJournalDocumentErrorAction,
    addContributorJournalDocumentSuccessAction,
    addContributorJournalMaterialAction,
    addContributorJournalMaterialErrorAction,
    addContributorJournalMaterialSuccessAction,
    addContributorJournalPhotoAction,
    addContributorJournalPhotoErrorAction,
    addContributorJournalPhotoSuccessAction, addContributorJournalPlanAction, addContributorJournalPlanErrorAction, addContributorJournalPlanSuccessAction,
    addContributorJournalThreadAction,
    addContributorJournalThreadErrorAction,
    addContributorJournalThreadSuccessAction,
    assignContributorJournalAction,
    assignContributorJournalSuccessAction,
    claimContributorJournalTaskAction,
    claimContributorJournalTaskSuccessAction,
    closeContributorJournalAction,
    closeContributorJournalSuccessAction,
    completeContributorJournalTaskAction,
    completeContributorJournalTaskSuccessAction,
    countAssignedContributorJournalAction,
    countAssignedContributorJournalSuccessAction,
    countPooledContributorJournalAction,
    countPooledContributorJournalSuccessAction,
    deleteContributorJournalDocumentAction,
    deleteContributorJournalDocumentErrorAction,
    deleteContributorJournalDocumentSuccessAction,
    deleteContributorJournalMaterialAction,
    deleteContributorJournalMaterialErrorAction,
    deleteContributorJournalMaterialSuccessAction,
    deleteContributorJournalPhotoAction,
    deleteContributorJournalPhotoErrorAction,
    deleteContributorJournalPhotoSuccessAction,
    deleteContributorJournalPlanAction,
    deleteContributorJournalPlanErrorAction,
    deleteContributorJournalPlanSuccessAction,
    deleteContributorJournalThreadAction,
    deleteContributorJournalThreadErrorAction,
    deleteContributorJournalThreadSuccessAction,
    findAssignedContributorJournalsAction,
    findAssignedContributorJournalsSuccessAction,
    findPagedContributorJournalsAction,
    findPagedContributorJournalsSuccessAction,
    findPooledContributorJournalsAction,
    findPooledContributorJournalsSuccessAction,
    findRecordContributorJournalsAction,
    findRecordContributorJournalsSuccessAction,
    findContributorJournalByReferenceNoAction,
    findContributorJournalByReferenceNoErrorAction,
    findContributorJournalByReferenceNoSuccessAction,
    findContributorJournalDocumentsAction,
    findContributorJournalDocumentsErrorAction,
    findContributorJournalDocumentsSuccessAction,
    findContributorJournalMaterialsAction,
    findContributorJournalMaterialsErrorAction,
    findContributorJournalMaterialsSuccessAction,
    findContributorJournalPhotosAction,
    findContributorJournalPhotosErrorAction,
    findContributorJournalPhotosSuccessAction, findContributorJournalPlansAction,
    findContributorJournalPlansErrorAction, findContributorJournalPlansSuccessAction,
    findContributorJournalRecordByRecordIdAction,
    findContributorJournalRecordByRecordIdSuccessAction,
    findContributorJournalTaskByTaskIdAction,
    findContributorJournalTaskByTaskIdSuccessAction,
    findContributorJournalThreadsAction,
    findContributorJournalThreadsErrorAction,
    findContributorJournalThreadsSuccessAction,
    openContributorJournalAction,
    openContributorJournalSuccessAction,
    postContributorJournalThreadAction,
    postContributorJournalThreadSuccessAction,
    reassignContributorJournalAction,
    reassignContributorJournalSuccessAction,
    releaseContributorJournalTaskAction,
    releaseContributorJournalTaskSuccessAction,
    removeContributorJournalTaskAction,
    removeContributorJournalTaskSuccessAction,
    startContributorJournalTaskAction,
    startContributorJournalTaskSuccessAction,
    updateContributorJournalAction,
    updateContributorJournalDocumentAction,
    updateContributorJournalDocumentErrorAction,
    updateContributorJournalDocumentSuccessAction,
    updateContributorJournalMaterialAction,
    updateContributorJournalMaterialErrorAction,
    updateContributorJournalMaterialSuccessAction,
    updateContributorJournalPhotoAction,
    updateContributorJournalPhotoErrorAction,
    updateContributorJournalPhotoSuccessAction,
    updateContributorJournalPlanAction, updateContributorJournalPlanErrorAction,
    updateContributorJournalPlanSuccessAction,
    updateContributorJournalSuccessAction,
    updateContributorJournalThreadAction,
    updateContributorJournalThreadErrorAction,
    updateContributorJournalThreadSuccessAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {TypedAction} from '@ngrx/store/src/models';

@Injectable()
export class ContributorJournalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private maintenanceService: MaintenanceService) {
    }

    findContributorJournalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalByReferenceNoAction),
            switchMap(action => this.maintenanceService.findContributorJournalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributorJournalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findContributorJournalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedContributorJournalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributorJournalsAction),
            switchMap(action => this.maintenanceService.findAssignedContributorJournals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributorJournalsSuccessAction(result)),
                    catchError(err => of(
                        findContributorJournalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributorJournalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributorJournalsAction),
            switchMap(action => this.maintenanceService.findPooledContributorJournals(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributorJournalsSuccessAction(result)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            ))
    );

    findContributorJournalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalTaskByTaskIdAction),
            switchMap(action => this.maintenanceService.findContributorJournalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributorJournalTaskByTaskIdSuccessAction(task)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            )
        ));

    findContributorJournalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalRecordByRecordIdAction),
            switchMap(action =>
                this.maintenanceService.findContributorJournalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributorJournalRecordByRecordIdSuccessAction(record)),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));

    findRecordContributorJournals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordContributorJournalsAction),
            switchMap(action =>
                this.maintenanceService.findRecordContributorJournals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordContributorJournalsSuccessAction(result)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            )
        ));

    findPagedContributorJournals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorJournalsAction),
            switchMap(action =>
                this.maintenanceService.findPagedContributorJournals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedContributorJournalsSuccessAction(result)),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));


    startContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributorJournalTaskAction),
            switchMap(action => this.maintenanceService.startContributorJournalTask(action)
                .pipe(
                    map(taskId => {
                        this.router.navigate(['maintenance/contributor-journals/assigned', taskId]);
                        return startContributorJournalTaskSuccessAction({message: ''});
                    }),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                ))
        ));


    completeContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributorJournalTaskAction),
            switchMap(action => this.maintenanceService.completeContributorJournalTask(action.taskId)
                .pipe(
                    map(_ => {
                        this.router.navigate(['maintenance/contributor-journals/assigned']);
                        return completeContributorJournalTaskSuccessAction({message: 'success'});
                    }),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            )
        ));


    claimContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributorJournalTaskAction),
            switchMap(action =>
                this.maintenanceService.claimContributorJournalTask(action.taskIds)
                    .pipe(
                        map(_ => {
                            this.router.navigate(['maintenance/contributor-journal-tasks/assigned']);
                            return claimContributorJournalTaskSuccessAction({message: ''});
                        }),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));

    releaseContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributorJournalTaskAction),
            switchMap(action =>
                this.maintenanceService.releaseContributorJournalTask(action.taskId)
                    .pipe(
                        map(_ => {
                            this.router.navigate(['maintenance/contributor-journal-tasks/assigned']);
                            return releaseContributorJournalTaskSuccessAction({message: ''});
                        }),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));


    removeContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributorJournalTaskAction),
            switchMap(action => this.maintenanceService.removeContributorJournalTask(action.taskId, action.body)
                .pipe(
                    map(message => {
                        this.router.navigate(['maintenance/contributor-journal-tasks/assigned']);
                        return removeContributorJournalTaskSuccessAction({message: 'success'});
                    }),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )),
        ));


    updateContributorJournal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalAction),
            switchMap(action => this.maintenanceService.updateContributorJournal(action)
                .pipe(
                    concatMap((wokOrderRequest: ContributorJournal) => [
                        updateContributorJournalSuccessAction(wokOrderRequest)]),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    map((latest) => latest[1]),
                    map((request) => findContributorJournalByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => [toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })]
                    )
                )
            ),
        ));


    countAssignedContributorJournalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedContributorJournalAction),
        switchMap(action =>
            this.maintenanceService.countAssignedContributorJournalTask()
                .pipe(
                    map(result => countAssignedContributorJournalSuccessAction({count: result})),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
        )
    ));

    countPooledContributorJournalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledContributorJournalAction),
        switchMap(action =>
            this.maintenanceService.countPooledContributorJournalTask()
                .pipe(
                    map(result => countPooledContributorJournalSuccessAction({count: result})),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
        )
    ));


    // thread, material, attachments

    findContributorJournalThreads$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalThreadsAction),
            switchMap(ContributorJournal => this.maintenanceService.findContributorJournalThreads(ContributorJournal)
                .pipe(
                    map((result) => findContributorJournalThreadsSuccessAction({threads: result})),
                    catchError(error => of(findContributorJournalThreadsErrorAction(error))))),
        ));


    addContributorJournalThread$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalThreadAction),
            switchMap(action => this.maintenanceService.addContributorJournalThread(action.contributorJournal, action.thread)
                .pipe(
                    map(success => addContributorJournalThreadSuccessAction(success)),
                    catchError(error => of(addContributorJournalThreadErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    updateContributorJournalThread$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalThreadAction),
            switchMap(action => this.maintenanceService.updateContributorJournalThread(action.contributorJournal, action.thread)
                .pipe(
                    map(success => updateContributorJournalThreadSuccessAction(success)),
                    catchError(error => of(updateContributorJournalThreadErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    deleteContributorJournalThread$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalThreadAction),
            switchMap(action => this.maintenanceService.deleteContributorJournalThread(action.contributorJournal, action.thread)
                .pipe(
                    map(success => deleteContributorJournalThreadSuccessAction(success)),
                    catchError(error => of(deleteContributorJournalThreadErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    findContributorJournalMaterials$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalMaterialsAction),
            switchMap(ContributorJournal => this.maintenanceService.findContributorJournalMaterials(ContributorJournal)
                .pipe(
                    map((result) => findContributorJournalMaterialsSuccessAction({materials: result})),
                    catchError(error => of(findContributorJournalMaterialsErrorAction(error))))),
        ));


    addContributorJournalMaterial$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalMaterialAction),
            switchMap(action => this.maintenanceService.addContributorJournalMaterial(action.contributorJournal, action.material)
                .pipe(
                    map(success => addContributorJournalMaterialSuccessAction(success)),
                    catchError(error => of(addContributorJournalMaterialErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    updateContributorJournalMaterial$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalMaterialAction),
            switchMap(action => this.maintenanceService.updateContributorJournalMaterial(action.contributorJournal, action.material)
                .pipe(
                    map(success => updateContributorJournalMaterialSuccessAction(success)),
                    catchError(error => of(updateContributorJournalMaterialErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    deleteContributorJournalMaterial$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalMaterialAction),
            switchMap(action => this.maintenanceService.deleteContributorJournalMaterial(action.contributorJournal, action.material)
                .pipe(
                    map(success => deleteContributorJournalMaterialSuccessAction(success)),
                    catchError(error => of(deleteContributorJournalMaterialErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    findContributorJournalPlans$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalPlansAction),
            switchMap(ContributorJournal => this.maintenanceService.findContributorJournalPlans(ContributorJournal)
                .pipe(
                    map((result) => findContributorJournalPlansSuccessAction({plans: result})),
                    catchError(error => of(findContributorJournalPlansErrorAction(error))))),
        ));


    addContributorJournalPlan$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalPlanAction),
            switchMap(action => this.maintenanceService.addContributorJournalPlan(action.contributorJournal, action.plan)
                .pipe(
                    map(success => addContributorJournalPlanSuccessAction(success)),
                    catchError(error => of(addContributorJournalPlanErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    updateContributorJournalPlan$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalPlanAction),
            switchMap(action => this.maintenanceService.updateContributorJournalPlan(action.contributorJournal, action.plan)
                .pipe(
                    map(success => updateContributorJournalPlanSuccessAction(success)),
                    catchError(error => of(updateContributorJournalPlanErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    deleteContributorJournalPlan$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalPlanAction),
            switchMap(action => this.maintenanceService.deleteContributorJournalPlan(action.contributorJournal, action.plan)
                .pipe(
                    map(success => deleteContributorJournalPlanSuccessAction(success)),
                    catchError(error => of(deleteContributorJournalPlanErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    findContributorJournalPhotos$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalPhotosAction),
            switchMap(ContributorJournal => this.maintenanceService.findContributorJournalPhotos(ContributorJournal)
                .pipe(
                    map((result) => findContributorJournalPhotosSuccessAction({photos: result})),
                    catchError(error => of(findContributorJournalPhotosErrorAction(error))))),
        ));


    addContributorJournalPhoto$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalPhotoAction),
            switchMap(action => this.maintenanceService.addContributorJournalPhoto(action.contributorJournal, action.photo)
                .pipe(
                    map(success => addContributorJournalPhotoSuccessAction(success)),
                    catchError(error => of(addContributorJournalPhotoErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    updateContributorJournalPhoto$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalPhotoAction),
            switchMap(action => this.maintenanceService.updateContributorJournalPhoto(action.contributorJournal, action.photo)
                .pipe(
                    map(success => updateContributorJournalPhotoSuccessAction(success)),
                    catchError(error => of(updateContributorJournalPhotoErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    deleteContributorJournalPhoto$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalPhotoAction),
            switchMap(action => this.maintenanceService.deleteContributorJournalPhoto(action.contributorJournal, action.photo)
                .pipe(
                    map(success => deleteContributorJournalPhotoSuccessAction(success)),
                    catchError(error => of(deleteContributorJournalPhotoErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    findContributorJournalDocuments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalDocumentsAction),
            switchMap(ContributorJournal => this.maintenanceService.findContributorJournalDocuments(ContributorJournal)
                .pipe(
                    map((result) => findContributorJournalDocumentsSuccessAction({documents: result})),
                    catchError(error => of(findContributorJournalDocumentsErrorAction(error))))),
        ));


    addContributorJournalDocument$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalDocumentAction),
            switchMap(action => this.maintenanceService.addContributorJournalDocument(action.contributorJournal, action.document)
                .pipe(
                    map(success => addContributorJournalDocumentSuccessAction(success)),
                    catchError(error => of(addContributorJournalDocumentErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    updateContributorJournalDocument$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalDocumentAction),
            switchMap(action => this.maintenanceService.updateContributorJournalDocument(action.contributorJournal, action.document)
                .pipe(
                    map(success => updateContributorJournalDocumentSuccessAction(success)),
                    catchError(error => of(updateContributorJournalDocumentErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));

    deleteContributorJournalDocument$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalDocumentAction),
            switchMap(action => this.maintenanceService.deleteContributorJournalDocument(action.contributorJournal, action.document)
                .pipe(
                    map(success => deleteContributorJournalDocumentSuccessAction(success)),
                    catchError(error => of(deleteContributorJournalDocumentErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, ContributorJournal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: ContributorJournal.referenceNo})
            ])
        ));


    // business
    openContributorJournal$ = createEffect(() =>
        this.action$.pipe(
            ofType(openContributorJournalAction),
            switchMap(action => this.maintenanceService.openContributorJournal(action.contributorJournal, action.opener)
                .pipe(
                    concatMap((success) => [
                        openContributorJournalSuccessAction(success)
                    ]),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    map((latest) => latest[1]),
                    map((request) => findContributorJournalByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => [toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })]
                    )
                )
            ),
        ));

    closeContributorJournal$ = createEffect(() =>
        this.action$.pipe(
            ofType(closeContributorJournalAction),
            switchMap(action => this.maintenanceService.closeContributorJournal(action.contributorJournal, action.closer)
                .pipe(
                    concatMap((success) => [
                        closeContributorJournalSuccessAction(success)
                    ]),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    map((latest) => latest[1]),
                    map((request) => findContributorJournalByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => [toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })]
                    )
                )
            ),
        ));


    assignContributorJournal$ = createEffect(() =>
        this.action$.pipe(
            ofType(assignContributorJournalAction),
            switchMap(action => this.maintenanceService.assignContributorJournal(action.contributorJournal, action.assigner)
                .pipe(
                    concatMap((success) => [
                        assignContributorJournalSuccessAction(success)
                    ]),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    map((latest) => latest[1]),
                    map((request) => findContributorJournalByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => [toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })]
                    )
                )
            ),
        ));

    reassignContributorJournal$ = createEffect(() =>
        this.action$.pipe(
            ofType(reassignContributorJournalAction),
            switchMap(action => this.maintenanceService.reassignContributorJournal(action.contributorJournal, action.reassigner)
                .pipe(
                    concatMap((success) => [
                        reassignContributorJournalSuccessAction(success)
                    ]),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    map((latest) => latest[1]),
                    map((request) => findContributorJournalByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => [toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })]
                    )
                )
            ),
        ));


    postContributorJournalThread$ = createEffect(() =>
        this.action$.pipe(
            ofType(postContributorJournalThreadAction),
            switchMap(action => this.maintenanceService.postContributorJournalThread(action.contributorJournal, action.poster)
                .pipe(
                    concatMap((success) => [
                        postContributorJournalThreadSuccessAction(success)
                    ]),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    map((latest) => latest[1]),
                    map((request) => findContributorJournalByReferenceNoAction({referenceNo: request.referenceNo})),
                    catchError(err => [toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })]
                    )
                )
            ),
        ));


}
