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
import {ConfigurationListPage} from "@app/system/configurations/pages/configuration-list.page";
import {ConfigurationEditorDialog} from "@app/system/configurations/components/configuration-editor.dialog";
import {ConfigurationEffects} from "@app/system/configurations/state/configuration.effect";
import {SequenceGeneratorEffects} from "@app/system/sequence-generators/state/sequence-generator.effect";
import {SequenceGeneratorListPage} from "@app/system/sequence-generators/pages/sequence-generator-list.page";
import {SequenceGeneratorEditorDialog} from "@app/system/sequence-generators/components/sequence-generator-editor.dialog";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        SystemRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ModuleEffects,
            ConfigurationEffects,
            SequenceGeneratorEffects,
        ]),
    ],
    declarations: [
        ModuleListPage,
        ModuleEditorDialog,
        ConfigurationListPage,
        ConfigurationEditorDialog,
        SequenceGeneratorListPage,
        SequenceGeneratorEditorDialog,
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
