import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ModuleListPage} from "@app/system/modules/pages/module-list.page";
import {ConfigurationListPage} from "@app/system/configurations/pages/configuration-list.page";
import {SequenceGeneratorListPage} from "@app/system/sequence-generators/pages/sequence-generator-list.page";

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

    ])],
    exports: [RouterModule]
})
export class SystemRoutingModule {
}
