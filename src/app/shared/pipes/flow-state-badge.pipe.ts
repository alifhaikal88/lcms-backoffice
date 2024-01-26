import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';


@Pipe({
    name: 'flowStateBadge'
})
export class FlowStateBadgePipe implements PipeTransform {
    constructor(private sanitizer: DomSanitizer) {}

    transform(flowState: string): SafeHtml  {
        let styleClass = '';
        let severity = '';

        switch (flowState) {
            case 'DRAFTED':
                styleClass = 'bg-yellow-100 text-yellow-700';
                severity = 'success';
                break;
            case 'OPENED':
                styleClass = 'bg-green-100 text-green-700';
                severity = 'success';
                break;
            case 'EXECUTED':
                styleClass = 'bg-purple-100 text-purple-700';
                severity = 'success';
                break;
            case 'CLOSED':
                styleClass = 'bg-red-100 text-red-700';
                severity = 'success';
                break;
            case 'COMPLETED':
                styleClass = 'bg-red-100 text-red-700';
                severity = 'success';
                break;
            default:
                // Handle other cases if needed
                break;
        }

        let  badgeHtml = `<p-badge severity="${severity}" styleClass="${styleClass}" [value]="${flowState}"></p-badge>`;
        return this.sanitizer.bypassSecurityTrustHtml(badgeHtml);;
    }
}
