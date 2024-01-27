import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {EffectsModule} from '@ngrx/effects';
import {RecoveryEffect} from '@app/recovery/store/recovery.effect';
import {ResetPasswordPage} from '@app/recovery/pages/reset-password.page';
import {RecoveryService} from '@app/services/recovery.service';
import {MessageService} from 'primeng/api';
import {UnauthorizedPage} from '@app/recovery/pages/unauthorized.page';

@NgModule({
    imports: [
        SharedModule,
        EffectsModule.forFeature([
            RecoveryEffect,
        ])
    ],
    declarations: [
        ResetPasswordPage,
        UnauthorizedPage,
    ],
    exports: [],
    providers: [
        RecoveryService,
        MessageService,
    ]
})

export class RecoveryModule {
    constructor() {
    }
}
