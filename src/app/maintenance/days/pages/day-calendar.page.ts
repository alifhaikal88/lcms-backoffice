import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {Day} from '@app/shared/models/day.model';
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    findDayByCodeAction,
    findDaysAction,
    updateDayAction
} from "@app/maintenance/days/state/day.action";
import {selectDay, selectDays} from "@app/maintenance/days/state/day.selector";
import dayGridPlugin from '@fullcalendar/daygrid';
import {DayType} from "@app/shared/models/day-type.enum";

@Component({
    selector: 'lcms-day-calendar-page',
    templateUrl: './day-calendar.page.html'
})
export class DayCalendarPage implements OnInit {
    days$: Observable<Day[]>;
    day$: Observable<Day>;
    calendarOptions: any;
    selected!: Day;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.days$ = this.store.pipe(select(selectDays));
        this.day$ = this.store.pipe(select(selectDay));
    }

    ngOnInit(): void {
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth() + 1;
        const currentYear = currentDate.getFullYear();
        this.store.dispatch(findDaysAction({
            month: currentMonth,
            year: currentYear,
        }));

        this.calendarOptions = {
            plugins: [dayGridPlugin], // Include the plugin here
            initialView: 'dayGridMonth',
            editable: true,
            selectable: true,
            selectMirror: true,
            dayMaxEvents: true,
            dateClick: this.getSpecificDate.bind(this),
            eventClick: this.handleEventClick.bind(this),
        };

        this.days$.subscribe(days => {
            var events = days.map((day: Day) => ({
                id: day.code,
                title: `${day.description} ${day.remarks == null ? '' : day.remarks}`,
                start: day.calendarDate.toString(),
                end: day.calendarDate.toString(),
                backgroundColor: this.getColorForDayType(day.dayType),

            }));
            console.log(events);
            this.calendarOptions = {...this.calendarOptions, ...{events}};
        });


    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    update(day: Day) {
        this.selected = day;
        this.show();
    }

    onUpdate(day: Day): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Day',
            accept: () => {
                this.store.dispatch(updateDayAction(day));
            }
        });
    }

    handleEventClick(args) {
        const dayCode = args.event.id;
        console.log(dayCode);
        this.store.dispatch(findDayByCodeAction({
            code: dayCode,
        }));
        this.day$.subscribe(day => {
            this.update(day);
        });
    }

    getSpecificDate(args) {
        console.log(args);
    }

    getColorForDayType(dayType: DayType): string {
        switch (dayType) {
            case DayType.WEEKDAY:
                return '#1E90FF';
            case DayType.WEEKEND:
                return '#FFD700';
            case DayType.PUBLIC_HOLIDAY:
                return '#FF6347';
            default:
                return '#FFFFFF'; // Default color
        }
    }
}
