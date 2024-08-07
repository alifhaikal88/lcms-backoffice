import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {EligibilityCode, EligibilityCodeResult} from '@app/shared/models/eligibility-code.model';
import {
    findPagedEligibilityCodesAction,
    removeEligibilityCodeAction,
    saveEligibilityCodeAction,
    updateEligibilityCodeAction
} from '@app/withdrawal/eligibility-codes/store/eligibility-code.action';
import {selectEligibilityCodeResult} from '@app/withdrawal/eligibility-codes/store/eligibility-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-eligibility-list-page',
    templateUrl: './eligibility-code-list.page.html'
})
export class EligibilityCodeListPage implements OnInit {
    eligibilityCodes$: Observable<EligibilityCodeResult>;
    selected: EligibilityCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.eligibilityCodes$ = this.store.pipe(select(selectEligibilityCodeResult));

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
        this.store.dispatch(findPagedEligibilityCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedEligibilityCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadEligibilityCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedEligibilityCodesAction({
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

    update(eligibilityCode: EligibilityCode) {
        this.selected = eligibilityCode;
        this.show();
    }

    onSave(eligibilityCode: EligibilityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Eligibility Code',
            accept: () => {
                this.store.dispatch(saveEligibilityCodeAction(eligibilityCode));
            }
        });
    }

    onUpdate(eligibilityCode: EligibilityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Eligibility Code',
            accept: () => {
                this.store.dispatch(updateEligibilityCodeAction(eligibilityCode));
            }
        });
    }

    onDelete(eligibilityCode: EligibilityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Eligibility Code',
            accept: () => {
                this.store.dispatch(removeEligibilityCodeAction(eligibilityCode));
            }
        });
    }

    view(eligibilityCode: EligibilityCode) {
        this.router.navigate(['/withdrawal/eligibility-code', eligibilityCode.code]);
    }
}
