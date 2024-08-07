import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {EscalationCode, EscalationCodeResult} from '@app/shared/models/escalation-code.model';
import {
    findPagedEscalationCodesAction,
    removeEscalationCodeAction,
    saveEscalationCodeAction,
    updateEscalationCodeAction
} from '@app/withdrawal/escalation-codes/store/escalation-code.action';
import {selectEscalationCodeResult} from '@app/withdrawal/escalation-codes/store/escalation-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-escalation-list-page',
    templateUrl: './escalation-code-list.page.html'
})
export class EscalationCodeListPage implements OnInit {
    escalationCodes$: Observable<EscalationCodeResult>;
    selected: EscalationCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.escalationCodes$ = this.store.pipe(select(selectEscalationCodeResult));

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
        this.store.dispatch(findPagedEscalationCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedEscalationCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadEscalationCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedEscalationCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit:100, page: computedPage,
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

    update(escalationCode: EscalationCode) {
        this.selected = escalationCode;
        this.show();
    }

    onSave(escalationCode: EscalationCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Escalation Code',
            accept: () => {
                this.store.dispatch(saveEscalationCodeAction(escalationCode));
            }
        });
    }

    onUpdate(escalationCode: EscalationCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Escalation Code',
            accept: () => {
                this.store.dispatch(updateEscalationCodeAction(escalationCode));
            }
        });
    }

    onDelete(escalationCode: EscalationCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Escalation Code',
            accept: () => {
                this.store.dispatch(removeEscalationCodeAction(escalationCode));
            }
        });
    }

    view(escalationCode: EscalationCode) {
        this.router.navigate(['/withdrawal/escalation-code', escalationCode.code]);
    }
}
