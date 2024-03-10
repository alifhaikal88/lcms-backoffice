import {Component, OnDestroy} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {Mail} from 'src/app/demo/api/mail';
import {filter, Subscription} from 'rxjs';

@Component({
    selector: 'lcms-referral-sidebar',
    templateUrl: './referral.sidebar.html'
})
export class ReferralSidebar implements OnDestroy {
    items: MenuItem[] = [];
    badgeValues: any;
    //mailSubscription: Subscription;
    routeSubscription: Subscription;
    url: string = '';

    constructor(private router: Router) {
        this.badgeValues = {
            assigned: 100,
            pooled: 20,
            archived: 22,
        };
        this.items = [
            { label: 'MyTask', icon: 'pi pi-star', badge: this.badgeValues.assigned, routerLink: '/payment/referrals/inbox/assigned' },
            { label: 'Open', icon: 'pi pi-bookmark', badge: this.badgeValues.pooled, routerLink: '/payment/referrals/inbox/pooled' },
            { label: 'Archived', icon: 'pi pi-book', routerLink: '/payment/referrals/inbox/archived' },
            { label: 'Reports', icon: 'pi pi-print' , routerLink: '/payment/referrals/inbox/report' },
        ];
        //this.mailSubscription = this.mailService.mails$.subscribe(data => this.getBadgeValues(data));
        this.routeSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((params: any) => {
            this.url = params.url;
        });
    }

    navigate(item: MenuItem) {
        if (item.routerLink) {
            this.router.navigate([item.routerLink]);
        }
    }

    getBadgeValues(data: Mail[]) {
        this.badgeValues = {
            assigned: 100,
            pooled: 20,
            archived: 22,
        };

        this.updateSidebar();
    }

    updateSidebar() {
        this.items = [
            { label: 'Inbox', icon: 'pi pi-bookmark', badge: this.badgeValues.assigned, routerLink: '/payment/referrals/assigned' },
            { label: 'Starred', icon: 'pi pi-star', badge: this.badgeValues.pooled, routerLink: '/payment/referrals/pooled' },
            { label: 'Archived', icon: 'pi pi-book', badge: this.badgeValues.archived, routerLink: '/payment/referrals/archived' },
        ];
    }

    ngOnDestroy() {
        //this.mailSubscription.unsubscribe();
        this.routeSubscription.unsubscribe();
    }
}
