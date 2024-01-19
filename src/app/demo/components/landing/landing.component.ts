import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'lcms-landing',
    templateUrl: './landing.component.html',
    styleUrls: ['./landing.component.scss']
})
export class LandingComponent {

    constructor(public router: Router) { }
}
