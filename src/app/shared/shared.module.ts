import {NgModule, Pipe} from '@angular/core';

import {AccordionModule} from 'primeng/accordion';
import {AutoCompleteModule} from 'primeng/autocomplete';
import {BreadcrumbModule} from 'primeng/breadcrumb';
import {ButtonModule} from 'primeng/button';
import {CalendarModule} from 'primeng/calendar';
import {CardModule} from 'primeng/card';
import {CarouselModule} from 'primeng/carousel';
import {ChartModule} from 'primeng/chart';
import {CheckboxModule} from 'primeng/checkbox';
import {ChipsModule} from 'primeng/chips';
import {ConfirmDialogModule} from 'primeng/confirmdialog';
import {ColorPickerModule} from 'primeng/colorpicker';
import {ContextMenuModule} from 'primeng/contextmenu';
import {DataViewModule} from 'primeng/dataview';
import {DialogModule} from 'primeng/dialog';
import {DropdownModule} from 'primeng/dropdown';
import {EditorModule} from 'primeng/editor';
import {FieldsetModule} from 'primeng/fieldset';
import {FileUploadModule} from 'primeng/fileupload';
import {GalleriaModule} from 'primeng/galleria';
import {InplaceModule} from 'primeng/inplace';
import {InputMaskModule} from 'primeng/inputmask';
import {InputSwitchModule} from 'primeng/inputswitch';
import {InputTextModule} from 'primeng/inputtext';
import {InputTextareaModule} from 'primeng/inputtextarea';
import {ListboxModule} from 'primeng/listbox';
import {MegaMenuModule} from 'primeng/megamenu';
import {MenuModule} from 'primeng/menu';
import {MenubarModule} from 'primeng/menubar';
import {MessagesModule} from 'primeng/messages';
import {MessageModule} from 'primeng/message';
import {MultiSelectModule} from 'primeng/multiselect';
import {OrderListModule} from 'primeng/orderlist';
import {OrganizationChartModule} from 'primeng/organizationchart';
import {OverlayPanelModule} from 'primeng/overlaypanel';
import {PaginatorModule} from 'primeng/paginator';
import {PanelModule} from 'primeng/panel';
import {PanelMenuModule} from 'primeng/panelmenu';
import {PasswordModule} from 'primeng/password';
import {PickListModule} from 'primeng/picklist';
import {ProgressBarModule} from 'primeng/progressbar';
import {RadioButtonModule} from 'primeng/radiobutton';
import {RatingModule} from 'primeng/rating';
import {ScrollPanelModule} from 'primeng/scrollpanel';
import {SelectButtonModule} from 'primeng/selectbutton';
import {SlideMenuModule} from 'primeng/slidemenu';
import {SliderModule} from 'primeng/slider';
import {SpinnerModule} from 'primeng/spinner';
import {SplitButtonModule} from 'primeng/splitbutton';
import {StepsModule} from 'primeng/steps';
import {TabMenuModule} from 'primeng/tabmenu';
import {TableModule} from 'primeng/table';
import {TabViewModule} from 'primeng/tabview';
import {TerminalModule} from 'primeng/terminal';
import {TieredMenuModule} from 'primeng/tieredmenu';
import {ToastModule} from 'primeng/toast';
import {ToggleButtonModule} from 'primeng/togglebutton';
import {ToolbarModule} from 'primeng/toolbar';
import {TooltipModule} from 'primeng/tooltip';
import {TreeModule} from 'primeng/tree';
import {TreeTableModule} from 'primeng/treetable';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {AvatarModule} from 'primeng/avatar';
import {AvatarGroupModule} from 'primeng/avatargroup';
import {BadgeModule} from 'primeng/badge';
import {CascadeSelectModule} from 'primeng/cascadeselect';
import {ChipModule} from 'primeng/chip';
import {ConfirmPopupModule} from 'primeng/confirmpopup';
import {DividerModule} from 'primeng/divider';
import {FullCalendarModule} from '@fullcalendar/angular';
import {ImageModule} from 'primeng/image';
import {InputNumberModule} from 'primeng/inputnumber';
import {KnobModule} from 'primeng/knob';
import {RippleModule} from 'primeng/ripple';
import {ScrollTopModule} from 'primeng/scrolltop';
import {SidebarModule} from 'primeng/sidebar';
import {SkeletonModule} from 'primeng/skeleton';
import {SplitterModule} from 'primeng/splitter';
import {TagModule} from 'primeng/tag';
import {TimelineModule} from 'primeng/timeline';
import {VirtualScrollerModule} from 'primeng/virtualscroller';
import {ToastEffects} from '@app/shared/store/toast.effect';
import {ConfirmationService, MessageService} from 'primeng/api';
import {SpeedDialModule} from 'primeng/speeddial';
import {KeyFilterModule} from 'primeng/keyfilter';
import {RouterModule} from "@angular/router";
import {AppConfigModule} from "@app/layout/config/app.config.module";
import {StyleClassModule} from "primeng/styleclass";
import {AboutDialog} from "@app/shared/components/about.dialog";
import {FlowStatePipe} from "@app/shared/pipes/flow-state.pipe";
import {FlowStateBadgePipe} from "@app/shared/pipes/flow-state-badge.pipe";
import {UuidTruncatePipe} from "@app/shared/pipes/uuid-truncate-pipe";
import {GenderPipe} from "@app/shared/pipes/gender.pipe";
import {ReligionPipe} from "@app/shared/pipes/religion.pipe";
import {ContributorStatusPipe} from "@app/shared/pipes/contributor-status.pipe";
import {NationalityPipe} from "@app/shared/pipes/nationality.pipe";
import {MilitaryServicePipe} from "@app/shared/pipes/military-service.pipe";
import {ContributionStatusPipe} from "@app/shared/pipes/contribution-status.pipe";
import {ContributorAccountJournalCategoryPipe} from "@app/shared/pipes/contributor-account-journal-category.pipe";
import {ContributorRevisionTypePipe} from "@app/shared/pipes/contributor-revision-type.pipe";
import {ContributorAccountStatusPipe} from "@app/shared/pipes/contributor-account-status.pipe";
import {BusinessDayTypePipePipe} from "@app/shared/pipes/business-day-type.pipe";
import {EventTypePipe} from "@app/shared/pipes/event-type.pipe";
import {YearSelect} from "@app/shared/components/year.select";
import {MonthSelect} from "@app/shared/components/month.select";
import {ContributorRevisionActionPipe} from "@app/shared/pipes/contributor-revision-action.pipe";
import {ContributionRevisionActionPipe} from "@app/shared/pipes/contribution-revision-action.pipe";
import {ContributionRevisionTypePipe} from "@app/shared/pipes/contribution-revision-type.pipe";
import {ConvertToKilobytePipe} from "@app/shared/pipes/convert-to-kilobyte.pipe";
import {WithdrawalSourcePipe} from "@app/shared/pipes/withdrawal-source.pipe";
import {ContributorAccountAllocationPipe} from "@app/shared/pipes/contributor-account-allocation.pipe";
import {PaymentMethodPipe} from "@app/shared/pipes/payment-method.pipe";
import {PaymentMethodSelect} from "@app/shared/components/payment-method.select";
import {WithdrawalReasonPipe} from "@app/shared/pipes/withdrawal-reason.pipe";
import {ClipboardCopyComponent} from "@app/shared/components/clipboard-copy-component";
import {NavigateLinkComponent} from "@app/shared/components/navigate-link.component";
import {LoaderComponent} from "@app/shared/components/loader.component";
import {ContributorAccountTypePipe} from "@app/shared/pipes/contributor-account-type.pipe";
import {MilitaryForcePipe} from "@app/shared/pipes/military-force.pipe";
import {RacePipe} from "@app/shared/pipes/race.pipe";
import {MaritalPipe} from "@app/shared/pipes/marital.pipe";
import {ToastService} from "@app/services/toast.service";
import {PaymentTypePipe} from "@app/shared/pipes/payment-type.pipe";
import {PaymentCategoryPipe} from "@app/shared/pipes/payment-category,pipe";
import {VoucherTypePipe} from "@app/shared/pipes/voucher-type.pipe";
import {VoucherStatusPipe} from "@app/shared/pipes/voucher-status.pipe";
import {PaymentMethodMultiselect} from "@app/shared/components/payment-method.multiselect";
import {ContributorAccountRolloverCategoryPipe} from "@app/shared/pipes/contributor-account-rollover-category.pipe";
import {FlowStateBadge} from "@app/shared/components/flow-state.badge";
import {FlowStateToActionPipe} from "@app/shared/pipes/flow-state-to-action.pipe";
import {ContributorServiceStatusPipe} from "@app/shared/pipes/contributor-service-status.pipe";
import {PartnerStatusPipe} from "@app/shared/pipes/partner-status.pipe";
import {DynamicHostDirective} from "@app/shared/directives/dynamic-host.directive";
import {RelationPipe} from "@app/shared/pipes/relation.pipe";
import {TruncatePipe} from "@app/shared/pipes/truncate.pipe";
import {InfoslideTooltip} from "@app/shared/components/infoslide.tooltip";
import {BankruptcyStatusPipe} from "@app/shared/pipes/bankruptcy-status.pipe";
import {ErrorCodesPipe} from "@app/shared/pipes/error-codes.pipe";
import {ContributionTypePipe} from "@app/shared/pipes/contribution-type.pipe";
import {RankTypePipe} from "@app/shared/pipes/rank-type.pipe";
import {ContributionInstructionTypePipe} from "@app/shared/pipes/contribution-instruction-type.pipe";
import {ContributionInstructionActionPipe} from "@app/shared/pipes/contribution-instruction-action.pipe";
import {PdfViewerModule} from "ng2-pdf-viewer";

const PRIMENG_MODULES: any[] = [
    // BrowserModule,
    HttpClientModule,
    AccordionModule,
    AppConfigModule,
    AutoCompleteModule,
    AvatarModule,
    AvatarGroupModule,
    BadgeModule,
    BreadcrumbModule,
    ButtonModule,
    PasswordModule,
    CalendarModule,
    CardModule,
    CarouselModule,
    CascadeSelectModule,
    ChartModule,
    CheckboxModule,
    ChipModule,
    ChipsModule,
    ConfirmDialogModule,
    ConfirmPopupModule,
    ColorPickerModule,
    ContextMenuModule,
    DataViewModule,
    DialogModule,
    DividerModule,
    DropdownModule,
    EditorModule,
    FieldsetModule,
    FileUploadModule,
    FormsModule,
    FullCalendarModule,
    GalleriaModule,
    ImageModule,
    InplaceModule,
    InputNumberModule,
    InputMaskModule,
    InputSwitchModule,
    InputTextModule,
    InputTextareaModule,
    KeyFilterModule,
    KnobModule,
    ListboxModule,
    MegaMenuModule,
    MenuModule,
    MenubarModule,
    MessageModule,
    MessagesModule,
    MultiSelectModule,
    OrderListModule,
    OrganizationChartModule,
    OverlayPanelModule,
    PaginatorModule,
    PanelModule,
    PanelMenuModule,
    PasswordModule,
    PickListModule,
    ProgressBarModule,
    RadioButtonModule,
    RatingModule,
    RippleModule,
    RouterModule,
    ScrollPanelModule,
    ScrollTopModule,
    SelectButtonModule,
    SidebarModule,
    SkeletonModule,
    SlideMenuModule,
    SliderModule,
    SpeedDialModule,
    SplitButtonModule,
    SplitterModule,
    SpinnerModule,
    StepsModule,
    StyleClassModule,
    TableModule,
    TreeTableModule,
    TabMenuModule,
    TabViewModule,
    TagModule,
    TerminalModule,
    TimelineModule,
    TieredMenuModule,
    ToastModule,
    ToggleButtonModule,
    ToolbarModule,
    TooltipModule,
    TreeModule,
    TreeTableModule,
    VirtualScrollerModule,
    PdfViewerModule,


];

const ANGULAR_MODULES: any[] = [
    CommonModule,
    ReactiveFormsModule
];

const CUSTOM_PIPES: Pipe[] = [
    FlowStatePipe,
    FlowStateBadgePipe,
    FlowStateToActionPipe,
    UuidTruncatePipe,
    TruncatePipe,
    GenderPipe,
    ReligionPipe,
    RacePipe,
    ErrorCodesPipe,
    MaritalPipe,
    NationalityPipe,
    RelationPipe,
    RankTypePipe,
    PaymentMethodPipe,
    ContributorStatusPipe,
    ContributionTypePipe,
    MilitaryForcePipe,
    MilitaryServicePipe,
    ContributorServiceStatusPipe,
    ContributorAccountRolloverCategoryPipe,
    ContributorAccountStatusPipe,
    ContributorAccountTypePipe,
    ContributorAccountAllocationPipe,
    ContributionStatusPipe,
    ContributorAccountJournalCategoryPipe,
    ContributionRevisionTypePipe,
    ContributionRevisionActionPipe,
    ContributorRevisionTypePipe,
    ContributorRevisionActionPipe,
    ContributionInstructionTypePipe,
    ContributionInstructionActionPipe,
    BusinessDayTypePipePipe,
    WithdrawalSourcePipe,
    WithdrawalReasonPipe,
    PaymentCategoryPipe,
    PaymentTypePipe,
    VoucherTypePipe,
    VoucherStatusPipe,
    EventTypePipe,
    ConvertToKilobytePipe,
    PartnerStatusPipe,
    BankruptcyStatusPipe,
];

const SHARED_COMPONENTS: any[] = [
    DynamicHostDirective,
    FlowStateBadge,
    AboutDialog,
    YearSelect,
    MonthSelect,
    PaymentMethodSelect,
    PaymentMethodMultiselect,
    ClipboardCopyComponent,
    NavigateLinkComponent,
    LoaderComponent,
    InfoslideTooltip,
];

@NgModule({
    imports: [
        ANGULAR_MODULES,
        PRIMENG_MODULES,
        EffectsModule.forFeature([
            ToastEffects,
        ]),
    ],
    exports: [
        ANGULAR_MODULES,
        PRIMENG_MODULES,
        CUSTOM_PIPES,
        SHARED_COMPONENTS,
    ],
    declarations: [
        CUSTOM_PIPES,
        SHARED_COMPONENTS,
    ],
    providers: [
        MessageService,
        ConfirmationService,
        ToastService
    ],
})
export class SharedModule {
}
