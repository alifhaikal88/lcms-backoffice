import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectGazetteDeclarationPooledTaskResult} from '../../store/gazette-declaration.selector';
import {UntilDestroy} from "@ngneat/until-destroy";
import {GazetteDeclarationTaskSummaryResult} from "@app/shared/models/gazette-declaration.model";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {AccountingService} from "@app/services/accounting.service";
import {LIMIT} from "@app/app.constants";
import {
    countGazetteDeclarationTaskAction,
    findPooledGazetteDeclarationsAction
} from "@app/accounting/gazette-declarations/store/gazette-declaration.action";

@UntilDestroy()
@Component({
    selector: 'lcms-gazette-declaration-pooled-task-page',
    templateUrl: './gazette-declaration-pooled-task.page.html',
})
export class GazetteDeclarationPooledTaskPage implements OnInit, OnDestroy {
    gazetteDeclarationPooledTaskResult$!: Observable<GazetteDeclarationTaskSummaryResult>;
    gazetteDeclarationPooledCountTask$!: Observable<number>;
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
        this.gazetteDeclarationPooledTaskResult$ = this.store.pipe(select(selectGazetteDeclarationPooledTaskResult));
        this.store.dispatch(findPooledGazetteDeclarationsAction({filter: '', limit:100, page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['/accounting/gazette-declaration-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.paymentService.claimGazetteDeclarationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countGazetteDeclarationTaskAction());
            });
    }

    completeTask(taskId: string) {
        this.paymentService.completeGazetteDeclarationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countGazetteDeclarationTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledGazetteDeclarationsAction({filter: '', limit:limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledGazetteDeclarationsAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

