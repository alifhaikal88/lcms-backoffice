import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ModuleListPage} from "@app/system/modules/pages/module-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'modules',
            data: {breadcrumb: 'Module List'},
            component: ModuleListPage
        },

    ])],
    exports: [RouterModule]
})
export class SystemRoutingModule {
}
