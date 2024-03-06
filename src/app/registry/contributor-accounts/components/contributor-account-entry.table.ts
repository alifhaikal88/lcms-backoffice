import {Component, EventEmitter, Input, OnDestroy, Output, SimpleChanges} from '@angular/core';
import {ProgramWithdrawal} from "@app/shared/models/program-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder, Validators} from "@angular/forms";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {ContributorAccountEntry} from "@app/shared/models/contributor-account-entry.model";

@Component({
    selector: 'lcms-contributor-account-entry-table',
    templateUrl: './contributor-account-entry.table.html'
})
export class ContributorAccountEntryTable implements OnDestroy {
    @Input() contributorAccount!: ContributorAccount | null;
    @Input() contributorAccountEntries!: ContributorAccountEntry[];
    totalDebit: number = 0;
    totalCredit: number = 0;

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
    }

    ngOnChanges(changes: SimpleChanges) {
        // Check if contributorAccountEntries have changed
        if (changes['contributorAccountEntries']) {
            this.calculateTotals(this.contributorAccountEntries);
        }
    }
    calculateTotals(entries: ContributorAccountEntry[]): void {
        this.totalDebit = entries.reduce((sum, item) => sum + (item.debit || 0), 0);
        this.totalCredit = entries.reduce((sum, item) => sum + (item.credit || 0), 0);
    }

    ngOnDestroy() {
    }

}
