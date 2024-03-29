import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {VoluntaryWithdrawal} from "@app/shared/models/voluntary-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-voluntary-withdrawal-document-table',
    templateUrl: './voluntary-withdrawal-document.table.html'
})
export class VoluntaryWithdrawalDocumentTable implements OnDestroy {
    @Input() voluntaryWithdrawal!: VoluntaryWithdrawal | null;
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
