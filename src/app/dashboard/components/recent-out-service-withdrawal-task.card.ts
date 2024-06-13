import {Component, OnInit, OnDestroy, Input} from '@angular/core';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DashboardService} from "@app/services/dashboard.service";
import {Router} from "@angular/router";
import {DashboardWithdrawal} from "@app/shared/models/dashboard-withdrawal.model";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";
import {ContextMenu} from "primeng/contextmenu";
import {MenuItem} from "primeng/api";

@UntilDestroy()
@Component({
    selector: 'lcms-recent-end-service-withdrawal-task-card',
    templateUrl: './recent-out-service-withdrawal-task.card.html',
})
export class RecentOutServiceWithdrawalCard implements OnInit, OnDestroy {

    @Input() withdrawals: DashboardWithdrawal[] = [];
    actionMenuItems: MenuItem[] = [];

    constructor(
        private router: Router,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.initializeActionMenu();
    }

    viewWithdrawalTask(withdrawal: DashboardWithdrawal) {
        console.log("viewWithdrawalTask", withdrawal);
        switch (WithdrawalType[withdrawal.withdrawalType.toString() as keyof typeof WithdrawalType]) {
            case WithdrawalType[WithdrawalType.EOS] : {
                this.router.navigate(['/withdrawal/eos-withdrawals/workflow/task/', withdrawal.taskId]);
                break;
            }
            case WithdrawalType[WithdrawalType.DEATH] : {
                this.router.navigate(['/withdrawal/death-withdrawals/workflow/task/', withdrawal.taskId]);
                break;
            }
            case WithdrawalType[WithdrawalType.DISABILITY] : {
                this.router.navigate(['/withdrawal/disability-withdrawals/workflow/task/', withdrawal.taskId]);
                break;
            }
            case WithdrawalType[WithdrawalType.DORMANT] : {
                this.router.navigate(['/withdrawal/dormant-withdrawals/workflow/task/', withdrawal.taskId]);
                break;
            }
        }
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'eos',
                label: 'EOS Withdrawal',
                command: (e) => this.router.navigate(['/withdrawal/eos-withdrawals/inbox/assigned'], {})
            },
            {
                id: 'death',
                label: 'Death Withdrawal',
                command: (e) => this.router.navigate(['/withdrawal/death-withdrawals/inbox/assigned'], {})
            },
            {
                id: 'disability',
                label: 'Disability Withdrawal',
                command: (e) => this.router.navigate(['/withdrawal/disability-withdrawals/inbox/assigned'], {})
            },
            {
                id: 'dormant',
                label: 'Dormant Withdrawal',
                command: (e) => this.router.navigate(['/withdrawal/dormant-withdrawals/inbox/assigned'], {})
            },
        ];
    }

    setupActionMenu() {
    }


    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu?.show(event);
        }
    }

    ngOnDestroy(): void {
    }
}
