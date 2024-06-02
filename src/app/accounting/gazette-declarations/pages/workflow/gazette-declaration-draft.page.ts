import {AfterViewInit, Component, OnInit} from '@angular/core';
import {GazetteDeclarationPage} from '@app/accounting/gazette-declarations/pages/workflow/gazette-declaration.page';
import {
    completeGazetteDeclarationTaskAction,
    findGazetteDeclarationAccountsAction,
    findGazetteDeclarationTransactionsAction,
    findGazetteDeclarationVouchersAction,
    removeGazetteDeclarationTaskAction
} from '@app/accounting/gazette-declarations/store/gazette-declaration.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectGazetteDeclaration,
    selectGazetteDeclarationAccounts,
    selectGazetteDeclarationTransactions,
    selectGazetteDeclarationVouchers,
} from '@app/accounting/gazette-declarations/store/gazette-declaration.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-gazette-declaration-draft-page',
    templateUrl: './gazette-declaration-draft.page.html',
})
export class GazetteDeclarationDraftPage extends GazetteDeclarationPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.gazetteDeclaration$ = this.store.pipe(select(selectGazetteDeclaration));
        this.gazetteDeclarationAccounts$ = this.store.pipe(select(selectGazetteDeclarationAccounts));
        this.gazetteDeclarationVouchers$ = this.store.pipe(select(selectGazetteDeclarationVouchers));
        this.gazetteDeclarationTransactions$ = this.store.pipe(select(selectGazetteDeclarationTransactions));

        this.gazetteDeclaration$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.gazetteDeclaration);
            this.gazetteDeclaration = journal;
            if (this.gazetteDeclaration && this.gazetteDeclaration.referenceNo) {
                this.store.dispatch(findGazetteDeclarationAccountsAction(this.gazetteDeclaration));
                this.store.dispatch(findGazetteDeclarationVouchersAction(this.gazetteDeclaration));
                this.store.dispatch(findGazetteDeclarationTransactionsAction(this.gazetteDeclaration));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'DRAFT', current: false},
            {status: 'REGISTER', current: true},
            {status: 'APPROVE', current: false}
        ];
    }

    override ngAfterViewInit() {
    }

    initializePrintMenu() {
        this.printMenuItems = [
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
                id: 'edit',
                label: 'Edit',
                command: (e) => this.showEditorDialog()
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
                this.store.dispatch(completeGazetteDeclarationTaskAction({taskId: this.gazetteDeclarationTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeGazetteDeclarationTaskAction({
                    taskId: this.gazetteDeclarationTask.taskId,
                    body: val
                }));
            }
        });
    }

}
