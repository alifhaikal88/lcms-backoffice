import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {
    findPagedModulesAction,
    removeModuleAction,
    saveModuleAction,
    updateModuleAction
} from '@app/system/modules/store/module.action';
import {selectModuleResult} from '@app/system/modules/store/module.selector';
import {Module, ModuleResult} from '@app/shared/models/module.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-module-list-page',
    templateUrl: './module-list.page.html'
})
export class ModuleListPage implements OnInit {
    modules$: Observable<ModuleResult>;
    selected!: Module;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.modules$ = this.store.pipe(select(selectModuleResult));

        this.searchForm = this.fb.group({
            filter: [''],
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

    search() {
        this.store.dispatch(findPagedModulesAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedModulesAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadModules($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedModulesAction({
            filter: '',
            page: computedPage,
        }));
    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    add() {
        this.selected = null;
        this.show();
    }

    update(module: Module) {
        this.selected = module;
        this.show();
    }

    onSave(module: Module): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save State Code',
            accept: () => {
                this.store.dispatch(saveModuleAction(module));
            }
        });
    }

    onUpdate(module: Module): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update State Code',
            accept: () => {
                this.store.dispatch(updateModuleAction(module));
            }
        });
    }

    onDelete(module: Module): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete State Code',
            accept: () => {
                this.store.dispatch(removeModuleAction(module));
            }
        });
    }

    view(module: Module) {
        this.router.navigate(['/system/modules', module.code]);
    }
}
