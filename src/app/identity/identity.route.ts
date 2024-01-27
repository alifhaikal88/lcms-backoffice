import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {StaffDetailPage} from "@app/identity/staffs/pages/staff-detail.page";
import {StaffListPage} from "@app/identity/staffs/pages/staff-list.page";
import {UserDetailPage} from "@app/identity/users/pages/user-detail.page";
import {UserListPage} from "@app/identity/users/pages/user-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {path: 'administration/users', component: UserListPage},
        {path: 'administration/user/:username', component: UserDetailPage},
        {path: 'administration/staffs', component: StaffListPage},
        {path: 'administration/staffs/:username', component: StaffDetailPage},

    ])],
    exports: [RouterModule]
})
export class IdentityRoutingModule {
}
