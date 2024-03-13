import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {ProgramWithdrawal} from "@app/shared/models/program-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-program-withdrawal-document-checklist-table',
    templateUrl: './program-withdrawal-document-checklist.table.html'
})
export class ProgramWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() programWithdrawal!: ProgramWithdrawal | null;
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
