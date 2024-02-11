import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {Day} from '@app/shared/models/day.model';
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    findDaysAction,
    updateDayAction
} from "@app/maintenance/days/state/day.action";
import {selectDays} from "@app/maintenance/days/state/day.selector";
import dayGridPlugin from '@fullcalendar/daygrid';
import {DayType} from "@app/shared/models/day-type.enum";

@Component({
    selector: 'lcms-day-calendar-page',
    templateUrl: './day-calendar.page.html'
})
export class DayCalendarPage implements OnInit {
    days$: Observable<Day[]>;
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
                title: `${day.description} ${day.remarks == null ? '' : day.remarks}`,
                start: day.calendarDate.toString(),
                end: day.calendarDate.toString(),
                backgroundColor: this.getColorForDayType(day.dayType),

            }));
            console.log(events);
            this.calendarOptions = {...this.calendarOptions, ...{events}};
        });


    }

    search() {
        this.store.dispatch(findDaysAction({
            month: 1,
            year: 2024,
        }));
    }

    reset() {
        this.store.dispatch(findDaysAction({
            month: 1,
            year: 2024,
        }));
    }

    loadDays() {
        this.store.dispatch(findDaysAction({
            month: 1,
            year: 2024,
        }));
    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    add() {
        this.show();
    }

    update(day: Day) {
        this.selected = day;
        this.show();
    }

    onUpdate(day: Day): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update State Code',
            accept: () => {
                this.store.dispatch(updateDayAction(day));
            }
        });
    }

    handleEventClick(args) {
        // const orderNo = args.event.id;
        // this.selectedOrderNo = orderNo;
        // this.showViewer();
    }

    getSpecificDate(args) {
        console.log(args);
    }

    getColorForDayType(dayType: DayType): string {
        switch (dayType) {
            case DayType.WEEKDAY:
                return '#1E90FF'; // Example color for weekdays
            case DayType.WEEKEND:
                return '#FFD700'; // Example color for weekends
            case DayType.PUBLIC_HOLIDAY:
                return '#FF6347'; // Example color for public holidays
            default:
                return '#FFFFFF'; // Default color
        }
    }
}
