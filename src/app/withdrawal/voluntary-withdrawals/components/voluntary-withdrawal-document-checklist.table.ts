import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {VoluntaryWithdrawal} from "@app/shared/models/voluntary-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-voluntary-withdrawal-document-checklist-table',
    templateUrl: './voluntary-withdrawal-document-checklist.table.html'
})
export class VoluntaryWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() voluntaryWithdrawal!: VoluntaryWithdrawal | null;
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
