import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {DashboardService} from "@app/services/dashboard.service";
import {FrontdeskDashboardMetric} from "@app/shared/models/frontdesk-dashboard-model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {embedDashboard} from "@superset-ui/embedded-sdk";
import {SupersetService} from "@app/services/superset.service";
import {bo} from "@fullcalendar/core/internal-common";

@UntilDestroy()
@Component({
    selector: 'lcms-superset-msd-dashboard-page',
    templateUrl: './superset-msd-dashboard.page.html'
})
export class SupersetMsdDashboardPage implements OnInit {
    dashboard: FrontdeskDashboardMetric;
    metrics: FrontdeskDashboardMetric[] = [];
    body = {
        "username": "admin3",
        "password": "admin3",
        "provider": "db"
    }


    constructor(
        private store: Store<any>,
        private router: Router,
        private dashboardService: DashboardService,
        private supersetService: SupersetService) {
    }

    ngOnInit(): void {

        embedDashboard({
            id: "1", // given by the Superset embedding UI
            supersetDomain: "http://127.0.0.1:8088",
            mountPoint: document.getElementById("superset-container"),
            fetchGuestToken: () => this.fetchGuestToken(),
            dashboardUiConfig: {
                hideTitle: true,
                filters: {
                    expanded: true,
                },
                urlParams: {}
            },
        });
    }

    async fetchGuestToken() {
        const url = 'http://127.0.0.1:8088/api/v1/security/login';
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }, body: JSON.stringify({
                username: "admin3",
                password: "admin3",
                provider: "db"
            })
        });
        const data = await response.json();
        return data.access_token;
    }
}

