import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {DisabilityWithdrawal} from "@app/shared/models/disability-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-disability-withdrawal-document-checklist-table',
    templateUrl: './disability-withdrawal-document-checklist.table.html'
})
export class DisabilityWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() disabilityWithdrawal!: DisabilityWithdrawal | null;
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
