import { OnInit } from '@angular/core';
import { Component } from '@angular/core';

@Component({
    selector: 'lcms-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'Dashboards',
                icon: 'pi pi-home',
                routerLink: ['/dashboard']
            },
            { separator: true },
            {
                label: 'Registry',
                icon: 'pi pi-fw pi-database',
                items: [
                    {
                        label: 'Contributors',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Contributor Accounts',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contributor-accounts']
                    },
                    {
                        label: 'Kemaskini Pencarum',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contributor-revisions/inbox']
                    },
                    {
                        label: 'Kemaskini Caruman',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contribution-revisions/inbox']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Deposit',
                icon: 'pi pi-fw pi-percentage',
                items: [
                    {
                        label: 'Contributions',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/deposit/contributions']
                    },
                    {
                        label: 'Penerimaan Caruman',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/deposit/contribution-channel-processors']
                    },
                    {
                        label: 'Pengesahan Caruman',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/deposit/contribution-verifications/inbox/assigned']
                    },
                    {
                        label: 'Penolakan Caruman',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/deposit/contribution-rejections/inbox/assigned']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Withdrawals',
                icon: 'pi pi-fw pi-file',
                items: [
                    {
                        label: 'Berhenti',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Perumahan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/housing-withdrawals']
                    },
                    {
                        label: 'Pendidikan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/education-withdrawals']
                    },
                    {
                        label: 'Haji',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/hajj-withdrawals']
                    },
                    {
                        label: 'Program',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/program-withdrawals/inbox/assigned']
                    },
                    {
                        label: 'Tamat Perkhidmatan - Contributor',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Tamat Perkhidmatan - Waris',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'SAVe',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Baki SAVe',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Flexi',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Baki Flexi',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'DND',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: '50 Tahun',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Sukarela',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Pembatalan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Withdrawal Refund',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Pembayaran',
                icon: 'pi pi-fw pi-check-square',
                items: [
                    {
                        label: 'Dividen',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Pengeluaran',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Dormant',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Pembatalan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Penolakan Caruman',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Pengiraan Dividen',
                icon: 'pi pi-fw pi-dollar',
                items: [
                    {
                        label: 'Pencarum Layak Dividen',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Anggaran',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Kemaskini',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Accounting',
                icon: 'pi pi-fw pi-calculator',
                items: [
                    {
                        label: 'Withdrawal Budget',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/withdrawal/withdrawal-budgets']
                    },
                    {
                        label: 'Business Year',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/business-years']
                    },
                    {
                        label: 'Business Month',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/business-months']
                    },
                    {
                        label: 'Monthly Closing',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/accounting/monthly-closings/inbox/assigned']
                    },
                    {
                        label: 'Yearly Closing',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/accounting/yearly-closings/inbox/assigned']
                    },
                    {
                        label: 'Pelarasan Caruman',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/accounting/contributor-journals/inbox/assigned']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Penyelenggaraan',
                icon: 'pi pi-fw pi-cog',
                items: [
                    {
                        label: 'Calendar',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/maintenance/days']
                    },
                    {
                        label: 'Dormant Accounts',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Contribution Channel',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/deposit/contribution-channels']
                    },
                    {
                        label: 'Contribution Codes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contribution-codes']
                    },
                    {
                        label: 'Account Codes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/account-codes']
                    },
                    {
                        label: 'Program',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/withdrawal/programs']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Commons',
                icon: 'pi pi-fw pi-wrench',
                items: [
                    {
                        label: 'Events',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/maintenance/events']
                    },
                    {
                        label: 'Modules',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/system/modules']
                    },
                    {
                        label: 'Configurations',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/system/configurations']
                    },
                    {
                        label: 'Sequence Generators',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/system/sequence-generators']
                    },
                    {
                        label: 'Department',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/departments']
                    },
                    {
                        label: 'University Codes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/university-codes']
                    },
                    {
                        label: 'Bank Codes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/bank-codes']
                    },
                    {
                        label: 'State Codes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/state-codes']
                    },
                    {
                        label: 'Country Codes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/country-codes']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Monitor',
                icon: 'pi pi-fw pi-camera',
                items: [
                    {
                        label: 'SMS Queue',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/maintenance/events']
                    },
                    {
                        label: 'Contributor Changes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/country-codes']
                    },
                    {
                        label: 'Contributor Account Changes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/common/country-codes']
                    },
                ]
            },
            { separator: true },
            {
                label: 'User & Groups Management',
                icon: 'pi pi-fw pi-user',
                items: [
                    {
                        label: 'Users',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['identity/users']
                    },
                    {
                        label: 'Groups',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['identity/groups']
                    },
                    {
                        label: 'Staffs',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['identity/staffs']
                    },
                    {
                        label: 'Permission',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['system/granted-modules']
                    },
                    {
                        label: 'User Applications',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['identity/user-applications/inbox/assigned']
                    }
                ]
            },
        ];
    }
}
