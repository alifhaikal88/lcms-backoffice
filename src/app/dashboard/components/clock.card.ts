import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import {UntilDestroy} from "@ngneat/until-destroy";

@UntilDestroy()
@Component({
    selector: 'lcms-clock-card',
    templateUrl: './clock.card.html',
})
export class ClockCard implements OnInit, OnDestroy {
    currentTime: Date;
    private timeSubscription!: Subscription;

    constructor() {}

    ngOnInit(): void {
        this.currentTime = new Date(); // Set initial time
        this.timeSubscription = interval(1000) // Create an interval that emits every second
            .subscribe(() => {
                this.currentTime = new Date(); // Update time every second
            });
    }

    ngOnDestroy(): void {
        if (this.timeSubscription) {
            this.timeSubscription.unsubscribe(); // Clean up the subscription
        }
    }
}
