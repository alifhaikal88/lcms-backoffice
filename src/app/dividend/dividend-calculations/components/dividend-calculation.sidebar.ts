import {AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {filter, interval, Observable, startWith, Subscription} from 'rxjs';
import {select, Store} from "@ngrx/store";
import {
    selectDividendCalculationTaskCount
} from "@app/dividend/dividend-calculations/store/dividend-calculation.selector";
import {TaskCount} from "@app/shared/models/task-count.model";
import {
    countDividendCalculationTaskAction
} from "@app/dividend/dividend-calculations/store/dividend-calculation.action";

@Component({
    selector: 'lcms-dividend-calculation-sidebar',
    templateUrl: './dividend-calculation.sidebar.html'
})
export class DividendCalculationSidebar implements OnInit, AfterViewInit, OnDestroy {
    url: string = '';
    countSubscription: Subscription;
    routeSubscription: Subscription;
    dividendCalculationTaskCount$: Observable<TaskCount>;
    items: MenuItem[] = [
        {
            label: 'MyTask',
            icon: 'pi pi-star',
            badge: '0',
            routerLink: '/dividend/dividend-calculations/inbox/assigned'
        },
        {
            label: 'Open',
            icon: 'pi pi-bookmark',
            badge: '0',
            routerLink: '/dividend/dividend-calculations/inbox/pooled'
        },
        {label: 'Archived', icon: 'pi pi-book', routerLink: '/dividend/dividend-calculations/inbox/archived'},
        {label: 'Reports', icon: 'pi pi-print', routerLink: '/dividend/dividend-calculations/inbox/report'},
    ];

    constructor(private router: Router,
                private store: Store<any>,
                private cdr: ChangeDetectorRef) {
        this.dividendCalculationTaskCount$ = this.store.pipe(select(selectDividendCalculationTaskCount));
    }

    ngOnInit() {
        this.countSubscription = interval(60000) // every 60 seconds
            .pipe(startWith(0)) // start immediately upon subscription
            .subscribe(() => {
                this.store.dispatch(countDividendCalculationTaskAction());
            });
        this.routeSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((params: any) => {
            this.url = params.url;
        });
    }

    ngAfterViewInit() {
        this.dividendCalculationTaskCount$.subscribe(taskCount => {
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
