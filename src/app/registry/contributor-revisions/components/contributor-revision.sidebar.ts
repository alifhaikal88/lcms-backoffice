import { Component, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { NavigationEnd, Router } from '@angular/router';
import { Mail } from 'src/app/demo/api/mail';
import { MailService } from 'src/app/demo/components/apps/mail/service/mail.service';
import { filter, Subscription } from 'rxjs';

@Component({
    selector: 'lcms-contributor-revision-sidebar',
    templateUrl: './contributor-revision.sidebar.html'
})
export class ContributorRevisionSidebar implements OnDestroy {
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
            { label: 'Inbox', icon: 'pi pi-star', badge: this.badgeValues.assigned, routerLink: '/registry/contributor-revisions/inbox/assigned' },
            { label: 'Pool', icon: 'pi pi-bookmark', badge: this.badgeValues.pooled, routerLink: '/registry/contributor-revisions/inbox/pooled' },
            { label: 'Archived', icon: 'pi pi-book', badge: this.badgeValues.archived, routerLink: '/registry/contributor-revisions/inbox/archived' },
            { label: 'Reports', icon: 'pi pi-print', routerLink: '/registry/contribution-revisions/inbox/report' },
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
            { label: 'Inbox', icon: 'pi pi-bookmark', badge: this.badgeValues.assigned, routerLink: '/registry/contributor-revisions/assigned' },
            { label: 'Starred', icon: 'pi pi-star', badge: this.badgeValues.pooled, routerLink: '/registry/contributor-revisions/pooled' },
            { label: 'Archived', icon: 'pi pi-book', badge: this.badgeValues.archived, routerLink: '/registry/contributor-revisions/archived' },
        ];
    }

    ngOnDestroy() {
        //this.mailSubscription.unsubscribe();
        this.routeSubscription.unsubscribe();
    }
}
