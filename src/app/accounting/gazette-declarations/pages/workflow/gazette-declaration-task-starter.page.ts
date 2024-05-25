import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    startGazetteDeclarationTaskAction
} from '@app/accounting/gazette-declarations/store/gazette-declaration.action';
import {GazetteDeclarationTaskStarter} from "@app/shared/models/gazette-declaration-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Observable} from "rxjs";
import {take} from "rxjs/operators";
import {
    selectDormantContributorAccounts, selectDormantVouchers
} from "@app/accounting/gazette-declarations/store/gazette-declaration.selector";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Voucher} from "@app/shared/models/voucher.model";

@Component({
    selector: 'lcms-gazette-declaration-task-starter-page',
    templateUrl: './gazette-declaration-task-starter.page.html'
})

export class GazetteDeclarationTaskStarterPage implements OnInit {
    editorForm: FormGroup;
    dormantContributorAccounts$: Observable<ContributorAccount[]>;
    dormantContributorVouchers$: Observable<Voucher[]>;
    contributorAccounts: ContributorAccount[] = [];
    vouchers: Voucher[] = [];
    totalAmount: number = 0;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.dormantContributorAccounts$ = this.store.pipe(select(selectDormantContributorAccounts))
        this.dormantContributorVouchers$ = this.store.pipe(select(selectDormantVouchers))
        this.editorForm = this.fb.group({
            declarationDate: [new Date(), Validators.required],
        });
    }

    ngOnInit(): void {
    }

    onRowSelect(account: ContributorAccount) {
        // setTimeout(() => {
        if (!this.contributorAccounts.includes(account)) {
            this.dormantContributorAccounts$.pipe(take(1)).subscribe(v => {
                const filteredAccounts = v.filter(v => v.accountNo === account.accountNo);
                this.contributorAccounts = this.contributorAccounts.concat(filteredAccounts);
                this.calculateTotalPayable();
            });
        }
        // }, 0);
    }

    onRowUnselect(account: ContributorAccount) {
        // setTimeout(() => {
        if (this.contributorAccounts.includes(account)) {
            this.contributorAccounts = this.contributorAccounts.filter(vr => vr.accountNo !== account.accountNo);
            this.calculateTotalPayable();
        }
        // }, 0);
    }

    private clearSelection() {
        this.contributorAccounts = [];
    }

    calculateTotalPayable() {
        // total up
        this.totalAmount = this.contributorAccounts.reduce((total, curr) => total += curr.currentBalance, 0);
        this.totalAmount = this.vouchers.reduce((total, curr) => total += curr.amount, 0);
    }

    doDraft() {
        const value: GazetteDeclarationTaskStarter = {
            ...this.editorForm.value,
            accounts: this.contributorAccounts,
            vouchers: this.vouchers
        };
        this.store.dispatch(startGazetteDeclarationTaskAction(value));
    }
}
