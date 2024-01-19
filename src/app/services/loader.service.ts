import {Injectable} from '@angular/core';
import {Subject} from 'rxjs';
import {LoaderState} from '../shared/models/loader-state.model';

@Injectable({providedIn: 'root'})
export class LoaderService {
    loaderSubject = new Subject<LoaderState>();
    loaderState = this.loaderSubject.asObservable();
    protected lt:any;

    constructor() {
    }

    show() {
        this.loaderSubject.next({show: true});
        this.lt = this.timer();
    }

    hide() {
        this.loaderSubject.next({show: false});
    }


    get loadTimer() {
        return this.lt;
    }

    timer() {
        const timeStart = new Date().getTime();
        return {
            /** <integer>s e.g 2s etc. */
            get seconds() {
                return Math.ceil((new Date().getTime() - timeStart) / 1000) + 's';
            },

            /** Milliseconds e.g. 2000ms etc. */
            // get ms() {
            //     const ms = (new Date().getTime() - timeStart) + 'ms';
            //     return ms;
            // }
        };
    }
}
