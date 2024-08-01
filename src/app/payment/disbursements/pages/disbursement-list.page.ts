import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService} from 'primeng/api';
import {Disbursement, DisbursementResult} from "@app/shared/models/disbursement.model";
import {selectDisbursementResult} from "@app/payment/disbursements/store/disbursement.selector";
import {findPagedDisbursementsAction} from "@app/payment/disbursements/store/disbursement.action";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {subDays} from "date-fns/subDays";

@UntilDestroy()
@Component({
    selector: 'lcms-disbursement-list-page',
    templateUrl: './disbursement-list.page.html',
})
export class DisbursementListPage implements OnInit {
    disbursements$: Observable<DisbursementResult>;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.disbursements$ = this.store.pipe(select(selectDisbursementResult));

        this.searchForm = this.fb.group({
            filter: ['', Validators.required],
            paymentMethod: [PaymentMethod.EFT, Validators.required],
            fromDate: [subDays(new Date(), 1), Validators.required], // Yesterday
            toDate: [subDays(new Date(), -1), Validators.required], // End of today
        });
    }

    ngOnInit(): void {
        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            if (this.searchForm.valid) {
                this.search()
            }
        });

    }

    generator(): void {
        this.router.navigate(['/payment/disbursements/generator']);
    }

    loadDisbursements($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedDisbursementsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            paymentMethod: this.searchForm.controls['paymentMethod'].value ? this.searchForm.controls['paymentMethod'].value : PaymentMethod.EFT,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            limit: limit,
            page: 1
        }));
    }

    search() {
        this.store.dispatch(findPagedDisbursementsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            paymentMethod: this.searchForm.controls['paymentMethod'].value ? this.searchForm.controls['paymentMethod'].value : PaymentMethod.EFT,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedDisbursementsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            paymentMethod: this.searchForm.controls['paymentMethod'].value ? this.searchForm.controls['paymentMethod'].value : PaymentMethod.EFT,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value, limit: 100,
            page: 1
        }));
    }

    view(disbursement: Disbursement) {
        this.router.navigate(['/payment/disbursements', disbursement.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
