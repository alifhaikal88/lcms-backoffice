import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {BankCode, BankCodeResult} from '@app/shared/models/bank-code.model';
import {
    findPagedBankCodesAction,
    removeBankCodeAction,
    saveBankCodeAction,
    updateBankCodeAction
} from '@app/common/bank-codes/store/bank-code.action';
import {selectBankCodeResult} from '@app/common/bank-codes/store/bank-code.selector';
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

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.bankCodes$ = this.store.pipe(select(selectBankCodeResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
        this.search();
        console.log(this.searchForm.value);  // Initial log to see what the form starts with

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            console.log(this.searchForm.value);  // Logs form values on every change after debouncing
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findPagedBankCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedBankCodesAction({
            filter: '',
            limit: 100,
            page: 1
        }));
        this.searchForm.controls['filter'].setValue('');
    }

    loadBankCodes($event: any) {
        const limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedBankCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: limit,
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

    protected readonly LIMIT = LIMIT;
}
