import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class InactivityService {
    private inactivityTimeout: any;
    private readonly inactivityPeriod = 300000; // 5 minutes in milliseconds
    private inactivityState = new BehaviorSubject<boolean>(false); // true if inactive

    constructor(private ngZone: NgZone) {
        this.startTracking();
    }

    private resetTimeout(): void {
        if (this.inactivityTimeout) {
            clearTimeout(this.inactivityTimeout);
        }

        this.inactivityTimeout = setTimeout(() => {
            this.ngZone.run(() => this.inactivityState.next(true));
        }, this.inactivityPeriod);

        this.ngZone.run(() => this.inactivityState.next(false));
    }

    private startTracking(): void {
        window.addEventListener('mousemove', this.resetTimeout.bind(this));
        window.addEventListener('keydown', this.resetTimeout.bind(this));
        window.addEventListener('scroll', this.resetTimeout.bind(this));
        window.addEventListener('click', this.resetTimeout.bind(this));

        // Initialize the timer
        this.resetTimeout();
    }

    public getInactivityState(): Observable<boolean> {
        return this.inactivityState.asObservable();
    }
}
