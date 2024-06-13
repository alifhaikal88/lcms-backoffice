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
    selector: 'lcms-recent-in-service-withdrawal-task-card',
    templateUrl: './recent-in-service-withdrawal-task.card.html',
})
export class RecentInServiceWithdrawalCard implements OnInit, OnDestroy {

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
            case WithdrawalType[WithdrawalType.EDUCATION] : {
                this.router.navigate(['/withdrawal/education-withdrawals/workflow/task/', withdrawal.taskId]);
            }
        }
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'education',
                label: 'Education Withdrawal',
                command: (e) => this.router.navigate(['/withdrawal/education-withdrawals/inbox/assigned'], {})
            },
            {
                id: 'hajj',
                label: 'Hajj Withdrawal',
                command: (e) => this.router.navigate(['/withdrawal/hajj-withdrawals/inbox/assigned'], {})
            },
            {
                id: 'housing',
                label: 'Housing Withdrawal',
                command: (e) => this.router.navigate(['/withdrawal/housing-withdrawals/inbox/assigned'], {})
            },
            {
                id: 'program',
                label: 'Program Withdrawal',
                command: (e) => this.router.navigate(['/withdrawal/program-withdrawals/inbox/assigned'], {})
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
