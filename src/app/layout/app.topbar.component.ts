import {AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {LayoutService} from 'src/app/layout/service/app.layout.service';
import {AppSidebarComponent} from './app.sidebar.component';
import {interval, Observable, Subject, Subscription, takeUntil} from "rxjs";
import {LoaderService} from "@app/services/loader.service";
import {select, Store} from "@ngrx/store";
import {logoutAction} from "@app/core/authentication/store/authentication.action";
import {ApplicationNotification} from "@app/shared/models/application-notification.model";
import {
    selectLatestApplicationNotifications
} from "@app/dashboard/application-notifications/store/application-notification.selector";
import {
    dismissLatestApplicationNotificationsAction,
    findLatestApplicationNotificationsAction
} from "@app/dashboard/application-notifications/store/application-notification.action";
import {Router} from "@angular/router";
import {REFRESH_RATE} from "@app/app.constants";
import {TranslateService} from "@ngx-translate/core";


@Component({
    selector: 'lcms-topbar',
    templateUrl: './app.topbar.component.html',
    styleUrls: ['app.topbar.component.css']
})
export class AppTopbarComponent implements OnInit, AfterViewInit, OnDestroy {
    loading: boolean = false;
    notificationSubscription$ = new Subject<void>();
    subscription: Subscription;
    latestApplicationNotifications$: Observable<ApplicationNotification[]>
    currentLang: string;

    @ViewChild("menubutton") menuButton!: ElementRef;
    @ViewChild(AppSidebarComponent) appSidebar!: AppSidebarComponent;

    constructor(public layoutService: LayoutService,
                private loaderService: LoaderService,
                private translateService: TranslateService,
                private cdr: ChangeDetectorRef,
                private router: Router,
                private store: Store<any>,
                private el: ElementRef) {
        this.latestApplicationNotifications$ = this.store.pipe(select(selectLatestApplicationNotifications));
        this.currentLang = this.translateService.currentLang || 'en'; // Set default language

    }

    ngOnInit() {
        // Set up the interval to dispatch
        // the action every 1 minute
        interval(REFRESH_RATE).pipe(
            takeUntil(this.notificationSubscription$)
        ).subscribe(() => {
            this.store.dispatch(findLatestApplicationNotificationsAction());
        });
    }

    ngAfterViewInit() {
        this.subscription = this.loaderService.isLoading.subscribe((value) => {
            this.loading = value;
            // Manually trigger change detection
            this.cdr.detectChanges();
        });
    }

    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }

    // onProfileButtonClick() {
    //     this.layoutService.showRightMenu();
    // }
    //
    // onSearchClick() {
    //     this.layoutService.toggleSearchBar();
    // }

    onRightMenuClick() {
        this.layoutService.showRightMenu();
    }

    onConfigButtonClick() {
        this.layoutService.showConfigSidebar();
    }

    get logo() {
        const logo =
            this.layoutService.config().menuTheme === 'white' ||
            this.layoutService.config().menuTheme === 'orange'
                ? 'dark'
                : 'white';
        return logo;
    }

    seeNotifications() {
        this.router.navigate(['/dashboard/application-notifications']);
    }

    dismissNotifications() {
        this.store.dispatch(dismissLatestApplicationNotificationsAction());
        this.store.dispatch(findLatestApplicationNotificationsAction());
    }

    profile() {
        this.router.navigate(['dashboard/my-user-profile']);
    }

    logout() {
        this.store.dispatch(logoutAction());
    }

    switchLanguage(lang: string) {
        if (this.currentLang !== lang) {
            this.translateService.use(lang);
            this.currentLang = lang;
        }
    }
    ngOnDestroy() {
        this.subscription.unsubscribe();
        this.notificationSubscription$.next();
        this.notificationSubscription$.complete();
    }
}
