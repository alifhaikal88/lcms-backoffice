import {AfterViewInit, ChangeDetectorRef, Component, Input, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Store} from '@ngrx/store';
import {Location} from '@angular/common';
import {ConfirmationService, MessageService} from 'primeng/api';
import {AppState} from '@app/core/core.state';
import {InputTextarea} from 'primeng/inputtextarea';
import {
    initContributorRevision,
    ContributorRevision,
    ContributorRevisionTaskSummary
} from "@app/shared/models/contributor-revision.model";
import {startContributorRevisionTaskAction} from "@app/registry/contributor-revisions/store/contributor-revision.action";

@Component({
    selector: 'lcms-contributor-revision-new-page',
    templateUrl: './contributor-revision-new.page.html',
})
export class ContributorRevisionNewPage implements OnInit, AfterViewInit {
    @Input() contributorRevisionTask!: ContributorRevisionTaskSummary;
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

                    const ContributorRevision: ContributorRevision = <ContributorRevision>{
                        ...initContributorRevision,
                        ...this.mainForm.value,
                    };
                    this.store.dispatch(startContributorRevisionTaskAction(ContributorRevision));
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
