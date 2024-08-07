import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    WithdrawalEscalationConfiguration,
    WithdrawalEscalationConfigurationResult
} from "@app/shared/models/withdrawal-escalation-configuration.model";
import {
    selectWithdrawalEscalationConfigurationResult
} from "@app/withdrawal/withdrawal-escalation-configurations/store/withdrawal-escalation-configuration.selector";
import {
    findPagedWithdrawalEscalationConfigurationsAction,
    removeWithdrawalEscalationConfigurationAction,
    saveWithdrawalEscalationConfigurationAction,
    updateWithdrawalEscalationConfigurationAction
} from "@app/withdrawal/withdrawal-escalation-configurations/store/withdrawal-escalation-configuration.action";

@Component({
    selector: 'lcms-withdrawal-escalation-configuration-list-page',
    templateUrl: './withdrawal-escalation-configuration-list.page.html'
})
export class WithdrawalEscalationConfigurationListPage implements OnInit {
    configurations$: Observable<WithdrawalEscalationConfigurationResult>;
    selected!: WithdrawalEscalationConfiguration;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.configurations$ = this.store.pipe(select(selectWithdrawalEscalationConfigurationResult));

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
        this.store.dispatch(findPagedWithdrawalEscalationConfigurationsAction({
            filter: this.searchForm.controls['filter'].value,
            limit:100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedWithdrawalEscalationConfigurationsAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadConfigurations($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedWithdrawalEscalationConfigurationsAction({
            filter: '',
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
        //this.selected = null;
        this.show();
    }

    update(configuration: WithdrawalEscalationConfiguration) {
        this.selected = configuration;
        this.show();
    }

    onSave(configuration: WithdrawalEscalationConfiguration): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Configuration',
            accept: () => {
                this.store.dispatch(saveWithdrawalEscalationConfigurationAction(configuration));
            }
        });
    }

    onUpdate(configuration: WithdrawalEscalationConfiguration): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Configuration',
            accept: () => {
                this.store.dispatch(updateWithdrawalEscalationConfigurationAction(configuration));
            }
        });
    }

    onDelete(configuration: WithdrawalEscalationConfiguration): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Configuration',
            accept: () => {
                this.store.dispatch(removeWithdrawalEscalationConfigurationAction(configuration));
            }
        });
    }

    view(configuration: WithdrawalEscalationConfiguration) {
        this.router.navigate(['/withdrawal/withdrawal-escalation-configurations', configuration.taskName]);
    }
}
