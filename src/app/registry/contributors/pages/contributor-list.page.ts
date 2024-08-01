import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {Router} from '@angular/router';
import {findPagedContributorsAction} from '@app/registry/contributors/store/contributor.action';
import {Contributor, ContributorResult} from '@app/shared/models/contributor.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService} from 'primeng/api';
import {selectContributorResult} from '@app/registry/contributors/store/contributor.selector';
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";
import {MilitaryService} from "@app/shared/models/military-service.enum";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-list-page',
    templateUrl: './contributor-list.page.html',
})
export class ContributorListPage implements OnInit {
    contributors$: Observable<ContributorResult>;
    searchForm: FormGroup;
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributors$ = this.store.pipe(select(selectContributorResult));

        this.searchForm = this.fb.group({
            filter: [null],
            contributorStatus: [ContributorStatus.ACTIVE, Validators.required],
            militaryService: [MilitaryService.TDM, Validators.required],
        });
    }

    ngOnInit(): void {
        this.search();
        console.log(this.searchForm.value);  // Initial log to see what the form starts with

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            console.log(this.searchForm.value);  // Logs form values on every change after debouncing
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    loadContributors($event: any) {
        this.limit =  $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / this.limit) + 1;
        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            contributorStatus: this.searchForm.controls['contributorStatus'].value,
            militaryService: this.searchForm.controls['militaryService'].value,
            limit: this.limit,
            page: computedPage
        }));
    }

    search() {
        console.log(this.searchForm.value);
        this.store.dispatch(findPagedContributorsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            contributorStatus: this.searchForm.controls['contributorStatus'].value,
            militaryService: this.searchForm.controls['militaryService'].value,
            limit: this.limit,
            page: 1
        }));
    }

    reset() {
        console.log(this.searchForm.value);  // Log before dispatching reset action
        this.store.dispatch(findPagedContributorsAction({
            filter: '',
            contributorStatus: this.searchForm.controls['contributorStatus'].value,
            militaryService: this.searchForm.controls['militaryService'].value,
            limit: this.limit,
            page: 1
        }));
    }

    view(contributor: Contributor) {
        this.router.navigate(['/registry/contributors', contributor.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    // protected readonly LIMIT = LIMIT;
}
