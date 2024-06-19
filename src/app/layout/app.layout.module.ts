import {NgModule} from '@angular/core';

import {AppLayoutComponent} from './app.layout.component';
import {AppBreadcrumbComponent} from './app.breadcrumb.component';
import {AppSidebarComponent} from './app.sidebar.component';
import {AppTopbarComponent} from './app.topbar.component';
import {AppRightMenuComponent} from './app.rightmenu.component';
import {AppMenuComponent} from './app.menu.component';
import {AppMenuitemComponent} from './app.menuitem.component';
import {AppSearchComponent} from './app.search.component';
import {AppFooterComponent} from './app.footer.component';
import {SharedModule} from "@app/shared/shared.module";
import {AppInfoSlideComponent} from "@app/layout/app.infoslide.component";
import {InfoslideTooltip} from "@app/layout/infoslide.tooltip";

@NgModule({
    declarations: [
        AppLayoutComponent,
        AppBreadcrumbComponent,
        AppSidebarComponent,
        AppTopbarComponent,
        AppRightMenuComponent,
        AppInfoSlideComponent,
        AppMenuComponent,
        AppMenuitemComponent,
        AppSearchComponent,
        AppFooterComponent,
        InfoslideTooltip,
    ],
    exports: [
        AppInfoSlideComponent,
        InfoslideTooltip,
    ],
    imports: [
        SharedModule,
    ]
})
export class AppLayoutModule {
}
