import {AfterViewInit, ChangeDetectorRef, Component, Input, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Store} from '@ngrx/store';
import {Location} from '@angular/common';
import {ConfirmationService, MessageService} from 'primeng/api';
import {AppState} from '@app/core/core.state';
import {InputTextarea} from 'primeng/inputtextarea';
import {
    initContributorJournal,
    ContributorJournal,
    ContributorJournalTaskSummary
} from "@app/shared/models/contributor-journal.model";
import {startContributorJournalTaskAction} from "@app/registry/contributor-journals/store/contributor-journal.action";

@Component({
    selector: 'fm-contributor-journal-new-page',
    templateUrl: './contributor-journal-new.page.html',
})
export class ContributorJournalNewPage implements OnInit, AfterViewInit {
    @Input() ContributorJournalTask: ContributorJournalTaskSummary;
    @ViewChild('descRef') descElm: InputTextarea;
    mainForm: FormGroup;

    constructor(public messageService: MessageService,
                public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public location: Location,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef) {
    }

    ngOnInit() {
        this.createForm();
    }

    private createForm() {
        this.mainForm = this.fb.group({
            id: [null],
            referenceNo: [null],
            description: [null],
            totalAmount: [0],
            deposit: [null],
        });
    }

    ngAfterViewInit() {
        setTimeout(() => {
            (<any>this.descElm).nativeElement.focus();
        }, 0);
    }

    completeTask() {
        if (this.validateDocument()) {
            this.confirmationService.confirm({
                message: 'Anda pasti semua maklumat yang dimasukkan adalah tepat?',
                acceptLabel: 'Ya',
                rejectLabel: 'Tidak',
                accept: () => {

                    const ContributorJournal: ContributorJournal = <ContributorJournal>{
                        ...initContributorJournal,
                        ...this.mainForm.value,
                    };
                    this.store.dispatch(startContributorJournalTaskAction(ContributorJournal));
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
