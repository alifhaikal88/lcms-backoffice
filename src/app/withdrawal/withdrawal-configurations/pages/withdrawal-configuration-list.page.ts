import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    WithdrawalConfiguration,
    WithdrawalConfigurationResult
} from "@app/shared/models/withdrawal-configuration.model";
import {
    selectWithdrawalConfigurationResult
} from "@app/withdrawal/withdrawal-configurations/store/withdrawal-configuration.selector";
import {
    findPagedWithdrawalConfigurationsAction,
    removeWithdrawalConfigurationAction,
    saveWithdrawalConfigurationAction,
    updateWithdrawalConfigurationAction
} from "@app/withdrawal/withdrawal-configurations/store/withdrawal-configuration.action";

@Component({
    selector: 'lcms-withdrawal-configuration-list-page',
    templateUrl: './withdrawal-configuration-list.page.html'
})
export class WithdrawalConfigurationListPage implements OnInit {
    configurations$: Observable<WithdrawalConfigurationResult>;
    selected!: WithdrawalConfiguration;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.configurations$ = this.store.pipe(select(selectWithdrawalConfigurationResult));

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
        this.store.dispatch(findPagedWithdrawalConfigurationsAction({
            filter: this.searchForm.controls['filter'].value,
            limit:100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedWithdrawalConfigurationsAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadConfigurations($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedWithdrawalConfigurationsAction({
            filter: '',
            limit:100,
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
        //this.selected = null;
        this.show();
    }

    update(configuration: WithdrawalConfiguration) {
        this.selected = configuration;
        this.show();
    }

    onSave(configuration: WithdrawalConfiguration): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Configuration',
            accept: () => {
                this.store.dispatch(saveWithdrawalConfigurationAction(configuration));
            }
        });
    }

    onUpdate(configuration: WithdrawalConfiguration): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Configuration',
            accept: () => {
                this.store.dispatch(updateWithdrawalConfigurationAction(configuration));
            }
        });
    }

    onDelete(configuration: WithdrawalConfiguration): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Configuration',
            accept: () => {
                this.store.dispatch(removeWithdrawalConfigurationAction(configuration));
            }
        });
    }

    view(configuration: WithdrawalConfiguration) {
        this.router.navigate(['/withdrawal/withdrawal-configurations', configuration.key]);
    }
}
