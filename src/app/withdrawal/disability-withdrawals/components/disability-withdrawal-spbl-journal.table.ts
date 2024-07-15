import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {DisabilityWithdrawal} from "@app/shared/models/disability-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";


@Component({
    selector: 'lcms-disability-withdrawal-spbl-journal',
    templateUrl: './disability-withdrawal-spbl-journal.table.html'
})
export class DisabilityWithdrawalSpblJournalTable implements OnDestroy {
    @Input() disabilityWithdrawal!: DisabilityWithdrawal | null;
    @Input() disabilityWithdrawalTransactions!: WithdrawalTransaction[];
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
