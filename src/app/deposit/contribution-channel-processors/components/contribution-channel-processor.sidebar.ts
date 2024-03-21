import {Component, OnDestroy} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {Mail} from 'src/app/demo/api/mail';
import {filter, Subscription} from 'rxjs';

@Component({
    selector: 'lcms-contribution-channel-processor-sidebar',
    templateUrl: './contribution-channel-processor.sidebar.html'
})
export class ContributionChannelProcessorSidebar implements OnDestroy {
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
            { label: 'MyTask', icon: 'pi pi-star', badge: this.badgeValues.assigned, routerLink: '/deposit/contribution-channel-processors/inbox/assigned' },
            { label: 'Open', icon: 'pi pi-bookmark', badge: this.badgeValues.pooled, routerLink: '/deposit/contribution-channel-processors/inbox/pooled' },
            { label: 'Archived', icon: 'pi pi-book', routerLink: '/deposit/contribution-channel-processors/inbox/archived' },
            { label: 'Reports', icon: 'pi pi-print' , routerLink: '/deposit/contribution-channel-processors/inbox/report' },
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
            { label: 'Inbox', icon: 'pi pi-bookmark', badge: this.badgeValues.assigned, routerLink: '/deposit/contribution-channel-processors/assigned' },
            { label: 'Starred', icon: 'pi pi-star', badge: this.badgeValues.pooled, routerLink: '/deposit/contribution-channel-processors/pooled' },
            { label: 'Archived', icon: 'pi pi-book', badge: this.badgeValues.archived, routerLink: '/deposit/contribution-channel-processors/archived' },
        ];
    }

    ngOnDestroy() {
        //this.mailSubscription.unsubscribe();
        this.routeSubscription.unsubscribe();
    }
}
