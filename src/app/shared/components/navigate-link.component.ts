import {Component, Input} from '@angular/core';
import {Router} from '@angular/router';

@Component({
    selector: 'lcms-navigate-link',
    templateUrl: './navigate-link.component.html',
    styleUrls: ['./navigate-link.component.css']
})
export class NavigateLinkComponent {

    @Input() linkUrl: string = '';
    @Input() linkLabel: string = '';

    constructor(private router: Router) {}

    navigate() {
        this.router.navigateByUrl(this.linkUrl);
    }
}
