import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {RankCode} from "@app/shared/models/rank-code.model";

@Component({
    selector: 'lcms-rank-code-editor-dialog',
    templateUrl: './rank-code-editor.dialog.html'
})

export class RankCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() rankCode: RankCode | null = null;
    @Output() onSave: EventEmitter<RankCode> = new EventEmitter<RankCode>();
    @Output() onUpdate: EventEmitter<RankCode> = new EventEmitter<RankCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateRankCode() {
        const value: RankCode = {
            ...this.rankCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addRankCode() {
        const tag: RankCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.rankCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue({rankCode: this.rankCode}); // todo
        }
    }

    hide() {
        this.onClose.emit(false);
        this.editorForm.reset();
    }

    ngOnDestroy() {
        this.onSave.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
