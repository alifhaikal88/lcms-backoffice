import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DashboardPage} from "@app/shared/models/dashboard-page.model";

@Component({
    selector: 'lcms-dashboard-page-editor-dialog',
    templateUrl: './dashboard-page-editor.dialog.html'
})

export class DashboardPageEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() dashboardPage!: DashboardPage;
    @Output() onAdd: EventEmitter<DashboardPage> = new EventEmitter<DashboardPage>();
    @Output() onUpdate: EventEmitter<DashboardPage> = new EventEmitter<DashboardPage>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateDashboardPage() {
        const value: DashboardPage = {
            ...this.dashboardPage,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addDashboardPage() {
        const tag: DashboardPage = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.dashboardPage != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.dashboardPage);
        }
    }

    hide() {
        this.onClose.emit(false);
        this.editorForm.reset();
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
