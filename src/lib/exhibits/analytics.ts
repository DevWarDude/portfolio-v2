export const channels = ["organic", "direct", "referral"] as const;

export type Channel = (typeof channels)[number];

export type TrafficSource = Channel | "all";

export type ReportingPeriod = 7 | 14;

export type Metric = "sessions" | "conversions";

type TrafficSample = readonly [sessions: number, conversions: number];

type DailySample = Record<Channel, TrafficSample>;

const sampleData: DailySample[] = [
  {
    organic: [110, 5],
    direct: [65, 3],
    referral: [35, 4],
  },
  {
    organic: [125, 7],
    direct: [80, 5],
    referral: [40, 5],
  },
  {
    organic: [105, 4],
    direct: [75, 4],
    referral: [30, 3],
  },
  {
    organic: [145, 8],
    direct: [90, 5],
    referral: [45, 6],
  },
  {
    organic: [130, 6],
    direct: [85, 4],
    referral: [50, 6],
  },
  {
    organic: [155, 9],
    direct: [100, 7],
    referral: [55, 7],
  },
  {
    organic: [120, 5],
    direct: [70, 3],
    referral: [40, 4],
  },
  {
    organic: [140, 7],
    direct: [90, 5],
    referral: [50, 6],
  },
  {
    organic: [160, 8],
    direct: [105, 6],
    referral: [65, 8],
  },
  {
    organic: [150, 9],
    direct: [95, 5],
    referral: [45, 5],
  },
  {
    organic: [170, 8],
    direct: [110, 7],
    referral: [60, 7],
  },
  {
    organic: [180, 12],
    direct: [120, 8],
    referral: [75, 10],
  },
  {
    organic: [130, 6],
    direct: [80, 4],
    referral: [40, 4],
  },
  {
    organic: [200, 10],
    direct: [130, 9],
    referral: [80, 11],
  },
];

export function calculateConversionRate(
  sessions: number,
  conversions: number,
): number {
  if (sessions === 0) {
    return 0;
  }

  return (conversions / sessions) * 100;
}

type TrafficTotals = {
  sessions: number;
  conversions: number;
};

type DailyAnalytics = TrafficTotals & {
  day: number;
  conversionRate: number;
};

type AnalyticsResult = TrafficTotals & {
  daily: DailyAnalytics[];
  conversionRate: number;
};

export function getAnalytics(
  period: ReportingPeriod,
  source: TrafficSource,
): AnalyticsResult {
  const activeChannels: readonly Channel[] =
    source === "all" ? channels : [source];

  const daily: DailyAnalytics[] = sampleData
    .slice(-period)
    .map((sample, index) => {
      const totals = activeChannels.reduce<TrafficTotals>(
        (result, channel) => ({
          sessions: result.sessions + sample[channel][0],
          conversions: result.conversions + sample[channel][1],
        }),
        {
          sessions: 0,
          conversions: 0,
        },
      );

      return {
        day: sampleData.length - period + index + 1,
        ...totals,
        conversionRate: calculateConversionRate(
          totals.sessions,
          totals.conversions,
        ),
      };
    });

  const totals = daily.reduce<TrafficTotals>(
    (result, day) => ({
      sessions: result.sessions + day.sessions,
      conversions: result.conversions + day.conversions,
    }),
    {
      sessions: 0,
      conversions: 0,
    },
  );

  return {
    daily,
    ...totals,
    conversionRate: calculateConversionRate(
      totals.sessions,
      totals.conversions,
    ),
  };
}
