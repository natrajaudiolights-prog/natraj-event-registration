export type AnalyticsItem = {
  name: string;
  total: number;
};

export type TalukaAnalytics = {
  name: string;
  district: string;
  total: number;
};

export type DailyRegistration = {
  date: string;
  total: number;
};

export type HourlyAttendance = {
  hour: number;
  total: number;
};

export type EventAnalytics = {
  success: boolean;

  total_registrations: number;

  total_attendance: number;

  pending_attendance: number;

  marketing_opt_ins: number;

  business_categories: AnalyticsItem[];

  districts: AnalyticsItem[];

  talukas: TalukaAnalytics[];

  registration_sources: AnalyticsItem[];

  daily_registrations: DailyRegistration[];

  attendance_by_hour: HourlyAttendance[];
};