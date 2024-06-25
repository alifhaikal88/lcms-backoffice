import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/system/system.state';
import {SystemRoutingModule} from "@app/system/system.route";
import {SystemService} from "@app/services/system.service";
import {ModuleListPage} from "@app/system/modules/pages/module-list.page";
import {ModuleEffects} from "@app/system/modules/store/module.effect";
import {ModuleEditorDialog} from "@app/system/modules/components/module-editor.dialog";
import {ConfigurationListPage} from "@app/system/configurations/pages/configuration-list.page";
import {ConfigurationEditorDialog} from "@app/system/configurations/components/configuration-editor.dialog";
import {ConfigurationEffects} from "@app/system/configurations/store/configuration.effect";
import {SequenceGeneratorEffects} from "@app/system/sequence-generators/store/sequence-generator.effect";
import {SequenceGeneratorListPage} from "@app/system/sequence-generators/pages/sequence-generator-list.page";
import {
    SequenceGeneratorEditorDialog
} from "@app/system/sequence-generators/components/sequence-generator-editor.dialog";
import {GrantedModuleEffects} from "@app/system/grant-modules/store/granted-module.effect";
import {GrantedModuleListPage} from "@app/system/grant-modules/pages/granted-module-list.page";
import {IdentityModule} from "@app/identity/identity.module";
import {
    EmailNotificationQueueEffects
} from "@app/system/email-notification-queues/store/email-notification-queue.effect";
import {
    EmailNotificationQueueEditorDialog
} from "@app/system/email-notification-queues/components/email-notification-queue-editor.dialog";
import {
    EmailNotificationQueueListPage
} from "@app/system/email-notification-queues/pages/email-notification-queue-list.page";
import {
    ApplicationNotificationQueueEffects
} from "@app/system/application-notification-queues/store/application-notification-queue.effect";
import {
    ApplicationNotificationQueueEditorDialog
} from "@app/system/application-notification-queues/components/application-notification-queue-editor.dialog";
import {
    ApplicationNotificationQueueListPage
} from "@app/system/application-notification-queues/pages/application-notification-queue-list.page";
import {RegistryModule} from "@app/registry/registry.module";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        IdentityModule,
        SystemRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ModuleEffects,
            ConfigurationEffects,
            SequenceGeneratorEffects,
            GrantedModuleEffects,
            EmailNotificationQueueEffects,
            ApplicationNotificationQueueEffects,
        ]),
        RegistryModule,
    ],
    declarations: [
        ModuleListPage,
        ModuleEditorDialog,
        ConfigurationListPage,
        ConfigurationEditorDialog,
        SequenceGeneratorListPage,
        SequenceGeneratorEditorDialog,
        GrantedModuleListPage,
        EmailNotificationQueueEditorDialog,
        EmailNotificationQueueListPage,
        ApplicationNotificationQueueEditorDialog,
        ApplicationNotificationQueueListPage,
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
