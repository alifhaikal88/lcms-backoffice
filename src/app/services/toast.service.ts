import {Injectable} from '@angular/core';
import {MessageService} from 'primeng/api';

@Injectable({
    providedIn: 'root'
})
export class ToastService {
    constructor(private messageService: MessageService) {
    }

    showSuccess(summary: string, detail: string) {
        this.messageService.add({
            key: 'globalToast',
            severity: 'success',
            summary: summary,
            detail: detail,
            life: 3000
        });
    }

    showError(summary: string, detail: string) {
        this.messageService.add({
            key: 'globalToast',
            severity: 'error',
            summary: summary,
            detail: detail,
            life: 5000
        });
    }
}
