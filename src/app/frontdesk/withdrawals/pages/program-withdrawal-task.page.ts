import {AfterViewInit, ChangeDetectorRef, Component, Input, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select, Store} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {ProgramWithdrawal, ProgramWithdrawalTaskSummary} from "@app/shared/models/program-withdrawal.model";
import {FormBuilder, FormGroup} from "@angular/forms";
import {Observable} from "rxjs";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {ConfirmationService, MenuItem} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {AppState} from "@app/core/core.state";
import {Location} from "@angular/common";
import {ActivatedRoute, Router} from "@angular/router";
import {
    selectProgramWithdrawal,
    selectProgramWithdrawalDocumentChecklists,
    selectProgramWithdrawalDocuments, selectProgramWithdrawalTask
} from "@app/frontdesk/withdrawals/store/withdrawal.selector";
import {
    completeProgramWithdrawalTaskAction,
    findProgramWithdrawalDocumentChecklistsAction, findProgramWithdrawalDocumentsAction,
    findProgramWithdrawalTaskByTaskIdAction,
    pickupProgramWithdrawalDocumentAction,
    removeProgramWithdrawalTaskAction
} from "@app/frontdesk/withdrawals/store/withdrawal.action";
import {filter, skip} from "rxjs/operators";

@UntilDestroy()
@Component({
    selector: 'lcms-program-withdrawal-task-page',
    templateUrl: './program-withdrawal-task.page.html',
})
export class ProgramWithdrawalTaskPage implements OnInit {
    programWithdrawalTask$: Observable<ProgramWithdrawalTaskSummary>;
    programWithdrawalTask: ProgramWithdrawalTaskSummary | null;
    programWithdrawal: ProgramWithdrawal | null;
    programWithdrawalDocuments$: Observable<WithdrawalDocument[]>;
    programWithdrawalDocumentChecklists$: Observable<WithdrawalDocumentChecklist[]>;
    displayEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: any[] = [];
    mainForm: FormGroup;
    totalAmount = 0;


    constructor(public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public route: ActivatedRoute,
                public router: Router) {
        this.programWithdrawalTask$ = this.store.pipe(select(selectProgramWithdrawalTask));
        this.programWithdrawalDocuments$ = this.store.pipe(select(selectProgramWithdrawalDocuments));
        this.programWithdrawalDocumentChecklists$ = this.store.pipe(select(selectProgramWithdrawalDocumentChecklists));
    }

    ngOnInit() {
        this.programWithdrawalTask$.pipe(
            untilDestroyed(this),
            filter(task => task.taskId != null))
            .subscribe(task => {
                console.log(task);
                this.programWithdrawalTask = task;
                this.programWithdrawal = task.document;
                if (this.programWithdrawal && this.programWithdrawal.referenceNo) {
                    this.store.dispatch(findProgramWithdrawalDocumentsAction(this.programWithdrawal));
                    this.store.dispatch(findProgramWithdrawalDocumentChecklistsAction(this.programWithdrawal));
                    this.initializeActionMenu();
                    this.initializePrintMenu();
                }
            });

        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            this.store.dispatch(findProgramWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });

    }

    initializePrintMenu() {
        this.printMenuItems = [
            {
                id: 'print',
                label: 'Print',
                command: (e) => this.downloadOrder()
            },
            {
                id: 'print',
                label: 'Print',
                command: (e) => this.downloadOrder()
            },
        ];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'removeTask',
                label: 'Remove Task',
                command: (e) => this.removeTask({removeComment: 'Removed'})
            },
            {
                id: 'pickup',
                label: 'Pickup Documents',
                command: (e) => this.doPickup()
            },
            {
                id: 'compare',
                label: 'Doc vs Data',
                command: (e) => this.doCompare()
            },
        ];
    }

    setupActionMenu() {
    }

    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu?.show(event);
        }
    }

    downloadOrder() {
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeProgramWithdrawalTaskAction({taskId: this.programWithdrawalTask.taskId}));
            }
        });
    }

    rejectTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeProgramWithdrawalTaskAction({
                    taskId: this.programWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    doPickup(): void {
        this.store.dispatch(pickupProgramWithdrawalDocumentAction(this.programWithdrawal));
    }

    doCompare(): void {
    }

    viewDocument(document: WithdrawalDocument): void {
    }
}
