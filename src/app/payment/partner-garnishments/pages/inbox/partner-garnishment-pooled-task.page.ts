import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectPartnerGarnishmentPooledTaskResult} from '../../store/partner-garnishment.selector';
import {UntilDestroy} from "@ngneat/until-destroy";
import {PartnerGarnishmentTaskSummaryResult} from "@app/shared/models/partner-garnishment.model";
import {PaymentModuleState} from "@app/payment/payment.state";
import {PaymentService} from "@app/services/payment.service";
import {LIMIT} from "@app/app.constants";
import {
    countPartnerGarnishmentTaskAction,
    findPooledPartnerGarnishmentsAction
} from "@app/payment/partner-garnishments/store/partner-garnishment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-partner-garnishment-pooled-task-page',
    templateUrl: './partner-garnishment-pooled-task.page.html',
})
export class PartnerGarnishmentPooledTaskPage implements OnInit, OnDestroy {
    partnerGarnishmentPooledTaskResult$!: Observable<PartnerGarnishmentTaskSummaryResult>;
    partnerGarnishmentPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<PaymentModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: PaymentService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.partnerGarnishmentPooledTaskResult$ = this.store.pipe(select(selectPartnerGarnishmentPooledTaskResult));
        this.store.dispatch(findPooledPartnerGarnishmentsAction({filter: '', limit: 100, page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['/payment/partner-garnishment-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.paymentService.claimPartnerGarnishmentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPartnerGarnishmentTaskAction());
            });
    }

    completeTask(taskId: string) {
        this.paymentService.completePartnerGarnishmentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPartnerGarnishmentTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledPartnerGarnishmentsAction({filter: '', limit: 100, page: page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledPartnerGarnishmentsAction({filter: this.keyword, limit: 100, page: page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

