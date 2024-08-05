import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";
import {selectContribution} from "@app/deposit/contributions/store/contribution.selector";

@Component({
    selector: 'lcms-contribution-channel-editor-dialog',
    templateUrl: './contribution-channel-editor.dialog.html'
})

export class ContributionChannelEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributionChannel: ContributionChannel;
    @Output() onSave: EventEmitter<ContributionChannel> = new EventEmitter<ContributionChannel>();
    @Output() onUpdate: EventEmitter<ContributionChannel> = new EventEmitter<ContributionChannel>();
    @Output() onHide: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required],
            channelCategory: [ContributionChannelCategory.ATM, Validators.required],
        });
    }

    ngOnInit() {
    }

    doSave() {
        const value: ContributionChannel = {
            ...this.editorForm.value
        };
        this.onSave.emit(value);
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
        this.isEdit = this.contributionChannel != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.contributionChannel);
        }
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.onHide.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onUpdate.unsubscribe();
    }
}
