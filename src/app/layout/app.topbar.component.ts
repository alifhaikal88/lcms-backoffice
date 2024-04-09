import {Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {LayoutService} from 'src/app/layout/service/app.layout.service';
import {AppSidebarComponent} from './app.sidebar.component';
import {Subscription} from "rxjs";
import {LoaderService} from "@app/services/loader.service";
import {AuthenticationService} from "@app/services/authentication.service";
import {Store} from "@ngrx/store";
import {logoutAction} from "@app/core/authentication/store/authentication.action";

@Component({
    selector: 'lcms-topbar',
    templateUrl: './app.topbar.component.html',
})
export class AppTopbarComponent implements OnInit, OnDestroy {
    loading: boolean = false;
    private subscription: Subscription;
    @ViewChild("menubutton") menuButton!: ElementRef;

    @ViewChild(AppSidebarComponent) appSidebar!: AppSidebarComponent;

    constructor(public layoutService: LayoutService, public loaderService: LoaderService,
                public store: Store<any>,
                public el: ElementRef) {
    }

    ngOnInit() {
        this.subscription = this.loaderService.isLoading.subscribe((value) => {
            this.loading = value;
        });
    }

    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }

    onProfileButtonClick() {
        this.layoutService.showRightMenu();
    }

    onSearchClick() {
        this.layoutService.toggleSearchBar();
    }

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

    logout() {
        this.store.dispatch(logoutAction());
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}
