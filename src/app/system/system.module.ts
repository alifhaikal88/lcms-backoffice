import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/system/system.state';
import {SystemRoutingModule} from "@app/system/system.route";
import {SystemService} from "@app/services/system.service";
import {ModuleListPage} from "@app/system/modules/pages/module-list.page";
import {ModuleEffects} from "@app/system/modules/state/module.effect";
import {ModuleEditorDialog} from "@app/system/modules/components/module-editor.dialog";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        SystemRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ModuleEffects,
        ]),
    ],
    declarations: [
        ModuleListPage,
        ModuleEditorDialog,
    ],
    exports: [],
    providers: [
        SystemService
    ]
})
export class SystemModule {
    constructor() {
    }
}
