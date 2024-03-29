import {Component, OnDestroy} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {filter, Subscription} from 'rxjs';

@Component({
    selector: 'lcms-disability-withdrawal-sidebar',
    templateUrl: './disability-withdrawal.sidebar.html'
})
export class DisabilityWithdrawalSidebar implements OnDestroy {
    items: MenuItem[] = [];
    badgeValues: any;
    routeSubscription: Subscription;
    url: string = '';

    constructor(private router: Router) {
        this.badgeValues = {
            assigned: 100,
            pooled: 20,
            archived: 22,
        };
        this.items = [
            { label: 'MyTask', icon: 'pi pi-star', badge: this.badgeValues.assigned, routerLink: '/withdrawal/disability-withdrawals/inbox/assigned' },
            { label: 'Open', icon: 'pi pi-bookmark', badge: this.badgeValues.pooled, routerLink: '/withdrawal/disability-withdrawals/inbox/pooled' },
            { label: 'Archived', icon: 'pi pi-book', routerLink: '/withdrawal/disability-withdrawals/inbox/archived' },
            { label: 'Reports', icon: 'pi pi-print' , routerLink: '/withdrawal/disability-withdrawals/inbox/report' },
        ];
        this.routeSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((params: any) => {
            this.url = params.url;
        });
    }

    navigate(item: MenuItem) {
        if (item.routerLink) {
            this.router.navigate([item.routerLink]);
        }
    }

    updateSidebar() {
        this.items = [
            { label: 'Inbox', icon: 'pi pi-bookmark', badge: this.badgeValues.assigned, routerLink: '/withdrawal/disability-withdrawals/assigned' },
            { label: 'Starred', icon: 'pi pi-star', badge: this.badgeValues.pooled, routerLink: '/withdrawal/disability-withdrawals/pooled' },
            { label: 'Archived', icon: 'pi pi-book', badge: this.badgeValues.archived, routerLink: '/withdrawal/disability-withdrawals/archived' },
        ];
    }

    ngOnDestroy() {
        //this.mailSubscription.unsubscribe();
        this.routeSubscription.unsubscribe();
    }
}
