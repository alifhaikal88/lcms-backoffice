import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectGazetteDeclarationAssignedTaskResult,} from '../../store/gazette-declaration.selector';
import {LIMIT} from '@app/app.constants';
import {GazetteDeclarationTaskSummaryResult} from '@app/shared/models/gazette-declaration.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {AccountingModuleState} from '@app/accounting/accounting.state';
import {AccountingService} from '@app/services/accounting.service';
import {
    countGazetteDeclarationTaskAction,
    findAssignedGazetteDeclarationsAction
} from '../../store/gazette-declaration.action';

@UntilDestroy()
@Component({
    selector: 'lcms-gazette-declaration-assigned-task-page',
    templateUrl: './gazette-declaration-assigned-task.page.html',
})
export class GazetteDeclarationAssignedTaskPage implements OnInit, OnDestroy {
    gazetteDeclarationAssignedTaskResult$!: Observable<GazetteDeclarationTaskSummaryResult>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: AccountingService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.gazetteDeclarationAssignedTaskResult$ = this.store.pipe(select(selectGazetteDeclarationAssignedTaskResult));
        this.store.dispatch(findAssignedGazetteDeclarationsAction({filter: '', limit:100, page: 1}));
    }

    createTask() {
        this.router.navigate(['payment/gazette-declarations/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['payment/gazette-declarations/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.paymentService.completeGazetteDeclarationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countGazetteDeclarationTaskAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedGazetteDeclarationsAction({filter: '', limit:100, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedGazetteDeclarationsAction({filter: '', limit:limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

