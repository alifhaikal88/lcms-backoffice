import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from "@app/services/withdrawal.service";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
        ]),
    ],
    declarations: [
    ],
    exports: [],
    providers: [
        WithdrawalService
    ]
})
export class WithdrawalModule {
    constructor() {
    }
}
