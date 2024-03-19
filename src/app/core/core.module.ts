import {NgModule, Optional, SkipSelf} from '@angular/core';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {StoreDevtoolsModule} from '@ngrx/store-devtools';
import {FEATURE_NAME, reducers} from './core.state';
import {AuthGuard} from '@app/shared/guards/auth.guard';
import {TOKEN_NAME} from '@app/app.constants';
import {JwtModule} from '@auth0/angular-jwt';
import {AuthenticationService} from '@app/services/authentication.service';
import {AuthenticationEffects} from '@app/core/authentication/store/authentication.effect';
import {IdentityService} from '@app/services/identity.service';
import {HttpClientModule} from '@angular/common/http';

export function tokenGetter() {
    return localStorage.getItem(TOKEN_NAME);
}

@NgModule({
    imports: [
        HttpClientModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        StoreModule.forRoot(reducers),
        EffectsModule.forRoot([AuthenticationEffects]),
        StoreDevtoolsModule.instrument({maxAge: 10}),

        // jwt
        JwtModule.forRoot({
            config: {
                tokenGetter,
                allowedDomains: ['127.0.0.1:8083', 'localhost:8083', '128.199.255.197:8083', '128.199.255.197:8083', '159.223.47.172:8080'],
                disallowedRoutes: ['127.0.0.1:8083/oauth/token', '128.199.255.197:8083/lcms-platform/oauth/token', '159.223.47.172:8080/lcms-platform/oauth/token'],
                throwNoTokenError: true
            }
        }),
    ],
    declarations: [],
    providers: [
        AuthGuard,
        AuthenticationService,
        IdentityService,
    ],
    exports: []
})
export class CoreModule {
    constructor(@Optional()
                @SkipSelf()
                    parentModule: CoreModule) {
        if (parentModule) {
            throw new Error('CoreModule is already loaded. Import only in AppModule');
        }
    }
}
