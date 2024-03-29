import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {FiftyWithdrawal} from "@app/shared/models/fifty-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-fifty-withdrawal-document-checklist-table',
    templateUrl: './fifty-withdrawal-document-checklist.table.html'
})
export class FiftyWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() fiftyWithdrawal!: FiftyWithdrawal | null;
    @Input() withdrawalDocumentChecklists!: WithdrawalDocumentChecklist[];
    @Output() onView: EventEmitter<WithdrawalDocumentChecklist> = new EventEmitter<WithdrawalDocumentChecklist>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
    }

    view(documentChecklist: WithdrawalDocumentChecklist): void {
        this.onView.emit(documentChecklist);
    }

    ngOnDestroy() {
    }

}
