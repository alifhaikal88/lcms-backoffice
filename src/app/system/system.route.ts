import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ModuleListPage} from "@app/system/modules/pages/module-list.page";
import {ConfigurationListPage} from "@app/system/configurations/pages/configuration-list.page";
import {SequenceGeneratorListPage} from "@app/system/sequence-generators/pages/sequence-generator-list.page";
import {GrantedModuleListPage} from "@app/system/grant-modules/pages/granted-module-list.page";
import {
    EmailNotificationQueueListPage
} from "@app/system/email-notification-queues/pages/email-notification-queue-list.page";
import {
    ApplicationNotificationQueueListPage
} from "@app/system/application-notification-queues/pages/application-notification-queue-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'modules',
            data: {breadcrumb: 'Module List'},
            component: ModuleListPage
        },
        {
            path: 'configurations',
            data: {breadcrumb: 'Configuration List'},
            component: ConfigurationListPage
        },
        {
            path: 'sequence-generators',
            data: {breadcrumb: 'Sequence Generator List'},
            component: SequenceGeneratorListPage
        },
        {
            path: 'granted-modules',
            data: {breadcrumb: 'User Permission'},
            component: GrantedModuleListPage
        },
        {
            path: 'email-notification-queues',
            data: {breadcrumb: 'Email Notification Queues'},
            component: EmailNotificationQueueListPage
        },
        {
            path: 'application-notification-queues',
            data: {breadcrumb: 'Application Notification Queues'},
            component: ApplicationNotificationQueueListPage
        }
    ])],
    exports: [RouterModule]
})
export class SystemRoutingModule {
}
