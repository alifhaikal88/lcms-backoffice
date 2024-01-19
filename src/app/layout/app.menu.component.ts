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
                routerLink: ['/']
            },
            { separator: true },
            {
                label: 'Registry',
                icon: 'pi pi-fw pi-database',
                items: [
                    {
                        label: 'Contributors',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Penerimaan Caruman (UGAT)',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Penerimaan Caruman (External)',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Penerimaan Caruman (Voluntary)',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Penerimaan Caruman (TCA)',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Reconciliation & Adjustment',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Kemaskini Caruman',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Pengeluaran',
                icon: 'pi pi-fw pi-file',
                items: [
                    {
                        label: 'Berhenti',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Perumahan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Semasa Perkhidmatan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Pendidikan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Haji',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'One-Off',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Tamat Perkhidmatan - Contributor',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Tamat Perkhidmatan - Waris',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'SAVe',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Baki SAVe',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Flexi',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Baki Flexi',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'DND',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: '50 Tahun',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Sukarela',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Pembatalan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Withdrawal Refund',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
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
                label: 'Penutupan',
                icon: 'pi pi-fw pi-file-export',
                items: [
                    {
                        label: 'Bulanan',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Tahun (A)',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Tahun (B)',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Pengiraan Dividen',
                icon: 'pi pi-fw pi-calculator',
                items: [
                    {
                        label: 'Pencarum Layak Dividen',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Anggaran',
                        icon: 'pi pi-fw pi-folder',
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
                label: 'Penyelenggaraan',
                icon: 'pi pi-fw pi-cog',
                items: [
                    {
                        label: 'Calendar',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                    {
                        label: 'Dormant',
                        icon: 'pi pi-fw pi-folder',
                        routerLink: ['/registry/contributors']
                    },
                ]
            },
            { separator: true },
            {
                label: 'Commons',
                icon: 'pi pi-fw pi-wrench',
                items: [
                    {
                        label: 'State Codes',
                        icon: 'pi pi-fw pi-eye',
                        routerLink: ['/common/state-codes']
                    },
                    {
                        label: 'Country Codes',
                        icon: 'pi pi-fw pi-eye',
                        routerLink: ['/common/country-codes']
                    },
                ]
            },
            { separator: true },
            {
                label: 'User Management',
                icon: 'pi pi-fw pi-user',
                items: [
                    {
                        label: 'List',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['profile/list']
                    },
                    {
                        label: 'Create',
                        icon: 'pi pi-fw pi-plus',
                        routerLink: ['profile/create']
                    }
                ]
            },
        ];
    }
}
