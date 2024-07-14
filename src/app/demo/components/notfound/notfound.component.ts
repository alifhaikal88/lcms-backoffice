import {Component} from '@angular/core';
import { Router } from '@angular/router';

@Component({
	templateUrl: './notfound.component.html'
})

export class NotfoundComponent {
    constructor(protected router: Router) {}
}
