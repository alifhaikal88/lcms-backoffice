import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {AccountCode, AccountCodeResult} from '@app/shared/models/account-code.model';
import {
    findPagedAccountCodesAction,
    removeAccountCodeAction,
    saveAccountCodeAction,
    updateAccountCodeAction
} from '@app/common/account-codes/store/account-code.action';
import {selectAccountCodeResult} from '@app/common/account-codes/store/account-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-account-list-page',
    templateUrl: './account-code-list.page.html'
})
export class AccountCodeListPage implements OnInit {
    accountCodes$: Observable<AccountCodeResult>;
    selected: AccountCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.accountCodes$ = this.store.pipe(select(selectAccountCodeResult));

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
        this.store.dispatch(findPagedAccountCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedAccountCodesAction({
            filter: '',
            limit: 100,
            page: 1
        }));
        this.searchForm.controls['filter'].setValue('');
    }

    loadAccountCodes($event: any) {
        const limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedAccountCodesAction({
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

    update(accountCode: AccountCode) {
        this.selected = accountCode;
        this.show();
    }

    onSave(accountCode: AccountCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Account Code',
            accept: () => {
                this.store.dispatch(saveAccountCodeAction(accountCode));
            }
        });
    }

    onUpdate(accountCode: AccountCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Account Code',
            accept: () => {
                this.store.dispatch(updateAccountCodeAction(accountCode));
            }
        });
    }

    onDelete(accountCode: AccountCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Account Code',
            accept: () => {
                this.store.dispatch(removeAccountCodeAction(accountCode));
            }
        });
    }

    view(accountCode: AccountCode) {
        this.router.navigate(['/common/account-code', accountCode.code]);
    }

    protected readonly LIMIT = LIMIT;
}
