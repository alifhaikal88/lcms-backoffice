import {AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {NavigationEnd, Router} from '@angular/router';
import {filter, interval, Observable, startWith, Subscription} from 'rxjs';
import {select, Store} from "@ngrx/store";
import {selectPartnerGarnishmentTaskCount} from "@app/payment/partner-garnishments/store/partner-garnishment.selector";
import {TaskCount} from "@app/shared/models/task-count.model";
import {countPartnerGarnishmentTaskAction} from "@app/payment/partner-garnishments/store/partner-garnishment.action";

@Component({
    selector: 'lcms-partner-garnishment-sidebar',
    templateUrl: './partner-garnishment.sidebar.html'
})
export class PartnerGarnishmentSidebar implements OnInit, AfterViewInit, OnDestroy {
    url: string = '';
    countSubscription: Subscription;
    routeSubscription: Subscription;
    partnerGarnishmentTaskCount$: Observable<TaskCount>;
    items: MenuItem[] = [
        {
            label: 'MyTask',
            icon: 'pi pi-star',
            badge: '0',
            routerLink: '/payment/partner-garnishments/inbox/assigned'
        },
        {
            label: 'Open',
            icon: 'pi pi-bookmark',
            badge: '0',
            routerLink: '/payment/partner-garnishments/inbox/pooled'
        },
        {label: 'Archived', icon: 'pi pi-book', routerLink: '/payment/partner-garnishments/inbox/archived'},
        {label: 'Reports', icon: 'pi pi-print', routerLink: '/payment/partner-garnishments/inbox/report'},
    ];

    constructor(private router: Router,
                private store: Store<any>,
                private cdr: ChangeDetectorRef) {
        this.partnerGarnishmentTaskCount$ = this.store.pipe(select(selectPartnerGarnishmentTaskCount));
    }

    ngOnInit() {
        this.countSubscription = interval(60000) // every 60 seconds
            .pipe(startWith(0)) // start immediately upon subscription
            .subscribe(() => {
                this.store.dispatch(countPartnerGarnishmentTaskAction());
            });
        this.routeSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((params: any) => {
            this.url = params.url;
        });
        if (this.items.length > 0) {
            this.url = this.items[0].routerLink as string;
            this.router.navigate([this.url]);
        }
    }

    ngAfterViewInit() {
        this.partnerGarnishmentTaskCount$.subscribe(taskCount => {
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
