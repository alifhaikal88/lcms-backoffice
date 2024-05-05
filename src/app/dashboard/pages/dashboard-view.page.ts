import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardPage} from "@app/shared/models/dashboard-page.model";

@Component({
    selector: 'lcms-dashboard-view-page',
    templateUrl: './dashboard-view.page.html'
})
export class DashboardViewPage implements OnInit {
    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {

    }

    navigateToSelectedPage(selectedOption: DashboardPage) {
        if (selectedOption && selectedOption.uri) {
            this.router.navigateByUrl(selectedOption.uri).catch(err => {
                console.error('Failed to navigate:', err);
            });
        }
    }
}
