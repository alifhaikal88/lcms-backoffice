import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/receivable/receivable.state';
import {ReceivableService} from "@app/services/receivable.service";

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
        ReceivableService
    ]
})
export class ReceivableModule {
    constructor() {
    }
}
