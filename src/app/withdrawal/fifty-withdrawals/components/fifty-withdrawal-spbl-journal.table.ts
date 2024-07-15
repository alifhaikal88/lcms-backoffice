import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {FiftyWithdrawal} from "@app/shared/models/fifty-withdrawal.model";


@Component({
    selector: 'lcms-fifty-withdrawal-spbl-journal',
    templateUrl: './fifty-withdrawal-spbl-journal.table.html'
})
export class FiftyWithdrawalSpblJournalTable implements OnDestroy {
    @Input() fiftyWithdrawal!: FiftyWithdrawal | null;
    @Input() fiftyWithdrawalTransactions!: WithdrawalTransaction[];
    @Output() onView: EventEmitter<WithdrawalTransaction> = new EventEmitter<WithdrawalTransaction>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
    }

    view(spblJournalTable: WithdrawalTransaction): void {
        this.onView.emit(spblJournalTable);
    }

    ngOnDestroy() {
    }
}

