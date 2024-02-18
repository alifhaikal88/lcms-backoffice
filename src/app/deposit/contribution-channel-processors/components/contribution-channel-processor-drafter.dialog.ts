import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from "primeng/dialog";
import {ContributionChannelProcessorDrafter} from "@app/shared/models/contribution-channel-processor-drafter.model";

@Component({
    selector: 'lcms-contribution-channel-processor-drafter-dialog',
    templateUrl: './contribution-channel-processor-drafter.dialog.html'
})

export class ContributionChannelProcessorDrafterDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Output() onDraft: EventEmitter<ContributionChannelProcessorDrafter> = new EventEmitter<ContributionChannelProcessorDrafter>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
        this.editorForm = this.fb.group({
            month: [null, Validators.required],
            year: [null, Validators.required],
            description: [null, Validators.required],
            channel: [null, Validators.required],
        });
    }

    doDraft() {
        const value: ContributionChannelProcessorDrafter = {
            ...this.editorForm.value
        };
        this.onDraft.emit(value);
        this.hide();
    }


    show() {
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onDraft.unsubscribe();
    }
}
