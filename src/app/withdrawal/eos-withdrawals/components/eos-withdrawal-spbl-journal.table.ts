import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {EosWithdrawal} from "@app/shared/models/eos-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";


@Component({
    selector: 'lcms-eos-withdrawal-spbl-journal',
    templateUrl: './eos-withdrawal-spbl-journal.table.html'
})
export class EosWithdrawalSpblJournalTable implements OnDestroy {
    @Input() eosWithdrawal!: EosWithdrawal | null;
    @Input() eosWithdrawalTransactions!: WithdrawalTransaction[];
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

