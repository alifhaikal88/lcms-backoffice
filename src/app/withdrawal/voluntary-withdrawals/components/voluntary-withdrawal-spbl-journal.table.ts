import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {VoluntaryWithdrawal} from "@app/shared/models/voluntary-withdrawal.model";


@Component({
    selector: 'lcms-voluntary-withdrawal-spbl-journal',
    templateUrl: './voluntary-withdrawal-spbl-journal.table.html'
})
export class VoluntaryWithdrawalSpblJournalTable implements OnDestroy {
    @Input() voluntaryWithdrawal!: VoluntaryWithdrawal | null;
    @Input() voluntaryWithdrawalTransactions!: WithdrawalTransaction[];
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

