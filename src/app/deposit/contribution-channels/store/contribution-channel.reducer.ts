import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributionChannelByIdSuccessAction,
    findPagedContributionChannelsSuccessAction,
    lookupContributionChannelsSuccessAction
} from "@app/deposit/contribution-channels/store/contribution-channel.action";
import {ContributionChannelState, initState} from "@app/deposit/contribution-channels/store/contribution-channel.state";


const reducer = createReducer(
    initState,
    on(findPagedContributionChannelsSuccessAction, (state, result) => {
        return {...state, contributionChannelResult: result};
    }),
    on(lookupContributionChannelsSuccessAction, (state, {choices}) => {
        return {...state, contributionChannelChoices: choices};
    }),
    on(findContributionChannelByIdSuccessAction, (state, channel) => {
        return {...state, contributionChannel: {...channel}};
    }),
);

export function contributionChannelReducer(state: ContributionChannelState | undefined, action: Action) {
    return reducer(state, action);
}
