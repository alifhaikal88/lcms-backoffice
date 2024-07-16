import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {VoluntaryWithdrawal} from "@app/shared/models/voluntary-withdrawal.model";
import {DeathWithdrawal} from "@app/shared/models/death-withdrawal.model";


@Component({
    selector: 'lcms-death-withdrawal-spbl-journal',
    templateUrl: './death-withdrawal-spbl-journal.table.html'
})
export class DeathWithdrawalSpblJournalTable implements OnDestroy {
    @Input() deathWithdrawal!: DeathWithdrawal | null;
    @Input() deathWithdrawalTransactions!: WithdrawalTransaction[];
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

