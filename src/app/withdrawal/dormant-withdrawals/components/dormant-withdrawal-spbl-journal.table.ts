import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {DormantWithdrawal} from "@app/shared/models/dormant-withdrawal.model";


@Component({
    selector: 'lcms-dormant-withdrawal-spbl-journal',
    templateUrl: './dormant-withdrawal-spbl-journal.table.html'
})
export class DormantWithdrawalSpblJournalTable implements OnDestroy {
    @Input() dormantWithdrawal!: DormantWithdrawal | null;
    @Input() dormantWithdrawalTransactions!: WithdrawalTransaction[];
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

