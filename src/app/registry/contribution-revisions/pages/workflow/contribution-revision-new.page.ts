import {AfterViewInit, ChangeDetectorRef, Component, Input, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Store} from '@ngrx/store';
import {Location} from '@angular/common';
import {ConfirmationService, MessageService} from 'primeng/api';
import {AppState} from '@app/core/core.state';
import {InputTextarea} from 'primeng/inputtextarea';
import {
    initContributionRevision,
    ContributionRevision,
    ContributionRevisionTaskSummary
} from "@app/shared/models/contribution-revision.model";
import {startContributionRevisionTaskAction} from "@app/registry/contribution-revisions/store/contribution-revision.action";

@Component({
    selector: 'lcms-contribution-revision-new-page',
    templateUrl: './contribution-revision-new.page.html',
})
export class ContributionRevisionNewPage implements OnInit, AfterViewInit {
    @Input() contributionRevisionTask!: ContributionRevisionTaskSummary;
    mainForm: FormGroup;

    constructor(public messageService: MessageService,
                public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public location: Location,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef) {
        this.mainForm = this.fb.group({
            id: [null],
            referenceNo: [null],
            description: [null],
            totalAmount: [0],
            deposit: [null],
        });
    }

    ngOnInit() {
    }

    ngAfterViewInit() {
    }

    completeTask() {
        if (this.validateDocument()) {
            this.confirmationService.confirm({
                message: 'Are you sure?',
                acceptLabel: 'Ya',
                rejectLabel: 'Tidak',
                accept: () => {

                    const ContributionRevision: ContributionRevision = <ContributionRevision>{
                        ...initContributionRevision,
                        ...this.mainForm.value,
                    };
                    this.store.dispatch(startContributionRevisionTaskAction(ContributionRevision));
                }
            });
        }
    }

    validateDocument() {
        return true;
    }

    goBack() {
        this.location.back();
    }
}
