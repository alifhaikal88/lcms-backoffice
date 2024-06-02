import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectGazetteDeclarationTask} from '@app/accounting/gazette-declarations/store/gazette-declaration.selector';
import {GazetteDeclarationTaskSummary} from '@app/shared/models/gazette-declaration.model';
import {
    findGazetteDeclarationTaskByTaskIdAction
} from '@app/accounting/gazette-declarations/store/gazette-declaration.action';

@Component({
    selector: 'lcms-gazette-declaration-task-detail-page',
    template: `
        <lcms-gazette-declaration-task-page
            [gazetteDeclarationTask]="gazetteDeclarationTask$ | async">
        </lcms-gazette-declaration-task-page>
    `
})

export class GazetteDeclarationTaskDetailPage implements OnInit {
    gazetteDeclarationTask$: Observable<GazetteDeclarationTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.gazetteDeclarationTask$ = this.store.pipe(select(selectGazetteDeclarationTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findGazetteDeclarationTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
