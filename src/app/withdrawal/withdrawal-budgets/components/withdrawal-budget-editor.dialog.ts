import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";

@Component({
    selector: 'lcms-withdrawal-budget-editor-dialog',
    templateUrl: './withdrawal-budget-editor.dialog.html'
})
export class WithdrawalBudgetEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() withdrawalBudget: WithdrawalBudget | null = null;
    @Output() onAdd: EventEmitter<WithdrawalBudget> = new EventEmitter<WithdrawalBudget>();
    @Output() onUpdate: EventEmitter<WithdrawalBudget> = new EventEmitter<WithdrawalBudget>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateWithdrawalBudget() {
        const value: WithdrawalBudget = {
            ...this.withdrawalBudget,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addWithdrawalBudget() {
        const tag: WithdrawalBudget = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.withdrawalBudget != null;
        if (this.isEdit) {
            this.editorForm.patchValue({withdrawalBudget: this.withdrawalBudget}); // todo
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
