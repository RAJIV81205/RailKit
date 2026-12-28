/**
 * Configure the SDK with your API key before using any other function.
 * The backend URL is managed by the package - you only need your API key.
 *
 * @param apiKey - API key from the RailKit dashboard
 * @example
 * configure('your-api-key-here');
 */
export function configure(
  apiKey: string,
  options?: {
    /** Use the v1/v2 proxy on https://railkit.in only. Defaults to false. */
    sameOrigin?: boolean;
  },
): void;

/**
 * Check the PNR status for a given 10-digit PNR number.
 *
 * @param pnr - 10-digit PNR number
 * @example
 * const result = await checkPNRStatus('1234567890');
 *
 */
export function checkPNRStatus(pnr: string): Promise<any>;

/**
 * Get detailed information and route for a given 5-digit train number.
 *
 * @param trainNumber - 5-digit train number
 * @example
 * const result = await getTrainInfo('12301');
 *
 */
export function getTrainInfo(trainNumber: string): Promise<any>;

/**
 * Get live running status with ordered stoppage and intermediate-station timeline,
 * route/progress metrics, Hindi names when supplied, and coach composition metadata.
 * Stoppage timeline points include scheduled/actual arrivals and departures with delays;
 * intermediate points include scheduled arrival/departure only. Coach metadata includes
 * id, operatedBy, coachType, coachNo, manufacturedIn, coachClass, and variant.
 * @param trainNumber - 5-digit train number
 * @param date - Required journey date in DD-MM-YYYY format, from today through five days ago (IST)
 *
 * @example
 * const result = await trackTrain('12301', '15-04-2025');
 *
 */
export function trackTrain(trainNumber: string, date: string): Promise<any>;

/**
 * Get live running status using the v2 WIMT-backed tracker.
 * The date is required and must be from today through five days ago.
 *
 * @param trainNumber - Exactly 5 numeric digits
 * @param date - Journey date in DD-MM-YYYY or YYYY-MM-DD format
 *
 * @example
 * const result = await trackTrainV2('12301', '15-04-2025');
 */
export function trackTrainV2(trainNumber: string, date: string): Promise<any>;

/**
 * Get the completed journey history of a train for a specific journey date.
 * Returns the persisted TrainHistory record once the train has reached its
 * destination, including the full station-by-station timeline, per-stop delays,
 * and the final coach position.
 *
 * @param trainNumber - 5-digit train number
 * @param journeyDate - Journey date in DD-MM-YYYY format
 *
 * @example
 * const result = await getTrainHistory('12301', '15-04-2025');
 */
export function getTrainHistory(
  trainNumber: string,
  journeyDate: string,
): Promise<any>;

/** Get current running-train positions and snapshot freshness. */
export function getLiveTrainMap(): Promise<any>;

/** Get station delay averages from completed runs in the last three months. */
export function getTrainDelays(trainNumber: string): Promise<any>;

/**
 * Get the list of upcoming trains at a station.
 * @param stationCode - Station code (e.g., 'NDLS' for New Delhi)
 * @param hours - Time window in hours: 2, 4, or 8 (default 2)
 *
 * @example
 * const result = await liveAtStation('NDLS', 2);
 */
export function liveAtStation(
  stationCode: string,
  hours?: 2 | 4 | 8,
): Promise<any>;

/**
 * Search for all direct trains between two stations.
 * @param fromStnCode - Source station code
 * @param toStnCode - Destination station code
 * @param date - Journey date in DD-MM-YYYY format (optional)
 *
 * @example
 * const result = await searchTrainBetweenStations('NDLS', 'BCT', '15-04-2025');
 */
export function searchTrainBetweenStations(
  fromStnCode: string,
  toStnCode: string,
  date?: string,
): Promise<any>;

/**
 * V1 checks one travel class and returns availability by date plus a fare breakdown.
 * @param trainNo - 5-digit train number
 * @param fromStnCode - Source station code
 * @param toStnCode - Destination station code
 * @param date - Journey date in DD-MM-YYYY format
 * @param coach - '2S' | 'SL' | '3A' | '3E' | '2A' | '1A' | 'CC' | 'EC'
 * @param quota - 'GN' | 'LD' | 'SS' | 'TQ'
 *
 * @example
 * const result = await getAvailability('12301', 'NDLS', 'HWH', '15-04-2025', '3A', 'GN');
 *
 */
export function getAvailability(
  trainNo: string,
  fromStnCode: string,
  toStnCode: string,
  date: string,
  coach: string,
  quota: string,
): Promise<any>;

/** V2 checks all bookable classes for one DD-MM-YYYY journey date. Omit coach. */
export function getAvailabilityV2(
  trainNo: string,
  fromStnCode: string,
  toStnCode: string,
  date: string,
  quota: string,
): Promise<
  (
    | { success: false; error: string }
    | {
        success: true;
        data: {
          trainNo: string;
          trainName: string;
          from: string;
          to: string;
          date: string;
          quota: string;
          availability: Array<{
            travelClass: string;
            status: "AVAILABLE" | "RAC" | "WAITLIST";
            rawStatus: string;
            availabilityText: string;
            totalFare: number | null;
            prediction: string | null;
            predictionPercentage: number | null;
            canBook: true;
          }>;
        };
      }
  ) & { readonly statusCode?: number }
>;

/**
 * Get the fare breakdown for a train journey.
 * Returns baseFare, reservation, superfast, catering, GST, dynamicFare and totalFare.
 *
 * @param trainNo - 5-digit train number
 * @param fromStnCode - Source station code
 * @param toStnCode - Destination station code
 * @param date - Journey date in DD-MM-YYYY format
 * @param travelClass - '1A' | '2A' | '3A' | '3E' | 'CC' | 'EC' | 'EA' | 'FC' | 'SL' | '2S' | 'VS' | 'CH' | 'HS' | 'VC' | 'VA'
 * @param quota       - 'GN' | 'TQ' | 'LD' | 'DF' | 'FT' | 'LB' | 'PT' | 'YU' | 'DP' | 'HP' | 'PH' | 'SS'
 *
 * @example
 * const result = await fareLookup('12313', 'ASN', 'NDLS', '06-06-2026', '3A', 'GN');
 */
export function fareLookup(
  trainNo: string,
  fromStnCode: string,
  toStnCode: string,
  date: string,
  travelClass: string,
  quota: string,
): Promise<any>;

/**
 * Get all fully and partially cancelled trains.
 *
 * @example
 * const result = await cancelList();
 */
export function cancelList(): Promise<any>;

/**
 * Resolve a station code to its name and coordinates.
 * @param stationCode - Station code of 1-5 letters or digits
 */
export function stationByCode(stationCode: string): Promise<any>;

/** Normalized station amenities returned by stationAmenities(). */
export interface StationAmenities {
  stationCategory: string;
  platforms: string;
  dailyPassengerCount: number;
  footOverBridgeCount: number;
  subwayCount: number;
  atmCount: number;
  toiletCount: number;
  retiringRoomCount: number;
  waitingRoomSeatCount: number;
  seatingCapacity: number;
  escalatorCount: number;
  wheelchairAvailable: boolean | null;
  enquiryOfficeCount: number;
  bookingWindowCount: number;
  concourseArea: number;
  foodPlazaAvailable: boolean | null;
  electronicTrainDisplayAvailable: boolean | null;
  fanCount: number;
  liftCount: number;
  waterFacilityCount: number;
  parkingAvailable: boolean | null;
  entryCount: number;
  exitCount: number;
  passengerReservationWindowAvailable: boolean | null;
  cashCoinSmartCardTicketVendingMachineAvailable: boolean | null;
}

export type StationAmenitiesResult =
  | { success: true; data: StationAmenities; statusCode?: number }
  | { success: false; error: string; statusCode?: number };

/**
 * Get normalized station facilities and amenities.
 * @param stationCode - Station code of 1-5 letters or digits
 */
export function stationAmenities(
  stationCode: string,
): Promise<StationAmenitiesResult>;

/**
 * Find up to 10 stations matching a partial name.
 * @param name - Partial station name, at least 2 characters
 */
export function stationsByName(name: string): Promise<any>;

/** Station metadata in a station path. */
export interface StationRouteStation {
  code: string;
  name: string;
  lat: number | null;
  lon: number | null;
}

/** Ordered station path through the rail network. */
export interface StationRoute {
  rank: number;
  distanceKm: number;
  stationCount: number;
  intermediateStationCount: number;
  estimated?: boolean;
  stations: StationRouteStation[];
}

/**
 * Find station paths between two station codes. Paths do not imply direct train service.
 */
export function stationRoutes(
  fromCode: string,
  toCode: string,
): Promise<
  | {
      success: true;
      data: {
        from: StationRouteStation;
        to: StationRouteStation;
        routes: StationRoute[];
        note: string;
      };
      statusCode?: number;
    }
  | { success: false; error: string; statusCode?: number }
>;

/**
 * Find up to 10 trains by a 2-5 digit train-number prefix.
 * @param trainNumber - 2-5 numeric digits
 */
export function trainByNumber(trainNumber: string): Promise<any>;

/**
 * Find up to 10 trains matching a partial name.
 * @param name - Partial train name, at least 2 characters
 */
export function trainsByName(name: string): Promise<any>;

/**
 * Get the complete station timetable.
 * Omit date for all trains; supplied date must be DD-MM-YYYY and today,
 * yesterday, or tomorrow.
 * @param stationCode - Station code of 1-5 letters or digits
 * @param date - Optional date in DD-MM-YYYY format
 */
export function trainTimetableAtStation(
  stationCode: string,
  date?: string,
): Promise<any>;

// Bus APIs (Scale plan, SDK 6.3+). Dates use DD-MM-YYYY and times use IST.
export type BusId = string | number;
export type BusLocationType = "CITY" | "AREA";
export interface BusLocation {
  id: number;
  name: string;
  locationType: BusLocationType;
  countryCode: string | null;
  region: string | null;
  parentId: number | null;
  parentName: string | null;
  locationName: string;
}
export interface BusFailure {
  success: false;
  error: string;
  readonly statusCode?: number;
  field?: "from" | "to";
  suggestions?: BusLocation[];
  limit?: number;
  usage?: number;
  nextResetDate?: string | null;
}
export type BusResult<T> =
  | ({ success: true; readonly statusCode: number } & T)
  | BusFailure;
export interface BusLocationOptions {
  type?: BusLocationType | "ALL";
  limit?: number;
}
export interface BusSearchOptions {
  limit?: number;
  offset?: number;
}
export interface BusSchedule {
  departureDate: string | null;
  departureTime: string | null;
  arrivalDate: string | null;
  arrivalTime: string | null;
}
export interface BusCancellationPolicy {
  available: boolean;
  partialCancellationAllowed: boolean | null;
  basis: "per_seat";
  feeBasis: "seat_fare";
  summary: string | null;
  rules: Array<{
    index: number;
    window: {
      type: "anytime" | "within" | "between" | "more_than";
      minHoursBeforeDeparture: number;
      maxHoursBeforeDeparture: number | null;
      label: string;
    };
    refundPercent: number;
    cancellationFee: {
      percent: number;
      fixedAmountPerSeat: number;
      currency: "INR";
    };
  }>;
}
export interface Bus extends BusSchedule {
  routeId: BusId | null;
  operatorId: BusId | null;
  serviceId: BusId | null;
  operator: string | null;
  serviceName: string | null;
  busType: string | null;
  durationMinutes: number | null;
  boardingPoint: {
    id: BusId | null;
    name: string;
    firstDate: string | null;
    firstTime: string | null;
  } | null;
  droppingPoint: { id: BusId | null; name: string } | null;
  fare: { min: number; max: number; options: number[] } | null;
  seats: Record<
    "available" | "window" | "single" | "total" | "maxPerTransaction",
    number | null
  >;
  flags: Record<
    | "airConditioned"
    | "seater"
    | "sleeper"
    | "liveTracking"
    | "mTicket"
    | "seatLayoutAvailable",
    boolean | null
  >;
  rating: number | null;
  reviewCount: number | null;
  amenities: string[];
  cancellationPolicy: BusCancellationPolicy;
  detailsUrl: string | null;
  locationMatch: { exact: boolean | null } | null;
}
export interface BusLayoutItem {
  id: BusId | null;
  deck: "lower" | "upper" | number | null;
  position: Record<"x" | "y" | "width" | "height", number | null>;
}
export interface BusSeat extends BusLayoutItem {
  seatType: string | null;
  status: "available" | "sold" | "unknown";
  reservation: string | null;
  fare: number | null;
}
export interface BusStop {
  id: BusId | null;
  name: string | null;
  date: string | null;
  time: string | null;
  address: string | null;
  landmark: string | null;
}
export interface BusDetails {
  trip: BusSchedule & {
    routeId: number;
    operatorId: number;
    serviceId: BusId | null;
    sourceId: number;
    destinationId: number;
    source: string | null;
    destination: string | null;
    date: string;
    operator: string | null;
    currency: string;
    busType: string | null;
    distanceKm: number | null;
    durationMinutes: number | null;
    routeStops: string[];
    routeNotes: string | null;
    isRtc: boolean | null;
    cancellationPolicy: BusCancellationPolicy;
  };
  services: Array<
    BusSchedule & {
      date: string | null;
      busType: string | null;
      category: Record<string, boolean> | null;
      seatCounts: Record<"total" | "available" | "sold" | "unknown", number>;
      seats: BusSeat[];
      layoutMarkers: BusLayoutItem[];
    }
  >;
  boardingPoints: BusStop[];
  droppingPoints: BusStop[];
  bookingUrl: string;
}
export type BusLocationResult = BusResult<{
  data: { query: string; count: number; locations: BusLocation[] };
}>;
export type BusSearchResult = BusResult<{
  timeZone: "Asia/Kolkata";
  query: Required<BusSearchOptions> & {
    sort: number;
    sortOrder: number;
    groupId: number;
    sectionId: number;
    fromCity: number;
    toCity: number;
    effectiveDestinationId: number;
    date: string;
  };
  totalCount: number;
  buses: Bus[];
  nearbyGroups: Array<{
    sectionId: number;
    sourceName: string | null;
    destinationName: string | null;
    totalCount: number;
    buses: Bus[];
  }>;
  fallback?: {
    requestedDestinationId: number;
    effectiveDestinationId: number;
    destinationName: string;
  };
  groupLoadErrors?: Array<{
    operatorId: number;
    name: string | null;
    error: string;
  }>;
}>;
export type BusDetailsResult = BusResult<{
  timeZone: "Asia/Kolkata";
  data: BusDetails;
}>;
/** Scale only. Autocomplete city and area names. Check suggestions on failure. */
export function searchBusLocations(
  name: string,
  options?: BusLocationOptions,
): Promise<BusLocationResult>;
/**  Supply two names or two numeric IDs and DD-MM-YYYY. */
export function searchBuses(
  from: BusId,
  to: BusId,
  date: string,
  options?: BusSearchOptions,
): Promise<BusSearchResult>;
/** Use the route ID and numeric location IDs from Bus Search. */
export function getBusDetails(
  routeId: BusId,
  from: BusId,
  to: BusId,
  date: string,
): Promise<BusDetailsResult>;
