import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {EducationWithdrawal} from "@app/shared/models/education-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-education-withdrawal-document-checklist-table',
    templateUrl: './education-withdrawal-document-checklist.table.html'
})
export class EducationWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() educationWithdrawal!: EducationWithdrawal | null;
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
