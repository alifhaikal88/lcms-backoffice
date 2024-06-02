import {NumberMetricType} from "@app/shared/models/number-metric-type.enum";

export interface NumberMetric {
    title: string;
    unit: number;
    metricType: NumberMetricType;
}
