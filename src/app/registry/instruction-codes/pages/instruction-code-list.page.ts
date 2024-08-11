import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {InstructionCode, InstructionCodeResult} from '@app/shared/models/instruction-code.model';
import {
    findPagedInstructionCodesAction,
    removeInstructionCodeAction,
    saveInstructionCodeAction,
    updateInstructionCodeAction
} from '@app/registry/instruction-codes/store/instruction-code.action';
import {selectInstructionCodeResult} from '@app/registry/instruction-codes/store/instruction-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-instruction-list-page',
    templateUrl: './instruction-code-list.page.html'
})
export class InstructionCodeListPage implements OnInit {
    instructionCodes$: Observable<InstructionCodeResult>;
    selected: InstructionCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.instructionCodes$ = this.store.pipe(select(selectInstructionCodeResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
        this.search();
        console.log(this.searchForm.value);  // Initial log to see what the form starts with

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            console.log(this.searchForm.value);  // Logs form values on every change after debouncing
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findPagedInstructionCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedInstructionCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadInstructionCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedInstructionCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: limit,
            page: computedPage,
        }));
    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    add() {
        this.selected = null;
        this.show();
    }

    edit(instructionCode: InstructionCode) {
        this.selected = instructionCode;
        this.show();
    }

    onSave(instructionCode: InstructionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Instruction Code',
            accept: () => {
                this.store.dispatch(saveInstructionCodeAction(instructionCode));
            }
        });
    }

    onUpdate(instructionCode: InstructionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Instruction Code',
            accept: () => {
                this.store.dispatch(updateInstructionCodeAction(instructionCode));
            }
        });
    }

    onDelete(instructionCode: InstructionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Instruction Code',
            accept: () => {
                this.store.dispatch(removeInstructionCodeAction(instructionCode));
            }
        });
    }

    view(instructionCode: InstructionCode) {
        this.router.navigate(['/registry/instruction-code', instructionCode.code]);
    }

    protected readonly LIMIT = LIMIT;
}
