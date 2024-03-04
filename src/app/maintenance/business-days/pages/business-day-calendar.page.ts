import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {BusinessDay} from '@app/shared/models/business-day.model';
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    findBusinessDayByUuidAction,
    findBusinessDaysAction,
    updateBusinessDayAction
} from "@app/maintenance/business-days/state/business-day.action";
import {selectDay, selectDays} from "@app/maintenance/business-days/state/business-day.selector";
import dayGridPlugin from '@fullcalendar/daygrid';
import {BusinessDayType} from "@app/shared/models/business-day-type.enum";
import {BusinessDayState} from "@app/maintenance/business-days/state/business-day.state";

@Component({
    selector: 'lcms-day-calendar-page',
    templateUrl: './business-day-calendar.page.html'
})
export class BusinessDayCalendarPage implements OnInit {
    days$: Observable<BusinessDay[]>;
    day$: Observable<BusinessDay>;
    calendarOptions: any;
    selected!: BusinessDay;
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
        this.store.dispatch(findBusinessDaysAction({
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
            var events = days.map((day: BusinessDay) => ({
                id: day.uuid,
                title: `${day.description} ${day.remarks == null ? '' : day.remarks}`,
                start: day.businessDate.toString(),
                end: day.businessDate.toString(),
                backgroundColor: this.getColorForDayType(day.dayType),

            }));
            this.calendarOptions = {...this.calendarOptions, ...{events}};
        });
    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    update(day: BusinessDay) {
        this.selected = day;
        this.show();
    }

    onUpdate(day: BusinessDay): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Day',
            accept: () => {
                this.store.dispatch(updateBusinessDayAction(day));
            }
        });
    }

    handleEventClick(args) {
        const dayUuid = args.event.id;
        console.log(dayUuid);
        this.store.dispatch(findBusinessDayByUuidAction({
            uuid: dayUuid,
        }));
        this.day$.subscribe(day => {
            this.update(day);
        });
    }

    getSpecificDate(args) {
        console.log(args);
    }

    getColorForDayType(dayType: BusinessDayType): string {
        switch (dayType) {
            case BusinessDayType.WEEKDAY:
                return '#1E90FF';
            case BusinessDayType.WEEKEND:
                return '#FFD700';
            case BusinessDayType.PUBLIC_HOLIDAY:
                return '#FF6347';
            default:
                return '#FFFFFF'; // Default color
        }
    }
}
