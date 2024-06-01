import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-landing-page',
    templateUrl: './withdrawal-landing.page.html'
})
export class WithdrawalLandingPage implements OnInit {

    constructor(
        private store: Store<any>,
        private router: Router) {
    }

    ngOnInit(): void {
    }

}
