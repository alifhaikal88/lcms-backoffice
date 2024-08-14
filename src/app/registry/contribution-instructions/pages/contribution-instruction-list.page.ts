import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {
    ContributionInstruction,
    ContributionInstructionResult
} from "@app/shared/models/contribution-instruction.model";
import {
    selectContributionInstructionResult
} from "@app/registry/contribution-instructions/store/contribution-instruction.selector";
import {
    findPagedContributionInstructionsAction
} from "@app/registry/contribution-instructions/store/contribution-instruction.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-instruction-list-page',
    templateUrl: './contribution-instruction-list.page.html',
})
export class ContributionInstructionListPage implements OnInit {
    contributionInstructions$: Observable<ContributionInstructionResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributionInstructions$ = this.store.pipe(select(selectContributionInstructionResult));

        this.searchForm = this.fb.group({
            filter: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.menuItems = [
        ];
        this.search();
    }

    loadContributionInstructions($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedContributionInstructionsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: limit,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedContributionInstructionsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributionInstructionsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: 100,
            page: 1
        }));
    }

    view(instruction: ContributionInstruction) {
        this.router.navigate(['/registry/contribution-instructions', instruction.id]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
