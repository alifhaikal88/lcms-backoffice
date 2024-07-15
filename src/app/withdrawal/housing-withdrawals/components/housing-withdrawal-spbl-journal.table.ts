import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {HousingWithdrawal} from "@app/shared/models/housing-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";


@Component({
    selector: 'lcms-housing-withdrawal-spbl-journal',
    templateUrl: './housing-withdrawal-spbl-journal.table.html'
})
export class HousingWithdrawalSpblJournalTable implements OnDestroy {
    @Input() housingWithdrawal!: HousingWithdrawal | null;
    @Input() housingWithdrawalTransactions!: WithdrawalTransaction[];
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
