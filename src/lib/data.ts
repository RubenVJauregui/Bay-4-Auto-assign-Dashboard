/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-15T02:22:34.992678Z (2026-12-14 06:22:34 PM PT).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Surfaces: /wms/wms-location/search-by-paging (one `name` query per door, all 23 DOCKs);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (NEW /
 *   IN_PROGRESS / EXCEPTION, paged facility-wide then filtered to the 23 DOCK location ids);
 *   /wms-bam/entry-ticket/search-by-paging (status "Window Checked In", paged in full - all
 *   46770 rows reported, 46769 unique tickets collected, of which 3045 belong to the 23
 *   Bay-4 doors); /wms-bam/appointment/search-by-paging (appointmentTimePeriod 2026-12-14 PT,
 *   plus 2026-12-11, 2026-12-12, 2026-12-13 for context and 2026-12-15 for the forward-context
 *   note; receipt / load statuses read off each appointmentAction); /wms-bam/outbound/order/
 *   search-by-paging (PLANNED, GURUNANDA); closed-task sweep on both task endpoints via
 *   endTimeFrom / endTimeTo and endTimePeriod.
 *
 * TIMESTAMP SEMANTICS: with the `item-time-zone: America/Los_Angeles` header (what
 *   src/lib/wms-loader.ts sends) WISE returns FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Every timestamp below was normalised explicitly and is printed as PT - do NOT apply
 *   another zone shift.
 *
 * CONSISTENCY: the open-task set, the closed-task set and the entry-ticket scan were re-read as a
 *   single coherent snapshot. The ticket scan ran 2026-12-15T02:19:34.766068+00:00 -> 2026-12-15T02:22:34.992678Z; all door
 *   occupancy, durations and task counts below are computed against that one instant. A mid-pull
 *   drift was caught and corrected: RECEIVE TASK-5447246 (DOCK60) was still IN_PROGRESS at the
 *   first pass and closed at 2026-12-14 18:16:04 PT, so DOCK60 is reported as
 *   ticket-open / work-closed, not occupied, and the Bay-4 open-task total is 12, not 13.
 *
 * DEFINITIONS IN FORCE:
 *   DOOR OCCUPANCY - a door is OCCUPIED when an entry ticket whose OWN dock field is that door is
 *     still "Window Checked In" AND the work behind it is still open (NEW / IN_PROGRESS /
 *     EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an
 *     open task on the same door naming the ticket's entry id or carrying one of its receipt /
 *     load numbers. A ticket whose referencing tasks are all CLOSED / FORCE_CLOSED is "ticket
 *     open / work closed", NOT occupancy. The dock-master `dockStatus` flag is NOT used for the
 *     KPI because it is stale; disagreements are flagged as anomalies and the flag count is
 *     published separately as dockFlagOccupiedCount. Both readings are published, neither is
 *     substituted. AT THIS SNAPSHOT: 10 of 23 doors occupied (DOCK50, DOCK52, DOCK54, DOCK56, DOCK58, DOCK59, DOCK64, DOCK65, DOCK66, DOCK69). The flag
 *     reads OCCUPIED on 17 doors, 9 of which carry live work;
 *     8 flagged door(s) carry no live job and 1 live-occupied door(s) is not
 *     flagged OCCUPIED.
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (0 at this snapshot); Available = everything else, including doors whose flag still
 *     reads OCCUPIED with no live job (flagged anomaly rather than reported as occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 12 active =
 *     10 RECEIVE + 2 LOAD on 10 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry
 *     NO dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is
 *     displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time, measured as
 *     real elapsed time (each PT wall-clock stamp resolved with its own UTC offset before
 *     subtraction - see the DOCK69 note below).
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 10 of 23 = 43.5%
 *     (DOCK50, DOCK52, DOCK54, DOCK56, DOCK58, DOCK59, DOCK64, DOCK65, DOCK66, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 17 of 23 (0 doors at RESERVED).
 *   - Active Bay-4 tasks: 12 = 10 RECEIVE + 2 LOAD on 10 doors.
 *     GURUNANDA scope 10; ORG-585450 (KARAKA, LLC) 2.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 10 = DANIELA GONZALEZ 4, ARNULFO MUNGUIA 2, Fatima ponce 2, Jorge Antonio Franco 1, daira gonzalez 1.
 *   - Assignments by assignee, all customers: 12 = DANIELA GONZALEZ 4, ARNULFO MUNGUIA 3, Fatima ponce 2, Jorge Antonio Franco 1, daira gonzalez 1, julian rios 1.
 *   - Appointments 2026-12-14 PT (facility-wide): 144 rows, 3 excluded (2 CANCEL-led + 1 OUTBOUND
 *     appointment with no appointmentActions) -> 141 = 30 INBOUND + 111 OUTBOUND.
 *     A Monday; this pull lands at 2026-12-14 06:22:34 PM PT, so both
 *     schedule rates are in-progress figures, not results.
 *     GURUNANDA subset: 28 = 7 IN + 21 OUT.
 *   - % scheduled inbounds received: 7 of 30 = 23.3%
 *     (incl. IN_PROGRESS: 15 of 30 = 50.0%).
 *     Receipt status mix: {"IN_PROGRESS":8,"IMPORTED":7,"CLOSED":7,"FORCE_CLOSED":8}.
 *     8 receipts sit at FORCE_CLOSED, which is NOT part of the strict numerator status set
 *     (RECEIVED / CLOSED / TASK_COMPLETED) and is therefore disclosed rather than counted.
 *   - % scheduled outbounds loaded: 70 of 111 = 63.1% (load statuses
 *     {"SHIPPED":66,"LOADED":4,"NEW":39,"LOADING":1,"CANCELLED":1}; numerator = loads at SHIPPED or LOADED). The 112th scheduled OUTBOUND
 *     appointment (APPT-6048842, NZXT) carries no load object at all, so the denominator is the
 *     111 appointments that do.
 *   - GURUNANDA: inbounds received 0 of 7; outbounds loaded
 *     14 of 21 = 66.7%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 150.
 *   - Bay-4 tasks closed on 2026-12-14 PT: 20 (12 LOAD + 8 RECEIVE). The sweep used the
 *     server-side end-time filter on both task endpoints - endTimeFrom / endTimeTo on load-task and
 *     endTimePeriod on receive-task - so these closures are today's, on these 23 doors:
 *     LOAD TASK-5445265 (DOCK54, 08:51); LOAD TASK-5446693 (DOCK56, 09:30); LOAD TASK-5445734 (DOCK52, 09:33); LOAD TASK-5446675 (DOCK51, 09:45); LOAD TASK-5446600 (DOCK53, 09:49); LOAD TASK-5445095 (DOCK51, 10:53); LOAD TASK-5445706 (DOCK55, 11:15); LOAD TASK-5446924 (DOCK55, 12:12); LOAD TASK-5445709 (DOCK53, 13:28); LOAD TASK-5447090 (DOCK51, 13:58); LOAD TASK-5447158 (DOCK55, 14:23); LOAD TASK-5447269 (DOCK55, 16:05) | RECEIVE: RECEIVE TASK-5445794 (DOCK67, 08:20); RECEIVE TASK-5443625 (DOCK61, 08:56); RECEIVE TASK-5445838 (DOCK69, 09:25); RECEIVE TASK-5446598 (DOCK55, 15:00); RECEIVE TASK-5446733 (DOCK64, 15:16); RECEIVE TASK-5447273 (DOCK67, 16:38); RECEIVE TASK-5446754 (DOCK55, 16:58); RECEIVE TASK-5447246 (DOCK60, 18:16).
 *     NOTE: these two endpoints do NOT accept the same parameter - load-task ignores endTimePeriod
 *     and receive-task ignores endTimeFrom / endTimeTo - so each endpoint was queried with the
 *     filter it actually honours.
 *   - PULL TIMING: 2026-12-14 06:22:34 PM PT, so both schedule rates are in-progress figures.
 *     2026-12-11 PT (the last completed day that carried a scheduled OUTBOUND set) is published as
 *     priorOperatingDaySchedule for comparison: inbounds 10 of 29
 *     (34.5%), outbounds 102 of 109 (93.6%).
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped at 6,200 rows per task type); prior reconciliation figures carried
 *     forward, rederived: false.
 *   - The entry-ticket endpoint accepts no dock filter (dockId / dockIds / locationId /
 *     locationIds / dockName are all ignored and still return all 46770 rows), so the
 *     full "Window Checked In" population was paged and filtered client side on each ticket's
 *     own dock field. Offset paging drifts while new tickets are inserted, so 1 ticket
 *     was returned on two pages; the published set is the de-duplicated union.
 *
 * RE-DERIVED IN THIS PULL (2026-12-14 06:22:34 PM PT)
 *   - Every door's duration is recomputed from its own earliest live ticket window check-in -> this
 *     snapshot as REAL elapsed time (each PT wall-clock stamp resolved to its actual instant with
 *     its own UTC offset, then subtracted). No duration was incremented by an assumed interval.
 *     DOCK69 crosses the 2026-11-01 PT fall-back - its check-in is PDT while this snapshot is
 *     PST - so its true elapsed time is one hour more than a naive wall-clock subtraction.
 *     DOCK58 carries two live tickets (ET-1188647 from 2026-12-04 and ET-1193427 from
 *     2026-12-14); its duration is measured from the earlier one.
 *   - Movement since the 2026-12-14 06:04:26 PM PT snapshot: RECEIVE TASK-5447246 (DOCK60) closed
 *     at 18:16:04 PT, so live Bay-4 doors went 11 -> 10 and active tasks 13 -> 12.
 *     No other task closed and no other door changed occupancy.
 *   - "Guru live out / in assign to Arnulfo" filter re-verified: NOT a stored WISE task name (no WMS
 *     field carries YMS task names). It remains a documented OPERATIONAL filter - customer
 *     GURUNANDA (ORG-655875) + assignee ARNULFO MUNGUIA (userId 89), LOAD (live out) / RECEIVE
 *     (live in) at DOCK50-DOCK72 - and every count it produces is listed in namedTaskResolution.
 */

export type DoorStatus = "Occupied" | "Reserved" | "Available";

export interface DoorRecord {
  door: string;
  status: DoorStatus;
  assignee: string | null;
  customer: string | null;
  taskIds: string[];
  duration: string | null;
  anomaly: boolean;
}

export interface KpiMetric {
  label: string;
  value: string;
  numerator: number;
  denominator: number;
  percentage: number;
}

export interface AssigneeSummary {
  name: string;
  taskCount: number;
}

export interface MixMetric {
  label: string;
  count: number;
  total: number;
}

export interface TaskRecord {
  taskId: string;
  dns: string;
  customer: string;
  pieces: string;
  assignee: string;
  door: string;
}

export interface InYardEquipmentRecord {
  equipmentNo: string;
  entryTicket: string;
  checkInPdt: string;
  timeInYard: string;
  customer: string;
  equipmentType: "TRAILER";
}

export interface GrazaDispatchRun {
  runLabel: string;
  time: string;
  runInfo: {
    date: string;
    facility: string;
    customer: string;
    assignee: string;
    totalOrdersFound: number;
  };
  plans: {
    planId: string;
    taskId: string;
    status: string;
    method: string;
    skipPackingScan: boolean;
    orderCount: number;
  }[];
  labelNoteOrders: {
    dn: string;
    planId: string;
    status: string;
    note: string;
  }[];
  exceptions: {
    dn: string;
    reason: string;
    action: string;
  }[];
  summary: {
    totalPlans: number;
    totalTasks: number;
    exceptions: number;
    issues: string[];
  };
}

export interface GrazaCombinedDispatchData {
  combinedSummary: {
    totalOrdersCovered: number;
    coveragePct: number;
    totalPlans: number;
    wavePlans: number;
    batchPlans: number;
    labelNotePlans: number;
    released: number;
    inProgress: number;
    failures: number;
    stuckPlans: number;
    unassignedTasks: number;
    exceptions: number;
  };
  runs: GrazaDispatchRun[];
}

export const TOTAL_DOORS = 23;

export const snapshotAsOf = {
  utc: "2026-12-15T02:22:34.992678Z",
  localPT: "2026-12-14 06:22:34 PM PT",
  dayPT: "2026-12-14",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 150;
export const plannedGurunandaOrderCountRederived = true;


// Door Utilisation - all 23 doors. Occupied 10 - Reserved 0 - Available 13 - clear 0.
// The 3034 "Window Checked In" tickets sitting on these doors carry no live work behind them
// (every non-occupied door carries only ticket-open/work-closed tickets). Durations run
// from each occupied door's earliest live ticket window check-in to the snapshot; doors without
// live occupancy carry no duration. "N stale tickets" counts this door's "Window Checked In"
// tickets whose work is already closed; the door's live ticket(s) are counted separately.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Occupied", assignee: "Fatima ponce RECEIVE IN_PROGRESS + daira gonzalez RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5446931", "TASK-5090739"],
    duration: "7h 25m occupied (entry ET-1193131 window check-in 2026-12-14 10:56 PT - dock OCCUPIED, space OCCUPIED - 2 open task(s): TASK-5446931 Fatima ponce RECEIVE IN_PROGRESS; TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - 174 stale tickets - masterEntryId is a checked-in ticket on this door - ANOMALY: TASK-5090739 is open work with no checked-in ticket of its own)",
    anomaly: true },
  { door: "DOCK51", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 172 stale tickets - masterEntryId is not among the currently checked-in tickets",
    anomaly: false },
  { door: "DOCK52", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447254"],
    duration: "3h 9m occupied (entry ET-1193372 window check-in 2026-12-14 15:13 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447254 ARNULFO MUNGUIA LOAD IN_PROGRESS - 216 stale tickets - masterEntryId is a checked-in ticket on this door",
    anomaly: false },
  { door: "DOCK53", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 211 stale tickets - masterEntryId is not among the currently checked-in tickets",
    anomaly: false },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447042"],
    duration: "6h 30m occupied (entry ET-1193169 window check-in 2026-12-14 11:52 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5447042 ARNULFO MUNGUIA LOAD IN_PROGRESS - 238 stale tickets - masterEntryId is a checked-in ticket on this door",
    anomaly: false },
  { door: "DOCK55", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 244 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK56", status: "Occupied", assignee: "Fatima ponce RECEIVE NEW", customer: "GURUNANDA, LLC", taskIds: ["TASK-5446938"],
    duration: "7h 24m occupied (entry ET-1193133 window check-in 2026-12-14 10:58 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5446938 Fatima ponce RECEIVE NEW - 218 stale tickets - masterEntryId is not among the currently checked-in tickets",
    anomaly: false },
  { door: "DOCK57", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 186 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA RECEIVE IN_PROGRESS + DANIELA GONZALEZ RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC + KARAKA, LLC", taskIds: ["TASK-5438792", "TASK-5447284"],
    duration: "10d 9h 37m occupied (entries ET-1188647 window check-in 2026-12-04 08:45 PT, ET-1193427 window check-in 2026-12-14 15:57 PT - dock OCCUPIED, space OCCUPIED - 2 open task(s): TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS; TASK-5447284 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 141 stale tickets - masterEntryId is a checked-in ticket on this door - ANOMALY: 2 live tickets on one door",
    anomaly: true },
  { door: "DOCK59", status: "Occupied", assignee: "DANIELA GONZALEZ RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447382"],
    duration: "0h 26m occupied (entry ET-1193468 window check-in 2026-12-14 17:55 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447382 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 99 stale tickets - masterEntryId is a checked-in ticket on this door",
    anomaly: false },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 125 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 90 stale tickets - masterEntryId is not among the currently checked-in tickets",
    anomaly: false },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 98 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK64", status: "Occupied", assignee: "DANIELA GONZALEZ RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447378"],
    duration: "1h 3m occupied (entry ET-1193460 window check-in 2026-12-14 17:19 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447378 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 105 stale tickets - masterEntryId is a checked-in ticket on this door",
    anomaly: false },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios RECEIVE IN_PROGRESS", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "20d 8h 45m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5429183 julian rios RECEIVE IN_PROGRESS - 119 stale tickets - masterEntryId is not among the currently checked-in tickets",
    anomaly: false },
  { door: "DOCK66", status: "Occupied", assignee: "DANIELA GONZALEZ RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447247"],
    duration: "3h 17m occupied (entry ET-1193361 window check-in 2026-12-14 15:04 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447247 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 101 stale tickets - masterEntryId is a checked-in ticket on this door",
    anomaly: false },
  { door: "DOCK67", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 106 stale tickets - masterEntryId is not among the currently checked-in tickets",
    anomaly: false },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 84 stale tickets - masterEntryId is not among the currently checked-in tickets",
    anomaly: false },
  { door: "DOCK69", status: "Occupied", assignee: "Jorge Antonio Franco RECEIVE NEW", customer: "GURUNANDA, LLC", taskIds: ["TASK-5381972"],
    duration: "75d 8h 35m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT - dock AVAILABLE, space EMPTY - 1 open task(s): TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 70 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK70", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 63 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK71", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 44 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK72", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 31 stale tickets - masterEntryId is not among the currently checked-in tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

export const kpiMetrics: KpiMetric[] = [
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 43.5 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 43.5 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 56.5 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 47.8 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 17; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 0; // `dockStatus` = RESERVED, flag only
export const dockFlagMatchingLive = 9; // flagged OCCUPIED and live: DOCK50, DOCK52, DOCK54, DOCK56, DOCK58, DOCK59, DOCK64, DOCK65, DOCK66
export const doorsOccupiedLive = 10;
// Every non-occupied door (23 - 10 = 13) carries only tickets whose work is already closed.
export const doorsTicketOpenWorkClosed = 13;
export const doorsOpenTaskNoTicket = 1; // DOCK50
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 12 total = 10 RECEIVE + 2 LOAD on 10 doors
// (DOCK50, DOCK52, DOCK54, DOCK56, DOCK58, DOCK59, DOCK64, DOCK65, DOCK66, DOCK69). GURUNANDA scope 10; ORG-585450 (KARAKA, LLC) 2.
export const bay4AllCustomerActiveTaskCount = 12;
export const bay4AllCustomerActiveReceiveCount = 10;
export const bay4AllCustomerActiveLoadCount = 2;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 10. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "DANIELA GONZALEZ", taskCount: 4 },
  { name: "ARNULFO MUNGUIA", taskCount: 2 },
  { name: "Fatima ponce", taskCount: 2 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 12 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "DANIELA GONZALEZ", taskCount: 4 },
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "Fatima ponce", taskCount: 2 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "julian rios", taskCount: 1 },
];

// All-time assignment counts - preserved from the prior baseline (Jul 13 2026). NOT re-pulled by
// this refresh (all-time closed-task history is outside the reachable paging window); carried
// forward unchanged rather than estimated.
export const allTimeAssigneeSummaries: AssigneeSummary[] = [
  { name: "Arnulfo Munguia (89)", taskCount: 110 },
  { name: "Daniel Beltran", taskCount: 90 },
  { name: "Caren Cubides", taskCount: 3 },
  { name: "Daniela Gonzalez", taskCount: 1 },
  { name: "Fatima Ponce", taskCount: 1 },
  { name: "Nanci Viviana Rosas", taskCount: 1 },
  { name: "Rufino Mungia", taskCount: 1 },
];

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-14 PT: 30 inbound : 111 outbound
// of 141 appointments that are NOT excluded (144 rows pulled, 2 CANCEL-led + 1 OUTBOUND
// appointment with no appointmentActions removed). Appointment-level and
// facility-wide by necessity - appointments carry no dock/bay field, so no Bay-4-scoped version
// exists. Labels stay exactly "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 111, total: 141 },
  { label: "Inbound", count: 30, total: 141 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 21, total: 28 },
  { label: "Inbound", count: 7, total: 28 },
];

// Surrounding days, re-read by this pull (excluded rows removed).
export const appointmentDayContext = {
  dayPT: "2026-12-14",
  day: { inbound: 30, outbound: 111, total: 141 },
  carriedForward: {
    "2026-12-13": { inbound: 1, outbound: 0, total: 1 },
    "2026-12-12": { inbound: 3, outbound: 0, total: 3 },
  },
  note: "2026-12-13 (1 row) and 2026-12-12 (3 rows) were re-read by this pull, not carried forward. 2026-12-14 PT is a Monday and the pull lands at 2026-12-14 06:22:34 PM PT, so the outbound side of the day is still partly ahead of the shift: 30 inbound and 111 outbound appointments are booked, of which 70 loads are already SHIPPED or LOADED and 7 of the 30 scheduled receipts has reached RECEIVED / CLOSED / TASK_COMPLETED. The weekend carried no OUTBOUND appointments at all (0 on 2026-12-12 and 0 on 2026-12-13), which is why no weekend outbound rate exists; 2026-12-15 was read for forward context (99 rows = 18 IN + 81 OUT) and is not used for any rate on this page.",
} as const;

// Mix of the 12 ACTIVE Bay-4 tasks (door-scoped, physical): 2 LOAD (outbound) + 10 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 2, total: 12 },
  { label: "Inbound", count: 10, total: 12 },
];

// Schedule Data - facility-wide, 2026-12-14 PT. Denominators are the day's appointment counts
// (excluded rows removed), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 30 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is 30, so the rate is computed and published as 7 of 30.";
export const outboundScheduleAvailable = true; // 111 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 30;
export const scheduledInboundReceived = 7;
export const scheduledOutboundOrders = 111;
export const scheduledOutboundLoaded = 70;
export const pctScheduledInboundReceived = 23.3;
// 70 of 111: the numerator counts loads at SHIPPED or LOADED; the other
// 41 of the day's 111 load objects sit at {"SHIPPED":66,"LOADED":4,"NEW":39,"LOADING":1,"CANCELLED":1}. This is an in-progress figure
// for 2026-12-14 PT (2026-12-14 06:22:34 PM PT), not a result for the day. The last completed day that carried an
// outbound set (2026-12-11) is published separately in priorOperatingDaySchedule and is never
// substituted into today's KPI.
export const pctScheduledOutboundLoaded = 63.1;
// Receipts at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 15;
export const pctScheduledInboundReceivedIncludingInProgress = 50.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 7;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 21;
export const gurunandaScheduledOutboundLoaded = 14;
export const pctGurunandaScheduledOutboundLoaded = 66.7;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-13 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate. A Sunday: 1 inbound appointment carrying
// exactly one receipt, still {"IMPORTED":1}, so the strict inbound rate is 0 of 1 = 0.0%; and ZERO scheduled
// outbound appointments, so pctOutboundLoaded has no denominator and is published as null rather
// than as a 0% result. 2026-12-11 (the last completed day that carried a scheduled outbound set)
// is in priorOperatingDaySchedule and is never merged into this object.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-13",
  inboundOrders: 1,
  inboundReceived: 0,
  pctInboundReceived: 0.0,
  inboundStatusBreakdown: {"IMPORTED":1},
  outboundOrders: 0,
  outboundLoaded: 0,
  pctOutboundLoaded: null,
  note: "re-read on 2026-12-14 06:22:34 PM PT - inbound 0 of 1 = 0.0% strict (0 of 1 = 0.0% including IN_PROGRESS); the day's single inbound appointment still carries one receipt at IMPORTED, i.e. the scheduled inbound truck was never received; outbound 0 of 0 - the day carried no scheduled OUTBOUND appointment at all, so no outbound rate is published for it",
} as const;
export const lastBookedDayScheduleRederived = true;

// Last completed operating day that actually carried a scheduled OUTBOUND set (2026-12-11 PT) -
// re-read by this pull, kept in its own object so the 93.6% outbound figure can never be read as
// today's or as last night's result. The strict inbound count is 10 of 29: the 29 inbound
// appointments carry {"IN_PROGRESS":13,"IMPORTED":6,"CLOSED":10}. The outbound side is
// 102 of 109 loads at SHIPPED or LOADED ({"SHIPPED":85,"LOADED":17,"CANCELLED":1,"NEW":6}).
export const priorOperatingDaySchedule = {
  dayPT: "2026-12-11",
  inboundOrders: 29,
  inboundReceived: 10,
  pctInboundReceived: 34.5,
  inboundStatusBreakdown: {"IN_PROGRESS":13,"IMPORTED":6,"CLOSED":10},
  outboundOrders: 109,
  outboundLoaded: 102,
  pctOutboundLoaded: 93.6,
  note: "re-read on 2026-12-14 06:22:34 PM PT; inbound 10 of 29 = 34.5% strict (23 of 29 = 79.3% including IN_PROGRESS), outbound 102 of 109 = 93.6%. Receipts and loads are live WMS records and keep moving after the appointment day closes, so this day is expected to differ from the reading taken on 2026-12-14. The filter and the status sets are unchanged",
} as const;
export const priorOperatingDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 2026-12-14 PT carries 111 scheduled OUTBOUND appointments facility-wide, so the loaded rate is computed and published as 70 of 111 = 63.1% (numerator = loads at SHIPPED or LOADED). It is an in-progress figure at 2026-12-14 06:22:34 PM PT, not a result for the day.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 30 inbound appointments' receipts: {"IN_PROGRESS":8,"IMPORTED":7,"CLOSED":7,"FORCE_CLOSED":8}.
// Load status mix across the 111 outbound loads: {"SHIPPED":66,"LOADED":4,"NEW":39,"LOADING":1,"CANCELLED":1}.
export const facilityWideReceiptsCreated = 30; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 7; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 111; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 70; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-14T00:00:00", "2026-12-14T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 144, inbound: 30, outbound: 111, cancelLed: 2, noAppointmentActions: 1 },
  // status mixes below are the published (excluded rows removed) set
  statusBreakdown: {
    inbound: {"IN_PROGRESS":8,"IMPORTED":7,"CLOSED":7,"FORCE_CLOSED":8},
    outbound: {"SHIPPED":66,"LOADED":4,"NEW":39,"LOADING":1,"CANCELLED":1},
  },
  gurunanda: { appointments: 28, inbound: 7, outbound: 21 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks. 9 LOAD tasks started and
// 7 closed today; 10 RECEIVE tasks started today and 5 have
// closed. Both sides carry a real denominator at this snapshot.
const loadStartedToday = 9;
const loadStartedTodayClosed = 7;
const receiveStartedToday = 10;
const receiveStartedTodayClosed = 5;
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: true,
  load: {
    startedToday: loadStartedToday,
    closed: loadStartedTodayClosed,
    inProgress: loadStartedToday - loadStartedTodayClosed,
    pctClosed: loadStartedToday ? Math.round((loadStartedTodayClosed / loadStartedToday) * 1000) / 10 : null,
  },
  receive: {
    published: true,
    startedToday: receiveStartedToday,
    closed: receiveStartedTodayClosed,
    inProgress: receiveStartedToday - receiveStartedTodayClosed,
    pctClosed: receiveStartedToday ? Math.round((receiveStartedTodayClosed / receiveStartedToday) * 1000) / 10 : null,
    reason: "10 receive tasks started on 2026-12-14 PT and 5 had closed by this snapshot (5 still live), so the rate is a live in-progress reading, not a day result",
  },
  reason: "2026-12-14 PT is a working Monday: 9 LOAD and 10 RECEIVE tasks have started on these 23 doors by 2026-12-14 06:22:34 PM PT; 7 of the LOADs and 5 of the RECEIVEs have closed, so both rates are published with real denominators",
};

// Closed GURUNANDA tasks at Bay-4 docks, ALL TIME. NOT re-derived by this pull (the reachable
// closed-task window is capped at 6,200 rows per task type), so these remain the prior
// reconciliation figures.
export const closedGurunandaAtBay4AllTime = { load: 3219, receive: 739 };
export const closedGurunandaAtBay4Rederived = false;

// Assigned Activity - the task named "Guru live out / in assign to Arnulfo" / Bay 4. The phrase is
// NOT a stored WISE task name; it is resolved here as an explicit operational filter and every
// count it produces is listed, so the interpretation can be audited:
//   customer = GURUNANDA, LLC (ORG-655875) AND assignee = ARNULFO MUNGUIA (userId 89)
//   AND door in DOCK50-DOCK72, split LOAD (live out) / RECEIVE (live in).
export const namedTaskResolution = {
  taskName: "Guru live out / in assign to Arnulfo",
  storedWiseField: false,
  resolutionMethod: "operational filter (customer GURUNANDA + assignee ARNULFO MUNGUIA + Bay-4 doors), not a stored task name",
  liveOut: 2,
  liveIn: 0,
  liveOutTaskIds: ["TASK-5447254", "TASK-5447042"],
  liveInTaskIds: [],
  closedToday: 8,
  closedTodayOut: 8,
  closedTodayIn: 0,
  closedTodayTaskIds: ["TASK-5445265", "TASK-5445734", "TASK-5446675", "TASK-5445095", "TASK-5445706", "TASK-5446924", "TASK-5445709", "TASK-5447090"],
  transactionsToday: 10,
  arnulfoLiveBay4Tasks: 3,
  arnulfoLiveBay4Gurunanda: 2,
  arnulfoLiveBay4OtherCustomers: 1,
  gurunandaLiveBay4Load: 2,
  gurunandaLiveBay4Receive: 8,
  gurunandaLiveBay4Total: 10,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's 1 other live Bay-4 task(s) (TASK-5438792 DOCK58 ORG-585450) sit outside the GURUNANDA scope. 8 GURUNANDA LOAD task(s) assigned to Arnulfo closed on 2026-12-14 PT before this snapshot (TASK-5445265 DOCK54 08:51; TASK-5445734 DOCK52 09:33; TASK-5446675 DOCK51 09:45; TASK-5445095 DOCK51 10:53; TASK-5445706 DOCK55 11:15; TASK-5446924 DOCK55 12:12; TASK-5445709 DOCK53 13:28; TASK-5447090 DOCK51 13:58), and 3 other-customer task(s) assigned to Arnulfo also closed today, so the named filter's transaction count for the day is 2 live out + 0 live in + 8 closed out + 0 closed in = 10.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (10 of 10). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 12 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-14 06:22:34 PM PT: 2 LOAD + 10
// RECEIVE (10 GURUNANDA + 2 other customer). Anomalies on these rows are kept in place and flagged,
// never dropped or reassigned.
export const assignments: TaskRecord[] = [
  { taskId: "TASK-5090739", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5090739 - daira gonzalez (assigneeUserId 1948070158297014492) - IN_PROGRESS - RECEIVE - start 2025-10-21 13:21 - receipt(s): RN-5002143 - customer ORG-655875 - door DOCK50",
    assignee: "daira gonzalez", door: "DOCK50" },
  { taskId: "TASK-5381972", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5381972 - Jorge Antonio Franco (assigneeUserId 2060441422549078018) - NEW - RECEIVE - start no startTime - receipt(s): RN-5010583 - customer ORG-655875 - door DOCK69",
    assignee: "Jorge Antonio Franco", door: "DOCK69" },
  { taskId: "TASK-5429183", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5429183 - julian rios (assigneeUserId 1988318610789830658) - IN_PROGRESS - RECEIVE - start 2026-11-25 06:20 - receipt(s): RN-195876, RN-195671 - customer ORG-585450 - door DOCK65",
    assignee: "julian rios", door: "DOCK65" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07 10:27 - receipt(s): RN-194357 - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5446931", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5446931 - Fatima ponce (assigneeUserId 2053885581368619009) - IN_PROGRESS - RECEIVE - start 2026-12-14 13:57 - receipt(s): RN-197212 - customer ORG-655875 - door DOCK50",
    assignee: "Fatima ponce", door: "DOCK50" },
  { taskId: "TASK-5446938", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5446938 - Fatima ponce (assigneeUserId 2053885581368619009) - NEW - RECEIVE - start no startTime - receipt(s): RN-197213 - customer ORG-655875 - door DOCK56",
    assignee: "Fatima ponce", door: "DOCK56" },
  { taskId: "TASK-5447042", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447042 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-14 11:52 - load(s): LOAD-5046820, LOAD-5046819, LOAD-5046818, LOAD-5046816, LOAD-5046761 - customer ORG-655875 - door DOCK54",
    assignee: "ARNULFO MUNGUIA", door: "DOCK54" },
  { taskId: "TASK-5447247", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5447247 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-14 15:44 - receipt(s): RN-5011852 - customer ORG-655875 - door DOCK66",
    assignee: "DANIELA GONZALEZ", door: "DOCK66" },
  { taskId: "TASK-5447254", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447254 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-14 15:18 - load(s): LOAD-5046817, LOAD-5046754 - customer ORG-655875 - door DOCK52",
    assignee: "ARNULFO MUNGUIA", door: "DOCK52" },
  { taskId: "TASK-5447284", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5447284 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-14 15:57 - receipt(s): RN-5012026 - customer ORG-655875 - door DOCK58",
    assignee: "DANIELA GONZALEZ", door: "DOCK58" },
  { taskId: "TASK-5447378", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5447378 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-14 17:50 - receipt(s): RN-5012130 - customer ORG-655875 - door DOCK64",
    assignee: "DANIELA GONZALEZ", door: "DOCK64" },
  { taskId: "TASK-5447382", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5447382 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-14 17:56 - receipt(s): RN-5012109 - customer ORG-655875 - door DOCK59",
    assignee: "DANIELA GONZALEZ", door: "DOCK59" },
];
