import {AfterViewInit, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {IdentityService} from "@app/services/identity.service";
import {AuthorizedModule} from "@app/shared/models/authorized-module.model";
import {AUTH_MODULES} from "@app/app.constants";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";

@UntilDestroy()
@Component({
    selector: 'lcms-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit, AfterViewInit {

    model: any[] = [];

    constructor(private cdr: ChangeDetectorRef,
                private identityService: IdentityService,) {
    }

    ngOnInit() {
        this.model = [
            {
                label: 'Dashboards',
                icon: 'pi pi-home',
                code: 'DSB',
                routerLink: ['/dashboard']
            },
            {
                label: 'Frontdesk',
                icon: 'pi pi-id-card',
                code: 'FDK',
                items: [
                    {
                        label: 'Contributors',
                        icon: 'pi pi-angle-double-right',
                        code: 'FDK:FDK_CL',
                        routerLink: ['/frontdesk/contributors']
                    },
                    // {
                    //     label: 'Revision Trackers',
                    //     icon: 'pi pi-angle-double-right',
                    //     code: 'FDK:FDK_CL',
                    //     routerLink: ['/frontdesk/contribution-revision-trackers']
                    // },
                    {
                        label: 'Withdrawal Trackers',
                        icon: 'pi pi-angle-double-right',
                        code: 'FDK:FDK_WT',
                        routerLink: ['/frontdesk/withdrawal-trackers']
                    },
                    // {
                    //     label: 'Program Withdrawal',
                    //     icon: 'pi pi-angle-double-right',
                    //     code: 'FDK:FDK_CL',
                    //     routerLink: ['/frontdesk/program-withdrawal-step']
                    // },
                ],
            },
            {separator: true},
            {
                label: 'Registry',
                icon: 'pi pi-fw pi-database',
                items: [
                    {
                        label: 'Contributors',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Contributor Services',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/contributor-services']
                    },
                    {
                        label: 'Contributor Accounts',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/contributor-accounts']
                    },
                    {
                        label: 'Predormant Contributor Accounts',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/predormant-contributor-accounts']
                    },
                    {
                        label: 'Dormant Contributor Accounts',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/dormant-contributor-accounts']
                    },
                    {
                        label: 'Kemaskini Pencarum',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/contributor-revisions/inbox']
                    },
                    {
                        label: 'Kemaskini Caruman',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/contribution-revisions/inbox']
                    },
                ]
            },
            {separator: true},
            {
                label: 'Deposit',
                icon: 'pi pi-fw pi-camera',
                items: [
                    {
                        label: 'Contributions',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/deposit/contributions']
                    },
                    {
                        label: 'Contribution Instructions',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/registry/contribution-instructions']
                    },
                    {
                        label: 'Penerimaan Caruman',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/deposit/contribution-channel-processors/inbox']
                    },
                    {
                        label: 'Pengesahan Caruman',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/deposit/contribution-verifications/inbox']
                    },
                    {
                        label: 'Penolakan Caruman',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/deposit/contribution-rejections/inbox']
                    },
                ]
            },
            {separator: true},
            {
                label: 'Withdrawals',
                icon: 'pi pi-fw pi-shield',
                routerLink: ['/withdrawal/landing'],
                items: [
                    {
                        label: 'Withdrawal Tracker',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/withdrawal-trackers']
                    },
                    {
                        label: 'Perumahan',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/housing-withdrawals/inbox']
                    },
                    {
                        label: 'Pendidikan',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/education-withdrawals/inbox']
                    },
                    {
                        label: 'Haji',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/hajj-withdrawals/inbox']
                    },
                    {
                        label: 'Program',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/program-withdrawals/inbox']
                    },
                    {
                        label: 'Berhenti',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/eos-withdrawals/inbox']
                    },
                    {
                        label: 'Dormant',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/dormant-withdrawals/inbox']
                    },
                    {
                        label: '50 Year',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/fifty-withdrawals/inbox']
                    },
                    {
                        label: 'Sukarela',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/voluntary-withdrawals/inbox']
                    },
                    {
                        label: 'Death',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/death-withdrawals/inbox']
                    },
                    {
                        label: 'Disability',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/disability-withdrawals/inbox']
                    },
                    {
                        label: 'Pelarasan',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/withdrawal-amendments/inbox']
                    },
                    {
                        label: 'Pembatalan',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/withdrawal-cancellations/inbox']
                    },
                    {
                        label: 'University Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/university-codes']
                    },
                ]
            },
            {separator: true},
            {
                label: 'Payment',
                icon: 'pi pi-fw pi-dollar',
                items: [
                    {
                        label: 'Partners',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/payment/partners']
                    },
                    {
                        label: 'Partner Garnishment',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/payment/partner-garnishments/inbox']
                    },
                    {
                        label: 'Partner Payment',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/payment/partner-payments/inbox']
                    },
                    {
                        label: 'Referral Payment',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/payment/referral-payments/inbox']
                    },
                    {
                        label: 'Payment Budget',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/payment/payment-budgets']
                    },
                    {
                        label: 'Voucher',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/payment/vouchers']
                    },
                    {
                        label: 'EFT/Cheque',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/payment/disbursements']
                    },
                    {
                        label: 'Settings',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/payment/disbursements/settings']
                    },
                ]
            },
            {separator: true},
            {
                label: 'Pengiraan Dividen',
                icon: 'pi pi-fw pi-percentage',
                items: [
                    {
                        label: 'Dividends',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/dividend/dividends']
                    },
                    {
                        label: 'Dividend Candidates',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/dividend/contributor-account-candidates']
                    },
                    {
                        label: 'Dividend Calculation',
                        icon: 'pi pi-angle-double-right',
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
                        label: 'Gazette Declaration',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/accounting/gazette-declarations/inbox']
                    },
                    {
                        label: 'Program',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/programs']
                    },
                    {
                        label: 'Withdrawal Configuration',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/withdrawal-configurations']
                    },
                    {
                        label: 'Withdrawal Checklist',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/withdrawal-checklists']
                    },
                    {
                        label: 'Business Year',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/business-years']
                    },
                    {
                        label: 'Business Month',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/business-months']
                    },
                    {
                        label: 'Monthly Closing',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/accounting/monthly-closings/inbox']
                    },
                    {
                        label: 'Yearly Closing',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/accounting/yearly-closings/inbox']
                    },
                    {
                        label: 'Account Adjustment',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/accounting/contributor-account-journals/inbox']
                    },
                    {
                        label: 'Account Rollover',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/accounting/contributor-account-rollovers/inbox']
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
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/maintenance/days']
                    },
                    {
                        label: 'Contribution Channel',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/deposit/contribution-channels']
                    },
                    {
                        label: 'Contribution Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/contribution-codes']
                    },
                    {
                        label: 'Account Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/account-codes']
                    },
                    {
                        label: 'Revision Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/revision-codes']
                    },
                    {
                        label: 'Instruction Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/instruction-codes']
                    },
                    // {
                    //     label: 'Withdrawal Escalation Configurations',
                    //     icon: 'pi pi-angle-double-right',
                    //     routerLink: ['/withdrawal/withdrawal-escalation-configurations']
                    // },
                    {
                        label: 'EOS Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/eos-codes']
                    },
                    // {
                    //     label: 'Escalation Codes',
                    //     icon: 'pi pi-angle-double-right',
                    //     routerLink: ['/withdrawal/escalation-codes']
                    // },
                    {
                        label: 'Eligibility Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/withdrawal/eligibility-codes']
                    },
                    {
                        label: 'Discharge Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/registry/discharge-codes']
                    },
                ]
            },
            {separator: true},
            {
                label: 'Commons',
                icon: 'pi pi-fw pi-wrench',
                items: [
                    // {
                    //     label: 'Events',
                    //     icon: 'pi pi-angle-double-right',
                    //     routerLink: ['/maintenance/events']
                    // },
                    {
                        label: 'Modules',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/system/modules']
                    },
                    {
                        label: 'Configurations',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/system/configurations']
                    },
                    {
                        label: 'Sequence Generators',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/system/sequence-generators']
                    },
                    {
                        label: 'Department',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/departments']
                    },
                    {
                        label: 'Position Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/position-codes']
                    },
                    {
                        label: 'Bank Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/bank-codes']
                    },
                    {
                        label: 'State Codes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/state-codes']
                    },
                    {
                        label: 'Country Codes',
                        icon: 'pi pi-angle-double-right',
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
                        label: 'Storage',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/storage/storage']
                    },
                     {
                        label: 'Journal Transaction Queue',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/integration/journal-transaction-queues']
                    },
                    {
                        label: 'Receipt Transaction Queue',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/integration/receipt-transaction-queues']
                    },
                    {
                        label: 'SMS Queue',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/maintenance/events']
                    },
                    {
                        label: 'Contributor Changes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/country-codes']
                    },
                    {
                        label: 'Contributor Account Changes',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/common/country-codes']
                    },
                    {
                        label: 'Email Notification Queue',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/system/email-notification-queues']
                    },
                    {
                        label: 'Application Notification Queue',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/system/application-notification-queues']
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
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/identity/users']
                    },
                    {
                        label: 'Groups',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/identity/groups']
                    },
                    {
                        label: 'User Onboarding',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/identity/user-onboarding-applications/inbox']
                    },
                    {
                        label: 'User Transfer',
                        icon: 'pi pi-angle-double-right',
                        routerLink: ['/identity/user-transfer-applications/inbox']
                    }
                ]
            },
        ];
    }


    checkPermission(model: any, modules: AuthorizedModule[]) {
        // model.visible = modules.some(x => x.code === model.code);
        // model.items?.forEach(item => this.checkPermission(item, modules));
    }

    ngAfterViewInit(): void {
        this.identityService.authorizedModules().pipe(
            untilDestroyed(this))
            .subscribe(modules => {
                    localStorage.setItem(AUTH_MODULES, JSON.stringify(modules));
                    this.model.forEach(item => this.checkPermission(item, modules));
                    this.cdr.detectChanges();
                }
            );

        // profile
        // Fetch user details and update the model
        this.identityService.authenticatedUser().subscribe(authUser => {
            if (authUser && authUser.profile && authUser.profile.defaultDashboardUri) {
                // Update the routerLink for the Dashboards menu item
                const dashboardMenuItem = this.model.find(item => item.code === 'DSB');
                if (dashboardMenuItem) {
                    dashboardMenuItem.routerLink = [authUser.profile.defaultDashboardUri];
                    this.cdr.detectChanges(); // Ensure the view updates with new data
                }
            }
        });


    }
}

