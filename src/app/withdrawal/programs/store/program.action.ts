import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Program, ProgramResult} from "@app/shared/models/program.model";

export const FIND_PAGED_PROGRAMS = '[Program] Find Paged Programs';
export const FIND_PAGED_PROGRAMS_SUCCESS = '[Program] Find Paged Programs Success';
export const FIND_PAGED_PROGRAMS_ERROR = '[Program] Find Paged Programs Error';
export const LOOKUP_PROGRAMS = '[Program] Lookup Programs';
export const LOOKUP_PROGRAMS_SUCCESS = '[Program] Lookup Programs Success';
export const LOOKUP_PROGRAMS_ERROR = '[Program] Lookup Programs Error';
export const FIND_PROGRAM_BY_ID = '[Program] Find Program By Id ';
export const FIND_PROGRAM_BY_ID_SUCCESS = '[Program] Find Program By Id Success';
export const FIND_PROGRAM_BY_ID_ERROR = '[Program] Find Program By Id Error';
export const UPDATE_PROGRAM = '[Program] Update Program';
export const UPDATE_PROGRAM_SUCCESS = '[Program] Update Program Success';
export const UPDATE_PROGRAM_ERROR = '[Program] Update Program Error';
// business


// navigate
export const NAVIGATE_TO_PROGRAM = '[Program] Navigate to Program';
export const NAVIGATE_TO_PROGRAMS = '[Program] Navigate to Program';

export const findPagedProgramsAction = createAction(
    FIND_PAGED_PROGRAMS,
    props<{ filter: string, limit:number, page: number }>());

export const findPagedProgramsSuccessAction = createAction(
    FIND_PAGED_PROGRAMS_SUCCESS,
    props<ProgramResult>());

export const findPagedProgramsErrorAction = createAction(
    FIND_PAGED_PROGRAMS_ERROR,
    props<ApplicationError>());
export const lookupProgramsAction = createAction(
    LOOKUP_PROGRAMS,
    props<{ filter: string }>());

export const lookupProgramsSuccessAction = createAction(
    LOOKUP_PROGRAMS_SUCCESS,
    props<{ choices: Program[] }>());

export const lookupProgramsErrorAction = createAction(
    LOOKUP_PROGRAMS_ERROR,
    props<ApplicationError>());

export const findProgramByIdAction = createAction(
    FIND_PROGRAM_BY_ID,
    props<{ id: number }>());

export const findProgramByIdSuccessAction = createAction(
    FIND_PROGRAM_BY_ID_SUCCESS,
    props<Program>());

export const findProgramByIdErrorAction = createAction(
    FIND_PROGRAM_BY_ID_ERROR,
    props<ApplicationError>());

export const updateProgramAction = createAction(
    UPDATE_PROGRAM,
    props<Program>());

export const updateProgramSuccessAction = createAction(
    UPDATE_PROGRAM_SUCCESS,
    props<ApplicationSuccess>());

export const updateProgramErrorAction = createAction(
    UPDATE_PROGRAM_ERROR,
    props<ApplicationError>());


// related


// navigate
export const navigateToProgramAction = createAction(
    NAVIGATE_TO_PROGRAM,
    props<{ id: number }>());

export const navigateToProgramsAction = createAction(
    NAVIGATE_TO_PROGRAMS);
