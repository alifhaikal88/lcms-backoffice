import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {BankCode, BankCodeResult} from '@app/shared/models/bank-code.model';
import {
    findPagedBankCodesAction,
    removeBankCodeAction,
    saveBankCodeAction,
    updateBankCodeAction
} from '@app/common/bank-codes/state/bank-code.action';
import {selectBankCodeResult} from '@app/common/bank-codes/state/bank-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-bank-list-page',
    templateUrl: './bank-code-list.page.html'
})
export class BankCodeListPage implements OnInit {
    bankCodes$: Observable<BankCodeResult>;
    selected: BankCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Data Management', routerLink: ['/data-management']},
        {
            label: 'Bank Codes',
            routerLink: ['/data-management/bank-codes']
        }
    ];

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private breadcrumbService: BreadcrumbService,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.bankCodes$ = this.store.pipe(select(selectBankCodeResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPagedBankCodesAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedBankCodesAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadBankCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedBankCodesAction({
            filter: this.searchForm.controls['filter'].value,
            page: computedPage,
        }));
    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    add() {
        this.selected = null;
        this.show();
    }

    update(bankCode: BankCode) {
        this.selected = bankCode;
        this.show();
    }

    onSave(bankCode: BankCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Bank Code',
            accept: () => {
                this.store.dispatch(saveBankCodeAction(bankCode));
            }
        });
    }

    onUpdate(bankCode: BankCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Bank Code',
            accept: () => {
                this.store.dispatch(updateBankCodeAction(bankCode));
            }
        });
    }

    onDelete(bankCode: BankCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Bank Code',
            accept: () => {
                this.store.dispatch(removeBankCodeAction(bankCode));
            }
        });
    }

    view(bankCode: BankCode) {
        this.router.navigate(['/common/bank-code', bankCode.code]);
    }
}
