import {AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {filter, interval, Observable, startWith, Subscription} from 'rxjs';
import {select, Store} from "@ngrx/store";
import {
    selectUserOnboardingApplicationTaskCount
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.selector";
import {TaskCount} from "@app/shared/models/task-count.model";
import {
    countUserOnboardingApplicationTaskAction
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.action";

@Component({
    selector: 'lcms-user-onboarding-application-sidebar',
    templateUrl: './user-onboarding-application.sidebar.html'
})
export class UserOnboardingApplicationSidebar implements OnInit, AfterViewInit, OnDestroy {
    url: string = '';
    countSubscription: Subscription;
    routeSubscription: Subscription;
    userOnboardingApplicationTaskCount$: Observable<TaskCount>;
    items: MenuItem[] = [
        {
            label: 'MyTask',
            icon: 'pi pi-star',
            badge: '0',
            routerLink: '/identity/user-onboarding-applications/inbox/assigned'
        },
        {
            label: 'Open',
            icon: 'pi pi-bookmark',
            badge: '0',
            routerLink: '/identity/user-onboarding-applications/inbox/pooled'
        },
        {label: 'Archived', icon: 'pi pi-book', routerLink: '/identity/user-onboarding-applications/inbox/archived'},
        {label: 'Reports', icon: 'pi pi-print', routerLink: '/identity/user-onboarding-applications/inbox/report'},
    ];

    constructor(private router: Router,
                private store: Store<any>,
                private cdr: ChangeDetectorRef) {
        this.userOnboardingApplicationTaskCount$ = this.store.pipe(select(selectUserOnboardingApplicationTaskCount));
    }

    ngOnInit() {
        this.countSubscription = interval(60000) // every 60 seconds
            .pipe(startWith(0)) // start immediately upon subscription
            .subscribe(() => {
                this.store.dispatch(countUserOnboardingApplicationTaskAction());
            });
        this.routeSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((params: any) => {
            this.url = params.url;
        });
    }

    ngAfterViewInit() {
        this.userOnboardingApplicationTaskCount$.subscribe(taskCount => {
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
