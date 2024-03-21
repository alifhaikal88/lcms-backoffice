import {Component, OnInit} from '@angular/core';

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
            {
                label: 'Frontdesk',
                icon: 'pi pi-id-card',
                items: [
                    {
                        label: 'Contributors',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/frontdesk/contributors']
                    },
                    {
                        label: 'Program Withdrawal',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/frontdesk/program-withdrawal-step']
                    },
                ],
            },
            {separator: true},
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
            {separator: true},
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
                        routerLink: ['/deposit/contribution-channel-processors/inbox']
                    },
                    {
                        label: 'Pengesahan Caruman',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/deposit/contribution-verifications/inbox']
                    },
                    {
                        label: 'Penolakan Caruman',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/deposit/contribution-rejections/inbox']
                    },
                ]
            },
            {separator: true},
            {
                label: 'Withdrawals',
                icon: 'pi pi-fw pi-file',
                items: [
                    {
                        label: 'Pelarasan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/withdrawal-amendments/inbox']
                    },
                    {
                        label: 'Perumahan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/housing-withdrawals/inbox']
                    },
                    {
                        label: 'Pendidikan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/education-withdrawals/inbox']
                    },
                    {
                        label: 'Haji',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/hajj-withdrawals/inbox']
                    },
                    {
                        label: 'Program',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/program-withdrawals/inbox']
                    },
                    {
                        label: 'Berhenti',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Tamat Perkhidmatan(Pencarum)',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/withdrawal/contributors']
                    },
                    {
                        label: 'Tamat Perkhidmatan(Waris)',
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
            {separator: true},
            {
                label: 'Payment',
                icon: 'pi pi-fw pi-check-square',
                items: [
                    {
                        label: 'Partners',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/payment/partners']
                    },
                    {
                        label: 'Partner Payment',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/payment/partner-payments/inbox']
                    },
                    {
                        label: 'Referral Payment',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/payment/referral-payments/inbox']
                    },
                    {
                        label: 'Voucher',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/payment/vouchers']
                    },
                    {
                        label: 'EFT/Cheque',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/payment/disbursements']
                    },
                ]
            },
            {separator: true},
            {
                label: 'Pengiraan Dividen',
                icon: 'pi pi-fw pi-dollar',
                items: [
                    {
                        label: 'Dividend Calculation',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/dividend/dividend-calculations/inbox']
                    },
                ]
            },
            {separator: true},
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
                        label: 'Withdrawal Configuration',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/withdrawal/withdrawal-configurations']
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
                        routerLink: ['/accounting/monthly-closings/inbox']
                    },
                    {
                        label: 'Yearly Closing',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/accounting/yearly-closings/inbox']
                    },
                    {
                        label: 'Pelarasan Caruman',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/accounting/contributor-journals/inbox']
                    },
                ]
            },
            {separator: true},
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
                        label: 'Withdrawal Configurations',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/withdrawal/withdrawal-configurations']
                    },
                    {
                        label: 'Withdrawal Checklist',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/withdrawal/withdrawal-checklists']
                    },
                    {
                        label: 'Program',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/withdrawal/programs']
                    },
                    {
                        label: 'Eligibility Codes',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/withdrawal/eligibility-codes']
                    },
                ]
            },
            {separator: true},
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
            {separator: true},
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
            {separator: true},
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
                        label: 'User Onboarding',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['identity/user-onboardings/inbox']
                    },
                    {
                        label: 'User Transfer',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['identity/user-transfers/inbox']
                    }
                ]
            },
        ];
    }
}
