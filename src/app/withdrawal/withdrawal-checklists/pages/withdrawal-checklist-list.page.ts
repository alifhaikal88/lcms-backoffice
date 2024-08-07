import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {
    findPagedWithdrawalChecklistsAction
} from '@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.action';
import {WithdrawalChecklist, WithdrawalChecklistResult} from '@app/shared/models/withdrawal-checklist.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {
    selectWithdrawalChecklistResult
} from '@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.selector';

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-checklist-list-page',
    templateUrl: './withdrawal-checklist-list.page.html',
})
export class WithdrawalChecklistListPage implements OnInit {
    withdrawalChecklists$: Observable<WithdrawalChecklistResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.withdrawalChecklists$ = this.store.pipe(select(selectWithdrawalChecklistResult));

        this.searchForm = this.fb.group({
            filter: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.menuItems = [
            {label: 'Remove', icon: 'pi pi-fw pi-ban', command: () => this.doSomething()},
            {label: 'Delete', icon: 'pi pi-fw pi-trash', command: () => this.doSomething()},
        ];
    }

    doSomething(): void {

    }

    loadWithdrawalChecklists($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedWithdrawalChecklistsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit:100,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedWithdrawalChecklistsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit:100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedWithdrawalChecklistsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit:100,
            page: 1
        }));
    }

    view(contribution: WithdrawalChecklist) {
        this.router.navigate(['/withdrawal/withdrawal-checklists', contribution.id]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
