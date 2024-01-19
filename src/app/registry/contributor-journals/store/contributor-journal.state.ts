import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    initContributorJournal,
    initStateContributorJournalRecordResult, initStateContributorJournalResult,
    initStateContributorJournalTaskResult, initContributorJournalTaskSummary,
    ContributorJournal,
    ContributorJournalRecordSummaryResult,
    ContributorJournalResult,
    ContributorJournalTaskSummary,
    ContributorJournalTaskSummaryResult
} from '@app/shared/models/contributor-journal.model';
import {
    initContributorJournalThreads,
    initContributorJournalThread,
    ContributorJournalThread
} from '@app/shared/models/contributor-journal-thread.model';
import {initContributorJournalMaterials, ContributorJournalMaterial} from '@app/shared/models/contributor-journal-material.model';
import {initContributorJournalPhotos, ContributorJournalPhoto} from '@app/shared/models/contributor-journal-photo.model';
import {initContributorJournalDocuments, ContributorJournalDocument} from '@app/shared/models/contributor-journal-document.model';
import {initContributorJournalPlans, ContributorJournalPlan} from '@app/shared/models/contributor-journal-plan.model';

export interface ContributorJournalState {
    ContributorJournalTaskResult: ContributorJournalTaskSummaryResult;
    ContributorJournalTask: ContributorJournalTaskSummary;
    ContributorJournalRecordResult: ContributorJournalRecordSummaryResult;
    ContributorJournalResult: ContributorJournalResult;
    ContributorJournal: ContributorJournal;
    ContributorJournalAssignedTaskCount: number;
    ContributorJournalPooledTaskCount: number;
    ContributorJournalThreads: ContributorJournalThread[];
    ContributorJournalMaterials: ContributorJournalMaterial[];
    ContributorJournalPlans: ContributorJournalPlan[];
    ContributorJournalPhotos: ContributorJournalPhoto[];
    ContributorJournalDocuments: ContributorJournalDocument[];
}

export const initState: ContributorJournalState = {
    ContributorJournalTaskResult: initStateContributorJournalTaskResult,
    ContributorJournalTask: initContributorJournalTaskSummary,
    ContributorJournalRecordResult: initStateContributorJournalRecordResult,
    ContributorJournalResult: initStateContributorJournalResult,
    ContributorJournal: initContributorJournal,
    ContributorJournalAssignedTaskCount: 0,
    ContributorJournalPooledTaskCount: 0,
    ContributorJournalThreads: initContributorJournalThreads,
    ContributorJournalMaterials: initContributorJournalMaterials,
    ContributorJournalPlans: initContributorJournalPlans,
    ContributorJournalPhotos: initContributorJournalPhotos,
    ContributorJournalDocuments: initContributorJournalDocuments,
};
