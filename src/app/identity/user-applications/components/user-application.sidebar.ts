import {AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {filter, interval, Observable, startWith, Subscription} from 'rxjs';
import {select, Store} from "@ngrx/store";
import {selectUserApplicationTaskCount} from "@app/identity/user-applications/store/user-application.selector";
import {TaskCount} from "@app/shared/models/task-count.model";
import {countUserApplicationTaskAction} from "@app/identity/user-applications/store/user-application.action";

@Component({
    selector: 'lcms-user-application-sidebar',
    templateUrl: './user-application.sidebar.html'
})
export class UserApplicationSidebar implements OnInit, AfterViewInit, OnDestroy {
    url: string = '';
    countSubscription: Subscription;
    routeSubscription: Subscription;
    userApplicationTaskCount$: Observable<TaskCount>;
    items: MenuItem[] = [
        {
            label: 'MyTask',
            icon: 'pi pi-star',
            badge: '0',
            routerLink: '/identity/user-applications/inbox/assigned'
        },
        {
            label: 'Open',
            icon: 'pi pi-bookmark',
            badge: '0',
            routerLink: '/identity/user-applications/inbox/pooled'
        },
        {label: 'Archived', icon: 'pi pi-book', routerLink: '/identity/user-applications/inbox/archived'},
        {label: 'Reports', icon: 'pi pi-print', routerLink: '/identity/user-applications/inbox/report'},
    ];

    constructor(private router: Router,
                private store: Store<any>,
                private cdr: ChangeDetectorRef) {
        this.userApplicationTaskCount$ = this.store.pipe(select(selectUserApplicationTaskCount));
    }

    ngOnInit() {
        this.countSubscription = interval(60000) // every 60 seconds
            .pipe(startWith(0)) // start immediately upon subscription
            .subscribe(() => {
                this.store.dispatch(countUserApplicationTaskAction());
            });
        this.routeSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((params: any) => {
            this.url = params.url;
        });
    }

    ngAfterViewInit() {
        this.userApplicationTaskCount$.subscribe(taskCount => {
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
