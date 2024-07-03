import {AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {filter, interval, Observable, startWith, Subscription} from 'rxjs';
import {select, Store} from "@ngrx/store";
import {selectHajjWithdrawalTaskCount} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector";
import {TaskCount} from "@app/shared/models/task-count.model";
import {countHajjWithdrawalTaskAction} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";

@Component({
    selector: 'lcms-hajj-withdrawal-sidebar',
    templateUrl: './hajj-withdrawal.sidebar.html'
})
export class HajjWithdrawalSidebar implements OnInit, AfterViewInit, OnDestroy {
    url: string = '';
    countSubscription: Subscription;
    routeSubscription: Subscription;
    hajjWithdrawalTaskCount$: Observable<TaskCount>;
    items: MenuItem[] = [
        {
            label: 'MyTask',
            icon: 'pi pi-star',
            badge: '0',
            routerLink: '/withdrawal/hajj-withdrawals/inbox/assigned'
        },
        {
            label: 'Open',
            icon: 'pi pi-bookmark',
            badge: '0',
            routerLink: '/withdrawal/hajj-withdrawals/inbox/pooled'
        },
        {label: 'Archived', icon: 'pi pi-book', routerLink: '/withdrawal/hajj-withdrawals/inbox/archived'},
        {label: 'Reports', icon: 'pi pi-print', routerLink: '/withdrawal/hajj-withdrawals/inbox/report'},
    ];

    constructor(private router: Router,
                private store: Store<any>,
                private cdr: ChangeDetectorRef) {
        this.hajjWithdrawalTaskCount$ = this.store.pipe(select(selectHajjWithdrawalTaskCount));
    }

    ngOnInit() {
        this.countSubscription = interval(60000) // every 60 seconds
            .pipe(startWith(0)) // start immediately upon subscription
            .subscribe(() => {
                this.store.dispatch(countHajjWithdrawalTaskAction());
            });
        this.routeSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((params: any) => {
            this.url = params.url;
        });
        if (this.items.length > 0) {
            this.url = this.items[1].routerLink as string; // Change index to 1 for "Open"
            this.router.navigate([this.url]); // Navigate to "Open" tab initially
        }
    }

    ngAfterViewInit() {
        this.hajjWithdrawalTaskCount$.subscribe(taskCount => {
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
