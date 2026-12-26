import type { operations } from "../api/openapi";

export type ApiRideDetail = operations["getRideById"]["responses"][200]["content"]["application/json"];
export type ApiRideMetrics = operations["getRideMetricsById"]["responses"][200]["content"]["application/json"];
export type ApiRideList = operations["getRidesLastMonth"]["responses"][200]["content"]["application/json"];
export type ApiSegmentList = operations["getStarredSegments"]["responses"][200]["content"]["application/json"];
export type ApiSegmentEfforts = operations["getSegmentEfforts"]["responses"][200]["content"]["application/json"];
export type ApiSegmentEffortsByMonth = operations["getSegmentEffortsByMonth"]["responses"][200]["content"]["application/json"];
export type ApiSegmentEffortsByDOW = operations["getSegmentEffortsByDOW"]["responses"][200]["content"]["application/json"];
export type ApiRideSegmentEfforts = operations["getRideSegmentEfforts"]["responses"][200]["content"]["application/json"];
export type ApiRideHRR = operations["getRideHrr"]["responses"][200]["content"]["application/json"];
export type ApiRideMatches = operations["getRideMatches"]["responses"][200]["content"]["application/json"];
export type ApiReferenceLevels = operations["getReferencePowerLevels"]["responses"][200]["content"]["application/json"];
export type ApiPowerCurve = operations["getUserPowerCurve"]["responses"][200]["content"]["application/json"];
export type ApiWeightHistory = operations["getWeightHistory"]["responses"][200]["content"]["application/json"];
export type ApiUserZones = operations["getUserZones"]["responses"][200]["content"]["application/json"];
export type ApiUserSettings = operations["getUserSettings"]["responses"][200]["content"]["application/json"];
export type ApiBikes = operations["getBikes"]["responses"][200]["content"]["application/json"];
export type ApiGoals = operations["getUserGoals"]["responses"][200]["content"]["application/json"];
export type ApiClusterDefinitions = operations["getAllClusterDefinitions"]["responses"][200]["content"]["application/json"];
export type ApiClusterCentroids = operations["getAllClusterCentroids"]["responses"][200]["content"]["application/json"];
export type ApiYearAndMonth = operations["getYearAndMonthMetrics"]["responses"][200]["content"]["application/json"];
export type ApiYearAndDOW = operations["getYearAndDayOfWeekMetrics"]["responses"][200]["content"]["application/json"];
export type ApiMonthAndDOM = operations["getMonthAndDayOfMonthMetrics"]["responses"][200]["content"]["application/json"];
export type ApiCumulativeData = operations["getCumulativeMetrics"]["responses"][200]["content"]["application/json"];
export type ApiIndoorOutdoorData = operations["getOutdoorIndoorByMonth"]["responses"][200]["content"]["application/json"];
export type ApiRideDayFractions = operations["getRideDayFractions"]["responses"][200]["content"]["application/json"];
export type ApiRiderSummary = operations["getRiderSummary"]["responses"][200]["content"]["application/json"];
export type ApiOneDayStreaks = operations["getOneDayStreaks"]["responses"][200]["content"]["application/json"];
export type ApiSevenDayStreaks = operations["getSevenDayStreaks"]["responses"][200]["content"]["application/json"];
export type ApiMilestones = operations["getTenThousandMileMilestones"]["responses"][200]["content"]["application/json"];
export type ApiCenturies = operations["getRiderCenturies"]["responses"][200]["content"]["application/json"];
export type ApiAddBikeRequest = operations["addUpdateBike"]["requestBody"]["content"]["application/json"];
export type ApiAddBikeResponse = operations["addUpdateBike"]["responses"][200]["content"]["application/json"];
export type ApiAddGoalRequest = operations["addUpdateGoal"]["requestBody"]["content"]["application/json"];
export type ApiAddGoalResponse = operations["addUpdateGoal"]["responses"][200]["content"]["application/json"];
export type ApiAddSettingRequest = operations["addUserSettingValue"]["requestBody"]["content"]["application/json"];
export type ApiAddSettingResponse = operations["addUserSettingValue"]["responses"][200]["content"]["application/json"];
export type ApiAddWeightRequest = operations["addWeight"]["requestBody"]["content"]["application/json"];
export type ApiAddWeightResponse = NonNullable<operations["addWeight"]["responses"][200]["content"]["application/json"]>;
export type ApiAddTagRequest = operations["addTag"]["requestBody"]["content"]["application/json"];
export type ApiAddTagResponse = NonNullable<operations["addTag"]["responses"][200]["content"]["application/json"]>;
export type ApiSaveTagAssignmentsRequest = operations["saveTagAssignments"]["requestBody"]["content"]["application/json"];
export type ApiAddRideRequest = operations["addRide"]["requestBody"]["content"]["application/json"];
export type ApiAddRideResponse = operations["addRide"]["responses"][201]["content"]["application/json"];
export type ApiUpdateRideRequest = operations["updateRide"]["requestBody"]["content"]["application/json"];
export type ApiUpdateRideResponse = operations["updateRide"]["responses"][200]["content"]["application/json"];
export type ApiUpdateClusterRequest = operations["updateClusterDefinition"]["requestBody"]["content"]["application/json"];
export type ApiSetCentroidNameRequest = operations["setClusterCentroidName"]["requestBody"]["content"]["application/json"];
export type ApiSetCentroidColorRequest = operations["setClusterCentroidColor"]["requestBody"]["content"]["application/json"];
export type ApiLoginRequest = operations["loginRider"]["requestBody"]["content"]["application/json"];
export type ApiLoginResponse = operations["loginRider"]["responses"][200]["content"]["application/json"];
export type ApiRefreshCumulativesRequest = operations["refreshCumulativeMetrics"]["requestBody"]["content"]["application/json"];
export type RideData = ApiRideList[number];

export interface RideDataStrava{
    start_date_local: string,
    distance: number,
    average_speed: number,
    max_speed: number,
    average_cadence: number,
    average_heartrate: number,
    max_heartrate: number,
    name: string,
    average_watts: number,
    max_watts: number,
    gear_id: number,
    id: number,
    total_elevation_gain: number,
    moving_time: number,
    weighted_average_watts: number,
    type: string
}

export interface YearAndMonthData {
    rideyear: number;
    total_distance_miles: number;
    jan_distance: number;
    feb_distance: number;
    mar_distance: number;
    apr_distance: number;
    may_distance: number;
    jun_distance: number;
    jul_distance: number;
    aug_distance: number;
    sep_distance: number;
    oct_distance: number;
    nov_distance: number;
    dec_distance: number;
    total_elevationgain: number;
    jan_elevationgain: number;
    feb_elevationgain: number;
    mar_elevationgain: number;
    apr_elevationgain: number;
    may_elevationgain: number;
    jun_elevationgain: number;
    jul_elevationgain: number;
    aug_elevationgain: number;
    sep_elevationgain: number;
    oct_elevationgain: number;
    nov_elevationgain: number;
    dec_elevationgain: number;
    elapsedtime_hours: number;
    jan_elapsedtime_hours: number;
    feb_elapsedtime_hours: number;
    mar_elapsedtime_hours: number;
    apr_elapsedtime_hours: number;
    may_elapsedtime_hours: number;
    jun_elapsedtime_hours: number;
    jul_elapsedtime_hours: number;
    aug_elapsedtime_hours: number;
    sep_elapsedtime_hours: number;
    oct_elapsedtime_hours: number;
    nov_elapsedtime_hours: number;
    dec_elapsedtime_hours: number;
    avg_speed: number;
    jan_avg_speed: number;
    feb_avg_speed: number;
    mar_avg_speed: number;
    apr_avg_speed: number;
    may_avg_speed: number;
    jun_avg_speed: number;
    jul_avg_speed: number;
    aug_avg_speed: number;
    sep_avg_speed: number;
    oct_avg_speed: number;
    nov_avg_speed: number;
    dec_avg_speed: number;
    avg_cadence: number;
    jan_avg_cadence: number;
    feb_avg_cadence: number;
    mar_avg_cadence: number;
    apr_avg_cadence: number;
    may_avg_cadence: number;
    jun_avg_cadence: number;
    jul_avg_cadence: number;
    aug_avg_cadence: number;
    sep_avg_cadence: number;
    oct_avg_cadence: number;
    nov_avg_cadence: number;
    dec_avg_cadence: number;
    avg_hr: number;
    jan_avg_hr: number;
    feb_avg_hr: number;
    mar_avg_hr: number;
    apr_avg_hr: number;
    may_avg_hr: number;
    jun_avg_hr: number;
    jul_avg_hr: number;
    aug_avg_hr: number;
    sep_avg_hr: number;
    oct_avg_hr: number;
    nov_avg_hr: number;
    dec_avg_hr: number;
    max_hr: number;
    jan_max_hr: number;
    feb_max_hr: number;
    mar_max_hr: number;
    apr_max_hr: number;
    may_max_hr: number;
    jun_max_hr: number;
    jul_max_hr: number;
    aug_max_hr: number;
    sep_max_hr: number;
    oct_max_hr: number;
    nov_max_hr: number;
    dec_max_hr: number;
    avg_power: number;
    jan_avg_power: number;
    feb_avg_power: number;
    mar_avg_power: number;
    apr_avg_power: number;
    may_avg_power: number;
    jun_avg_power: number;
    jul_avg_power: number;
    aug_avg_power: number;
    sep_avg_power: number;
    oct_avg_power: number;
    nov_avg_power: number;
    dec_avg_power: number;
    max_power: number;
    jan_max_power: number;
    feb_max_power: number;
    mar_max_power: number;
    apr_max_power: number;
    may_max_power: number;
    jun_max_power: number;
    jul_max_power: number;
    aug_max_power: number;
    sep_max_power: number;
    oct_max_power: number;
    nov_max_power: number;
    dec_max_power: number;
  }

  export interface YearAndDOWData {
    year:  number,
    distancemonday:  number,
    distancetuesday: number,
    distancewednesday: number,
    distancethursday: number,
    distancefriday: number,
    distancesaturday: number,
    distancesunday: number,
    distance: number,
    elevationgainmonday: number,
    elevationgaintuesday: number,
    elevationgainwednesday: number,
    elevationgainthursday: number,
    elevationgainfriday: number,
    elevationgainsaturday: number,
    elevationgainsunday: number,
    elevationgain: number,
    elapsedtimemonday: number,
    elapsedtimetuesday: number,
    elapsedtimewednesday: number,
    elapsedtimethursday: number,
    elapsedtimefriday: number,
    elapsedtimesaturday: number,
    elapsedtimesunday: number,
    elapsedtime: number,
    hraveragemonday: number,
    hraveragetuesday: number,
    hraveragewednesday: number,
    hraveragethursday: number,
    hraveragefriday: number,
    hraveragesaturday: number,
    hraveragesunday: number,
    hraverage: number,
    poweraveragemonday: number,
    poweraveragetuesday: number,
    poweraveragewednesday: number,
    poweraveragethursday: number,
    poweraveragefriday: number,
    poweraveragesaturday: number,
    poweraveragesunday: number,
    poweraverage:number
}

export interface MonthAndDOMData {
    riderid: number,
    dom: number,
    distancejan: number,
    distancefeb: number,
    distancemar: number,
    distanceapr: number,
    distancemay: number,
    distancejun: number,
    distancejul: number,
    distanceaug: number,
    distancesep: number,
    distanceoct: number,
    distancenov: number,
    distancedec: number,
    distance: number,
    elevationgainjan: number,
    elevationgainfeb: number,
    elevationgainmar: number,
    elevationgainapr: number,
    elevationgainmay: number,
    elevationgainjun: number,
    elevationgainjul: number,
    elevationgainaug: number,
    elevationgainsep: number,
    elevationgainoct: number,
    elevationgainnov: number,
    elevationgaindec: number,
    elevationgain: number,
    elapsedtimejan: number,
    elapsedtimefeb: number,
    elapsedtimemar: number,
    elapsedtimeapr: number,
    elapsedtimemay: number,
    elapsedtimejun: number,
    elapsedtimejul: number,
    elapsedtimeaug: number,
    elapsedtimesep: number,
    elapsedtimeoct: number,
    elapsedtimenov: number,
    elapsedtimedec: number,
    elapsedtime: number,
    hraveragejan: number,
    hraveragefeb: number,
    hraveragemar: number,
    hraverageapr: number,
    hraveragemay: number,
    hraveragejun: number,
    hraveragejul: number,
    hraverageaug: number,
    hraveragesep: number,
    hraverageoct: number,
    hraveragenov: number,
    hraveragedec: number,
    hraverage: number,
    poweraveragejan: number,
    poweraveragefeb: number,
    poweraveragemar: number,
    poweraverageapr: number,
    poweraveragemay: number,
    poweraveragejun: number,
    poweraveragejul: number,
    poweraverageaug: number,
    poweraveragesep: number,
    poweraverageoct: number,
    poweraveragenov: number,
    poweraveragedec: number,
    poweraverage: number
}

export interface YearAndMonthData {
    rideyear: number;
    total_distance_miles: number;
    jan_distance: number;
    feb_distance: number;
    mar_distance: number;
    apr_distance: number;
    may_distance: number;
    jun_distance: number;
    jul_distance: number;
    aug_distance: number;
    sep_distance: number;
    oct_distance: number;
    nov_distance: number;
    dec_distance: number;
    total_elevationgain: number;
    jan_elevationgain: number;
    feb_elevationgain: number;
    mar_elevationgain: number;
    apr_elevationgain: number;
    may_elevationgain: number;
    jun_elevationgain: number;
    jul_elevationgain: number;
    aug_elevationgain: number;
    sep_elevationgain: number;
    oct_elevationgain: number;
    nov_elevationgain: number;
    dec_elevationgain: number;
    elapsedtime_hours: number;
    jan_elapsedtime_hours: number;
    feb_elapsedtime_hours: number;
    mar_elapsedtime_hours: number;
    apr_elapsedtime_hours: number;
    may_elapsedtime_hours: number;
    jun_elapsedtime_hours: number;
    jul_elapsedtime_hours: number;
    aug_elapsedtime_hours: number;
    sep_elapsedtime_hours: number;
    oct_elapsedtime_hours: number;
    nov_elapsedtime_hours: number;
    dec_elapsedtime_hours: number;
    avg_speed: number;
    jan_avg_speed: number;
    feb_avg_speed: number;
    mar_avg_speed: number;
    apr_avg_speed: number;
    may_avg_speed: number;
    jun_avg_speed: number;
    jul_avg_speed: number;
    aug_avg_speed: number;
    sep_avg_speed: number;
    oct_avg_speed: number;
    nov_avg_speed: number;
    dec_avg_speed: number;
    avg_cadence: number;
    jan_avg_cadence: number;
    feb_avg_cadence: number;
    mar_avg_cadence: number;
    apr_avg_cadence: number;
    may_avg_cadence: number;
    jun_avg_cadence: number;
    jul_avg_cadence: number;
    aug_avg_cadence: number;
    sep_avg_cadence: number;
    oct_avg_cadence: number;
    nov_avg_cadence: number;
    dec_avg_cadence: number;
    avg_hr: number;
    jan_avg_hr: number;
    feb_avg_hr: number;
    mar_avg_hr: number;
    apr_avg_hr: number;
    may_avg_hr: number;
    jun_avg_hr: number;
    jul_avg_hr: number;
    aug_avg_hr: number;
    sep_avg_hr: number;
    oct_avg_hr: number;
    nov_avg_hr: number;
    dec_avg_hr: number;
    max_hr: number;
    jan_max_hr: number;
    feb_max_hr: number;
    mar_max_hr: number;
    apr_max_hr: number;
    may_max_hr: number;
    jun_max_hr: number;
    jul_max_hr: number;
    aug_max_hr: number;
    sep_max_hr: number;
    oct_max_hr: number;
    nov_max_hr: number;
    dec_max_hr: number;
    avg_power: number;
    jan_avg_power: number;
    feb_avg_power: number;
    mar_avg_power: number;
    apr_avg_power: number;
    may_avg_power: number;
    jun_avg_power: number;
    jul_avg_power: number;
    aug_avg_power: number;
    sep_avg_power: number;
    oct_avg_power: number;
    nov_avg_power: number;
    dec_avg_power: number;
    max_power: number;
    jan_max_power: number;
    feb_max_power: number;
    mar_max_power: number;
    apr_max_power: number;
    may_max_power: number;
    jun_max_power: number;
    jul_max_power: number;
    aug_max_power: number;
    sep_max_power: number;
    oct_max_power: number;
    nov_max_power: number;
    dec_max_power: number;
}

export type SegmentData = ApiSegmentList[number];

export type SegmentEffort = ApiSegmentEfforts[number];

export type SegmentEffortByMonth = ApiSegmentEffortsByMonth[number];

export type SegmentEffortByDOW = ApiSegmentEffortsByDOW[number];

export type SegmentEffortMini = ApiRideSegmentEfforts[number];

export type ClusterDefinition = ApiClusterDefinitions[number];

export type CentroidDefinition = ApiClusterCentroids[number];

export interface CentroidSelectorData {
    clusterid: number,
    startyear: number,
    endyear: number
    active: boolean,
}

export interface SimilarRidesSelectorData {
    rideid: number
}

export interface TagResult{
    name: string;
}

export interface Tagable{
    tags?: string | null;
    cluster?: string | null;
    color?: string;
}

export interface FetchTagsResult {
    tags: TagResult[];
    error: string | null;
}

export interface FetchClusterDataResult {
    data: RideDataWithTagsClusters[];
    error: string | null;
}

export interface FetchSimilarRidesResult {
    data: RideDataWithTagsClusters[];
    error: string | null;
}

export type UserZone = ApiUserZones[number];

export interface FetchUserZoneResult {
    zones: UserZone[];
    error: string | null;
}

export interface FetchRideMetricsResult {
    rideMetrics: MetricRow[];
    error: string | null;
}

export interface FetchRideHRRsResult {
    rideHRR: HRRRow[];
    error: string | null;
}

export interface FetchRideMatchesResult {
    rideMatches: MatchRow[];
    error: string | null;
}

export interface FetchRideSegmentEffortResult {
    segmentEfforts: SegmentEffortMini[];
    error: string | null;
}

export interface FetchRiderReferenceLevelResult {
    referenceLevels: ReferenceLevel[];
    error: string | null;
}

export interface FetchWeightDataResult {
    weightData: WeightData[];
    error: string | null;
    loading: boolean;
}

export interface FetchPowerCurveResult {
    powerCurve: PowerCurveData[];
    error: string | null;
}

export interface FetchUserSettingResult {
    settings: Setting[];
    error: string | null;
}

export interface FetchBikesResult {
    bikes: Bike[];
    error: string | null;
}

export const METRIC_CONFIG = {
    altitude: { label: "Altitude", unit: "ft" },
    altitudeHigh: { label: "Altitude High", unit: "ft" },
    altitudeLow: { label: "Altitude Low", unit: "ft" },
    cadence: { label: "Cadence", unit: "rpm" },
    heartrate: { label: "Heart Rate", unit: "bpm" },
    normalized: { label: "Power Normalized", unit: "W" },
    tempAvg: { label: "Avg Temp", unit: "F" },
    tempMin: { label: "Min Temp", unit: "F" },
    tempMax: { label: "Max Temp", unit: "F" },
    velocity_smooth: { label: "Speed", unit: "mi/hr" },
    watts: { label: "Power", unit: "W" },
} as const;


export type MetricKey = keyof typeof METRIC_CONFIG;

export type MetricRow = ApiRideMetrics[number];

export type HRRRow = ApiRideHRR[number];

export type PowerCurveData = ApiPowerCurve[number];

export type MatchRow = ApiRideMatches[number];

export type WeightData = ApiWeightHistory[number];

export type ReferenceLevel = ApiReferenceLevels[number];

export enum LocationId {
    Segments = 1,
    Rides = 2,
    SegmentEfforts = 3,
}

export interface ClusterInfo{
    clusterindex?: number;
}

export type RideDataWithTags = RideData & Tagable;
export type SegmentDataWithTags = SegmentData & Tagable;
export type SegmentEffortWithTags = SegmentEffort & Tagable;
export type RideDataWithTagsClusters = RideData & Tagable & ClusterInfo;
export type SegmentEffortByDOWWithTags = SegmentEffortByDOW & Tagable;
export type SegmentEffortByMonthWithTags = SegmentEffortByMonth & Tagable;

export type FormatDateParams = {
    date?: string; // YYYY-MM-DD format
    year?: number;
    month?: number; // 1-12, with 0 meaning All months
    dow?: number; // 0 = Sunday, 6 = Saturday, 7 = All days of week
    dom?: number; // 1-31
    cluster?: CentroidDefinition;
    years?: number[];
    start_date?: string;
    end_date?: string;
    similar_to_rideid?: number;
    similareffort_to_rideid?: number;
    trainer?: boolean; // true for trainer rides, false for outdoor rides
};

export type CumulativeData = ApiCumulativeData[number];

export enum ZoneType {
    HR = "HR",
    Power = "Power",
    Cadence = "Cadence",
}

export type Streak_1_Day = ApiOneDayStreaks[number];

export type Streak_7_Day = ApiSevenDayStreaks[number];

export type Milestone_10K = ApiMilestones[number];

export type Centuries = ApiCenturies[number];

export type Setting = ApiUserSettings[number];

export interface GroupedSetting {
  property: string;
  date: string;
  value: string;
  all: Setting[];
}

export type Bike = ApiBikes[number];

export type Goal = ApiGoals[number];

export type IndoorOutdoorData = ApiIndoorOutdoorData[number];
