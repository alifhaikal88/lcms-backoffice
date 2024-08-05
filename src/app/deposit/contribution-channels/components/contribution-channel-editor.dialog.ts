import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";

@Component({
    selector: 'lcms-contribution-channel-editor-dialog',
    templateUrl: './contribution-channel-editor.dialog.html'
})

export class ContributionChannelEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributionChannel: ContributionChannel;
    @Output() onCreate: EventEmitter<ContributionChannel> = new EventEmitter<ContributionChannel>();
    @Output() onUpdate: EventEmitter<ContributionChannel> = new EventEmitter<ContributionChannel>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doCreate() {
        const value: ContributionChannel = {
            ...this.editorForm.value
        };
        this.onCreate.emit(value);
        this.hide();
    }

    doUpdate() {
        const value: ContributionChannel = {
            ...this.contributionChannel,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }


    show() {
        this.editorForm.patchValue(this.contributionChannel);
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onUpdate.unsubscribe();
    }
}
