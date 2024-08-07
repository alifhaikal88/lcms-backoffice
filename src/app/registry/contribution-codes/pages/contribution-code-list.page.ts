import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {ContributionCode, ContributionCodeResult} from '@app/shared/models/contribution-code.model';
import {
    findPagedContributionCodesAction,
    removeContributionCodeAction,
    saveContributionCodeAction,
    updateContributionCodeAction
} from '@app/registry/contribution-codes/store/contribution-code.action';
import {selectContributionCodeResult} from '@app/registry/contribution-codes/store/contribution-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-contribution-list-page',
    templateUrl: './contribution-code-list.page.html'
})
export class ContributionCodeListPage implements OnInit {
    contributionCodes$: Observable<ContributionCodeResult>;
    selected: ContributionCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.contributionCodes$ = this.store.pipe(select(selectContributionCodeResult));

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
        this.store.dispatch(findPagedContributionCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedContributionCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadContributionCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedContributionCodesAction({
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

    edit(contributionCode: ContributionCode) {
        this.selected = contributionCode;
        this.show();
    }

    onSave(contributionCode: ContributionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Contribution Code',
            accept: () => {
                this.store.dispatch(saveContributionCodeAction(contributionCode));
            }
        });
    }

    onUpdate(contributionCode: ContributionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Contribution Code',
            accept: () => {
                this.store.dispatch(updateContributionCodeAction(contributionCode));
            }
        });
    }

    onDelete(contributionCode: ContributionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Contribution Code',
            accept: () => {
                this.store.dispatch(removeContributionCodeAction(contributionCode));
            }
        });
    }

    view(contributionCode: ContributionCode) {
        this.router.navigate(['/registry/contribution-code', contributionCode.code]);
    }
}
