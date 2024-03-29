import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {DeathWithdrawal} from "@app/shared/models/death-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-death-withdrawal-document-table',
    templateUrl: './death-withdrawal-document.table.html'
})
export class DeathWithdrawalDocumentTable implements OnDestroy {
    @Input() deathWithdrawal!: DeathWithdrawal | null;
    @Input() withdrawalDocuments!: WithdrawalDocument[];
    @Output() onView: EventEmitter<WithdrawalDocument> = new EventEmitter<WithdrawalDocument>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
    }

    view(document: WithdrawalDocument): void {
        this.onView.emit(document);
    }

    ngOnDestroy() {
    }

}
