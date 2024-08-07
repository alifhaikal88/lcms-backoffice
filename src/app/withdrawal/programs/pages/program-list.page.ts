import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {findPagedProgramsAction} from '@app/withdrawal/programs/store/program.action';
import {Program, ProgramResult} from '@app/shared/models/program.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {selectProgramResult} from '@app/withdrawal/programs/store/program.selector';

@UntilDestroy()
@Component({
    selector: 'lcms-program-list-page',
    templateUrl: './program-list.page.html',
})
export class ProgramListPage implements OnInit {
    programs$: Observable<ProgramResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.programs$ = this.store.pipe(select(selectProgramResult));

        this.searchForm = this.fb.group({
            filter: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.menuItems = [
            {label: 'Remove', icon: 'pi pi-fw pi-ban', command: () => this.doSomething()},
            {label: 'Delete', icon: 'pi pi-fw pi-trash', command: () => this.doSomething()},
        ];
    }

    doSomething(): void {

    }

    loadPrograms($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedProgramsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '', limit: 100,
            page: currentPage

        }));
    }

    search() {
        this.store.dispatch(findPagedProgramsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '', limit:100,
            page: 1

        }));
    }

    reset() {
        this.store.dispatch(findPagedProgramsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '', limit:100,
            page: 1

        }));
    }

    view(contribution: Program) {
        this.router.navigate(['/withdrawal/programs', contribution.id]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
