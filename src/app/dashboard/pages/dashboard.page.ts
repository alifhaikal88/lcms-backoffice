import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {Dashboard} from "@app/shared/models/dashboard-model";
import {DashboardService} from "@app/services/dashboard.service";

@Component({
    selector: 'lcms-dashboard-page',
    templateUrl: './dashboard.page.html'
})
export class DashboardPage implements OnInit {
    dashboard: Dashboard;
    display = false;

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
    }
}
