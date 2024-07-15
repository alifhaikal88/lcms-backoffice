import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {HajjWithdrawal} from "@app/shared/models/hajj-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";


@Component({
    selector: 'lcms-hajj-withdrawal-spbl-journal',
    templateUrl: './hajj-withdrawal-spbl-journal.table.html'
})
export class HajjWithdrawalSpblJournalTable implements OnDestroy {
    @Input() hajjWithdrawal!: HajjWithdrawal | null;
    @Input() hajjWithdrawalTransactions!: WithdrawalTransaction[];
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

