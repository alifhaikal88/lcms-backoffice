import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {EducationWithdrawal} from "@app/shared/models/education-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-education-withdrawal-document-table',
    templateUrl: './education-withdrawal-document.table.html'
})
export class EducationWithdrawalDocumentTable implements OnDestroy {
    @Input() educationWithdrawal!: EducationWithdrawal | null;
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
