import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ContributionChannel, ContributionChannelResult} from "@app/shared/models/contribution-channel.model";

export const FIND_PAGED_CONTRIBUTION_CHANNELS = '[ContributionChannel] Find Paged ContributionChannels';
export const FIND_PAGED_CONTRIBUTION_CHANNELS_SUCCESS = '[ContributionChannel] Find Paged ContributionChannels Success';
export const FIND_PAGED_CONTRIBUTION_CHANNELS_ERROR = '[ContributionChannel] Find Paged ContributionChannels Error';
export const LOOKUP_CONTRIBUTION_CHANNELS = '[ContributionChannel] Lookup ContributionChannels';
export const LOOKUP_CONTRIBUTION_CHANNELS_SUCCESS = '[ContributionChannel] Lookup ContributionChannels Success';
export const LOOKUP_CONTRIBUTION_CHANNELS_ERROR = '[ContributionChannel] Lookup ContributionChannels Error';
export const FIND_CONTRIBUTION_CHANNEL_BY_ID = '[ContributionChannel] Find ContributionChannel By Id ';
export const FIND_CONTRIBUTION_CHANNEL_BY_ID_SUCCESS = '[ContributionChannel] Find ContributionChannel By Id Success';
export const FIND_CONTRIBUTION_CHANNEL_BY_ID_ERROR = '[ContributionChannel] Find ContributionChannel By Id Error';
export const SAVE_CONTRIBUTION_CHANNEL = '[ContributionChannel] Save ContributionChannel';
export const SAVE_CONTRIBUTION_CHANNEL_SUCCESS = '[ContributionChannel] Save ContributionChannel Success';
export const SAVE_CONTRIBUTION_CHANNEL_ERROR = '[ContributionChannel] Save ContributionChannel Error';
export const UPDATE_CONTRIBUTION_CHANNEL = '[ContributionChannel] Update ContributionChannel';
export const UPDATE_CONTRIBUTION_CHANNEL_SUCCESS = '[ContributionChannel] Update ContributionChannel Success';
export const UPDATE_CONTRIBUTION_CHANNEL_ERROR = '[ContributionChannel] Update ContributionChannel Error';
// business


// navigate
export const NAVIGATE_TO_CONTRIBUTION_CHANNEL = '[ContributionChannel] Navigate to ContributionChannel';
export const NAVIGATE_TO_CONTRIBUTION_CHANNELS = '[ContributionChannel] Navigate to ContributionChannel';

export const findPagedContributionChannelsAction = createAction(
    FIND_PAGED_CONTRIBUTION_CHANNELS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedContributionChannelsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTION_CHANNELS_SUCCESS,
    props<ContributionChannelResult>());

export const findPagedContributionChannelsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTION_CHANNELS_ERROR,
    props<ApplicationError>());
export const lookupContributionChannelsAction = createAction(
    LOOKUP_CONTRIBUTION_CHANNELS,
    props<{ filter: string }>());

export const lookupContributionChannelsSuccessAction = createAction(
    LOOKUP_CONTRIBUTION_CHANNELS_SUCCESS,
    props<{ choices: ContributionChannel[] }>());

export const lookupContributionChannelsErrorAction = createAction(
    LOOKUP_CONTRIBUTION_CHANNELS_ERROR,
    props<ApplicationError>());

export const findContributionChannelByIdAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_BY_ID,
    props<{ id: number }>());

export const findContributionChannelByIdSuccessAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_BY_ID_SUCCESS,
    props<ContributionChannel>());

export const findContributionChannelByIdErrorAction = createAction(
    FIND_CONTRIBUTION_CHANNEL_BY_ID_ERROR,
    props<ApplicationError>());

export const saveContributionChannelAction = createAction(
    SAVE_CONTRIBUTION_CHANNEL,
    props<ContributionChannel>());

export const saveContributionChannelSuccessAction = createAction(
    SAVE_CONTRIBUTION_CHANNEL_SUCCESS,
    props<ApplicationSuccess>());

export const saveContributionChannelErrorAction = createAction(
    SAVE_CONTRIBUTION_CHANNEL_ERROR,
    props<ApplicationError>());

export const updateContributionChannelAction = createAction(
    UPDATE_CONTRIBUTION_CHANNEL,
    props<ContributionChannel>());

export const updateContributionChannelSuccessAction = createAction(
    UPDATE_CONTRIBUTION_CHANNEL_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributionChannelErrorAction = createAction(
    UPDATE_CONTRIBUTION_CHANNEL_ERROR,
    props<ApplicationError>());


// related


// navigate
export const navigateToContributionChannelAction = createAction(
    NAVIGATE_TO_CONTRIBUTION_CHANNEL,
    props<{ id: number }>());

export const navigateToContributionChannelsAction = createAction(
    NAVIGATE_TO_CONTRIBUTION_CHANNELS);
