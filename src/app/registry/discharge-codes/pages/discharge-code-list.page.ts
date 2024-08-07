import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    findPagedDischargeCodesAction,
    removeDischargeCodeAction,
    saveDischargeCodeAction,
    updateDischargeCodeAction
} from "@app/registry/discharge-codes/store/discharge-code.action";
import {DischargeCode, DischargeCodeResult} from "@app/shared/models/discharge-code.model";
import {selectDischargeCodeResult} from "@app/registry/discharge-codes/store/discharge-code.selector";

@Component({
    selector: 'lcms-discharge-code-list-page',
    templateUrl: './discharge-code-list.page.html'
})
export class DischargeCodeListPage implements OnInit {
    dischargeCodes$: Observable<DischargeCodeResult>;
    selected: DischargeCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.dischargeCodes$ = this.store.pipe(select(selectDischargeCodeResult));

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
        this.store.dispatch(findPagedDischargeCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedDischargeCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loaddischargeCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedDischargeCodesAction({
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

    update(dischargeCode: DischargeCode) {
        this.selected = dischargeCode;
        this.show();
    }

    onSave(dischargeCode: DischargeCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Eligibility Code',
            accept: () => {
                this.store.dispatch(saveDischargeCodeAction(dischargeCode));
            }
        });
    }

    onUpdate(dischargeCode: DischargeCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Eligibility Code',
            accept: () => {
                this.store.dispatch(updateDischargeCodeAction(dischargeCode));
            }
        });
    }

    onDelete(dischargeCode: DischargeCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Eligibility Code',
            accept: () => {
                this.store.dispatch(removeDischargeCodeAction(dischargeCode));
            }
        });
    }

    view(dischargeCode: DischargeCode) {
        this.router.navigate(['/registry/discharge-code', dischargeCode.code]);
    }
}
