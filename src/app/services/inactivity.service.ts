import {Injectable, NgZone} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {Router} from "@angular/router";
import {AuthenticationService} from "@app/services/authentication.service";
import {logoutAction} from "@app/core/authentication/store/authentication.action";
import {Store} from "@ngrx/store";
import {ConfirmationService} from "primeng/api";

@Injectable({
    providedIn: 'root'
})
export class InactivityService {
    private logoutTimeout: any;
    private warningTimeout: any;
    private warningDuration = 30 * 1000; // 30 second warning
    private inactivityDuration: number = 0; // 5 minutes in milliseconds
    private isActive: boolean = false

    constructor(private router: Router, private ngZone: NgZone, private store: Store<any>, private confirmationService: ConfirmationService) {
    }


    public setInactivityDuration(timeout: number) {
        this.isActive = true;
        this.initEventListeners();
        this.inactivityDuration = timeout * 60 * 1000; // Default to 15 minutes
        this.resetTimer();
    }
    public stopInactivityCheck() {
        if (this.logoutTimeout) {
            clearTimeout(this.logoutTimeout);
        }
        if (this.warningTimeout) {
            clearTimeout(this.warningTimeout);
        }
        this.isActive = false;
    }
    private initEventListeners() {
        if (this.isActive) {
            return; // Prevent reinitializing event listeners
        }

        this.ngZone.runOutsideAngular(() => {
            window.addEventListener('mousemove', () => this.resetTimer());
            window.addEventListener('keydown', () => this.resetTimer());
            window.addEventListener('click', () => this.resetTimer());
        });
    }
    private resetTimer() {
        if (!this.isActive) {
            return; // Do not reset the timer if the user is not logged in
        }

        if (this.logoutTimeout) {
            clearTimeout(this.logoutTimeout);
        }
        if (this.warningTimeout) {
            clearTimeout(this.warningTimeout);
        }
        this.warningTimeout = setTimeout(() => this.showWarningDialog(), this.inactivityDuration - this.warningDuration);
        this.logoutTimeout = setTimeout(() => this.logout(), this.inactivityDuration);
    }

    private showWarningDialog() {
        if (!this.isActive) {
            return; // Do not show dialog if the user is not logged in
        }

        this.confirmationService.confirm({
                                header: 'Perhatian',
                                message: 'Sesi akan tamat dalam masa 30 saat, teruskan sesi?',
                                key: 'globalConfirmMessage',
                                acceptLabel: 'Ya',
                                rejectLabel: 'Tidak',
                                accept: () => { this.resetTimer() },
                                reject: () => { this.store.dispatch(logoutAction()); },
                            });
    }

    private logout() {
        this.store.dispatch(logoutAction());
    }
}

