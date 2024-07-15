import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {ProgramWithdrawal} from "@app/shared/models/program-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";


@Component({
    selector: 'lcms-program-withdrawal-spbl-journal',
    templateUrl: './program-withdrawal-spbl-journal.table.html'
})
export class ProgramWithdrawalSpblJournalTable implements OnDestroy {
    @Input() programWithdrawal!: ProgramWithdrawal | null;
    @Input() programWithdrawalTransactions!: WithdrawalTransaction[];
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
