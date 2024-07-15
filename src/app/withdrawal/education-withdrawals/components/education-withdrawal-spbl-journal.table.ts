import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {EducationWithdrawal} from "@app/shared/models/education-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";


@Component({
    selector: 'lcms-education-withdrawal-spbl-journal',
    templateUrl: '../../education-withdrawals/components/education-withdrawal-spbl-journal.table.html'
})
export class EducationWithdrawalSpblJournalTable implements OnDestroy {
    @Input() educationWithdrawal!: EducationWithdrawal | null;
    @Input() educationWithdrawalTransactions!: WithdrawalTransaction[];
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

