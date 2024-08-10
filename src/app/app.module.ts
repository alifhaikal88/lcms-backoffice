import {NgModule} from '@angular/core';
import {HashLocationStrategy, LocationStrategy} from '@angular/common';
import {AppComponent} from './app.component';
import {AppLayoutModule} from './layout/app.layout.module';
import {HTTP_INTERCEPTORS, HttpClient, HttpClientModule} from "@angular/common/http";
import {LoaderInterceptor} from "src/app/shared/interceptors/loader.interceptor";
import {JwtHttpInterceptor} from "src/app/shared/interceptors/jwt-http.interceptor";
import {SharedModule} from "@app/shared/shared.module";
import {CoreModule} from "@app/core/core.module";
import {AppRoutes} from "@app/app.routes";
import {LoginPage} from "@app/auth/login.page";
import {CommonModule} from "@app/common/common.module";
import {BrowserModule} from "@angular/platform-browser";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {RouterModule} from "@angular/router";
import {RegistryModule} from "@app/registry/registry.module";
import {WithdrawalModule} from "@app/withdrawal/withdrawal.module";
import {DepositModule} from "@app/deposit/deposit.module";
import {IdentityModule} from "@app/identity/identity.module";
import {SystemModule} from "@app/system/system.module";
import {AccountingModule} from "@app/accounting/accounting.module";
import {FrontdeskModule} from "@app/frontdesk/frontdesk.module";
import {LoaderService} from "@app/services/loader.service";
import {DashboardModule} from "@app/dashboard/dashboard.module";
import {TranslateHttpLoader} from "@ngx-translate/http-loader";
import {TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {StorageModule} from "@app/storage/storage.module";
import {ReportModule} from "@app/report/report.module";
import {InactivityService} from "@app/services/inactivity.service";
import {IntegrationModule} from "@app/integration/integration.module";

// AoT requires an exported function for factories
export function HttpLoaderFactory(http: HttpClient) {
    return new TranslateHttpLoader(http);
}

@NgModule({
    declarations: [
        AppComponent,
        LoginPage,
    ],
    imports: [
        // angular modules
        BrowserModule,
        BrowserAnimationsModule,
        RouterModule,
        HttpClientModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient]
            }
        }),
        // app modules
        AppRoutes,
        AppLayoutModule,
        CoreModule,
        SharedModule,
        CommonModule,
        IdentityModule,
        SystemModule,
        AccountingModule,
        RegistryModule,
        WithdrawalModule,
        DepositModule,
        FrontdeskModule,
        DashboardModule,
        TranslateModule,
        IntegrationModule,
        StorageModule,
        ReportModule
    ],
    providers: [
        LoaderService,
        InactivityService,
        {provide: LocationStrategy, useClass: HashLocationStrategy},
        {provide: HTTP_INTERCEPTORS, useClass: JwtHttpInterceptor, multi: true},
        {provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true},
    ],
    bootstrap: [AppComponent]
})
export class AppModule {
}
