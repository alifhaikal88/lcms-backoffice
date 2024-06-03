import {NumberMetricType} from "@app/shared/models/number-metric-type.enum";

export interface NumberMetric {
    title: string;
    label: string;
    unit: number;
    metricType: NumberMetricType;
}
