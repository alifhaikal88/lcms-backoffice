import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DashboardPage } from "@app/shared/models/dashboard-page.model";

@Component({
    selector: 'lcms-dashboard-view-page',
    templateUrl: './dashboard-view.page.html'
})
export class DashboardViewPage implements OnInit {
    currentDashboardView = 'Default Dashboard View';

    constructor(private router: Router) {}

    ngOnInit(): void {}

    navigateToSelectedPage(selectedOption: DashboardPage) {
        if (selectedOption && selectedOption.uri) {
            this.currentDashboardView = selectedOption.description || 'Unnamed Dashboard'; // Update the view name
            this.router.navigateByUrl(selectedOption.uri).catch(err => {
                console.error('Failed to navigate:', err);
            });
        }
    }
}

