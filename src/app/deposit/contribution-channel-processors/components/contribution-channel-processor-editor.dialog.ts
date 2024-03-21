import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributionChannelProcessor} from "@app/shared/models/contribution-channel-processor.model";

@Component({
    selector: 'lcms-contribution-channel-processor-editor-dialog',
    templateUrl: './contribution-channel-processor-editor.dialog.html'
})

export class ContributionChannelProcessorEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributionChannelProcessor!: ContributionChannelProcessor | null;

    @Output() update: EventEmitter<ContributionChannelProcessor> = new EventEmitter<ContributionChannelProcessor>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributionChannelProcessor = {
            ...this.contributionChannelProcessor,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.contributionChannelProcessor) {
            this.editorForm.patchValue(this.contributionChannelProcessor);
        } else {
            this.editorForm.reset();
        }
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.update.unsubscribe();
    }
}
