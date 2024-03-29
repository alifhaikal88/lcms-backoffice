import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {DisabilityWithdrawal} from "@app/shared/models/disability-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-disability-withdrawal-document-table',
    templateUrl: './disability-withdrawal-document.table.html'
})
export class DisabilityWithdrawalDocumentTable implements OnDestroy {
    @Input() disabilityWithdrawal!: DisabilityWithdrawal | null;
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
