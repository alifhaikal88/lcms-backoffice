import {AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {filter, interval, Observable, startWith, Subscription} from 'rxjs';
import {select, Store} from "@ngrx/store";
import {
    selectContributionChannelProcessorTaskCount
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {TaskCount} from "@app/shared/models/task-count.model";
import {
    countContributionChannelProcessorTaskAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";

@Component({
    selector: 'lcms-contribution-channel-processor-sidebar',
    templateUrl: './contribution-channel-processor.sidebar.html'
})
export class ContributionChannelProcessorSidebar implements OnInit, AfterViewInit, OnDestroy {
    url: string = '';
    countSubscription: Subscription;
    routeSubscription: Subscription;
    contributionChannelProcessorTaskCount$: Observable<TaskCount>;
    items: MenuItem[] = [
        {
            label: 'MyTask',
            icon: 'pi pi-star',
            badge: '0',
            routerLink: '/deposit/contribution-channel-processors/inbox/assigned'
        },
        {
            label: 'Open',
            icon: 'pi pi-bookmark',
            badge: '0',
            routerLink: '/deposit/contribution-channel-processors/inbox/pooled'
        },
        {label: 'Archived', icon: 'pi pi-book', routerLink: '/deposit/contribution-channel-processors/inbox/archived'},
        {label: 'Reports', icon: 'pi pi-print', routerLink: '/deposit/contribution-channel-processors/inbox/report'},
    ];

    constructor(private router: Router,
                private store: Store<any>,
                private cdr: ChangeDetectorRef) {
        this.contributionChannelProcessorTaskCount$ = this.store.pipe(select(selectContributionChannelProcessorTaskCount));
    }

    ngOnInit() {
        this.countSubscription = interval(60000) // every 60 seconds
            .pipe(startWith(0)) // start immediately upon subscription
            .subscribe(() => {
                this.store.dispatch(countContributionChannelProcessorTaskAction());
            });
        this.routeSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((params: any) => {
            this.url = params.url;
        });
        if (this.items.length > 0) {
            this.url = this.items[0].routerLink as string; // Change index to 1 for "Open"
            this.router.navigate([this.url]); // Navigate to "Open" tab initially
        }
    }

    ngAfterViewInit() {
        this.contributionChannelProcessorTaskCount$.subscribe(taskCount => {
            this.items = this.items.map(item => {
                if (item.label === 'MyTask') {
                    return {...item, badge: `${taskCount.assigned}`};
                } else if (item.label === 'Open') {
                    return {...item, badge: `${taskCount.pooled}`};
                }
                return item;
            });
            this.cdr.detectChanges();
        });
    }

    navigate(item: MenuItem) {
        if (item.routerLink) {
            this.router.navigate([item.routerLink]);
        }
    }

    ngOnDestroy() {
        this.routeSubscription.unsubscribe();
        this.countSubscription.unsubscribe();
    }
}
