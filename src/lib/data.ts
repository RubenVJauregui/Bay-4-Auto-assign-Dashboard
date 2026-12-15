/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-15T19:22:24.858446Z (2026-12-15 11:22:24 AM PT).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Surfaces: /wms/wms-location/search-by-paging (one `name` query per door, all 23 DOCKs);
 *   /wms-bam/entry-ticket/search-by-paging (status "Window Checked In", paged in full - all
 *   46846 rows reported, 46846 unique ids, 3055 kept on the 23 Bay-4 doors);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (NEW /
 *   IN_PROGRESS / EXCEPTION, paged facility-wide then filtered to the 23 DOCK location ids);
 *   /wms-bam/appointment/search-by-paging per day and per appointmentType (2026-12-11 through
 *   2026-12-16 PT, filtered with appointmentTimePeriod); /wms-bam/outbound/order/search-by-paging
 *   (PLANNED, GURUNANDA); closed-task sweep on both task endpoints via endTimeFrom / endTimeTo
 *   and endTimePeriod.
 *
 * TIMESTAMP SEMANTICS: with the `item-time-zone: America/Los_Angeles` header (what
 *   src/lib/wms-loader.ts sends) WISE returns FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Every timestamp below was normalised explicitly and is printed as PT - do NOT apply
 *   another zone shift.
 *
 * CONSISTENCY: the open-task set and the entry-ticket scan are one coherent snapshot taken at
 *   2026-12-15T19:22:24.858446Z. The ticket scan ran 2026-12-15T19:19:39.709882+00:00 -> 2026-12-15T19:22:24.858446+00:00
 *   (48 pages of 1,000; offset paging drifts while tickets are inserted, so the published set is
 *   the de-duplicated union of every page, keyed on ticket id - all 46846 reported rows came back
 *   exactly once). Every door occupancy, duration and task count below is computed against that
 *   one instant.
 *
 * DEFINITIONS IN FORCE (unchanged from the previous snapshot):
 *   DOOR OCCUPANCY - a door is OCCUPIED when an entry ticket whose OWN dock field is that door is
 *     still "Window Checked In" AND the work behind it is still open (NEW / IN_PROGRESS /
 *     EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an
 *     open task on the same door naming the ticket's entry id or carrying one of its receipt /
 *     load numbers. A ticket whose referencing tasks are all CLOSED / FORCE_CLOSED is "ticket
 *     open / work closed", NOT occupancy. An open task that has NO checked-in ticket of its own
 *     is reported separately as doorsOpenTaskNoTicket and flagged, not counted as occupancy.
 *     The dock-master `dockStatus` flag is NOT used for the KPI because it is stale;
 *     disagreements are flagged as anomalies and the flag count is published separately as
 *     dockFlagOccupiedCount. Both readings are published, neither is substituted. AT THIS SNAPSHOT: 8 of 23 doors occupied
 *     (DOCK51, DOCK52, DOCK54, DOCK55, DOCK57, DOCK58, DOCK65, DOCK69).
 *     The flag reads OCCUPIED on 17 doors, 5 of which carry live work;
 *     12 flagged door(s) carry no live job and 3 live-occupied door(s) are not
 *     flagged OCCUPIED (DOCK51 reads RESERVED; DOCK58 and DOCK69 read AVAILABLE).
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (1 at this snapshot - DOCK51 reads RESERVED but is live-occupied, so it is counted as Occupied);
 *     Available = everything else, including doors whose flag still reads OCCUPIED with no live
 *     job (flagged anomaly rather than reported as occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 10 active =
 *     6 RECEIVE + 4 LOAD on 10 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry
 *     NO dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is
 *     displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time, measured as
 *     real elapsed time (each PT wall-clock stamp resolved with its own UTC offset before
 *     subtraction - see the DOCK69 note below).
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 8 of 23 = 34.8%
 *     (DOCK51, DOCK52, DOCK54, DOCK55, DOCK57, DOCK58, DOCK65, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 17 of 23 (1 door at RESERVED).
 *   - Open work with no checked-in ticket of its own: 2 door(s) (DOCK50, DOCK53) - flagged,
 *     published as doorsOpenTaskNoTicket, never counted as occupancy.
 *   - Active Bay-4 tasks: 10 = 6 RECEIVE + 4 LOAD on 10 doors.
 *     GURUNANDA scope 6; ORG-585450 (KARAKA, LLC) 3; ORG-685351 (MAMMA CHIA) 1.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 6 = ARNULFO MUNGUIA 3, DANIEL BELTRAN 1, Jorge Antonio Franco 1, daira gonzalez 1.
 *   - Assignments by assignee, all customers: 10 = ARNULFO MUNGUIA 5, DANIEL BELTRAN 1, Gonzalo Rangel 1, Jorge Antonio Franco 1, daira gonzalez 1, julian rios 1.
 *   - Appointments 2026-12-15 PT (facility-wide): 114 rows pulled (25 IN + 89 OUT), 2 CANCEL-led
 *     rows excluded (one of which also carried no appointmentActions) -> 112 = 25 INBOUND + 87 OUTBOUND.
 *     A Tuesday; this pull lands at 2026-12-15 11:22:24 AM PT, mid-shift, so both schedule rates
 *     are in-progress figures, not results.
 *     GURUNANDA subset: 24 = 2 IN + 22 OUT (1 excluded -> 23 = 2 IN + 21 OUT).
 *   - % scheduled inbounds received: 1 of 25 = 4.0%
 *     (incl. IN_PROGRESS: 10 of 25 = 40.0%).
 *     Receipt status mix: {"IMPORTED": 12, "OPEN": 3, "IN_PROGRESS": 9, "CLOSED": 1} (25 receipts
 *     behind 25 inbound appointments - one receipt per appointment on this pull).
 *   - % scheduled outbounds loaded: 23 of 87 = 26.4%
 *     (load statuses {"NEW": 39, "LOADING": 11, "WINDOW_CHECKIN_DONE": 14, "SHIPPED": 17,
 *     "LOADED": 6}; numerator = loads at SHIPPED or LOADED).
 *   - GURUNANDA: inbounds received 0 of 2; outbounds loaded
 *     6 of 21 = 28.6%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 189.
 *   - Bay-4 tasks closed on 2026-12-15 PT: 7 (2 LOAD + 5 RECEIVE). The sweep used the
 *     server-side end-time filter on both task endpoints - endTimeFrom / endTimeTo on load-task and
 *     endTimePeriod on receive-task - so these closures are today's, on these 23 doors.
 *     NOTE: these two endpoints do NOT accept the same parameter - load-task ignores endTimePeriod
 *     and receive-task ignores endTimeFrom / endTimeTo - so each endpoint was queried with the
 *     filter it honours.
 *   - PULL TIMING: 2026-12-15 11:22:24 AM PT, so both schedule rates are in-progress figures.
 *     2026-12-14 PT (the last completed day, which carried both a scheduled INBOUND and a scheduled
 *     OUTBOUND set) is published as priorOperatingDaySchedule: inbounds 8 of 30
 *     (26.7%), outbounds 82 of 109 (75.2%).
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped at 6,200 rows per task type); prior reconciliation figures carried
 *     forward, rederived: false.
 *   - The entry-ticket endpoint accepts no dock filter (dockId / dockIds / locationIds / dockName
 *     were re-tested on this pull and all still return all 46846 rows), so the
 *     full "Window Checked In" population was paged and filtered client side on each ticket's
 *     own dock field.
 *
 * RE-DERIVED IN THIS PULL (2026-12-15 11:22:24 AM PT)
 *   - Every door's duration is recomputed from its own earliest live ticket window check-in -> this
 *     snapshot as REAL elapsed time (each PT wall-clock stamp resolved to its actual instant with
 *     its own UTC offset, then subtracted). No duration was incremented by an assumed interval.
 *     DOCK69 crosses the 2026-11-01 PT fall-back - its check-in is PDT while this snapshot is
 *     PST - so its true elapsed time is one hour more than a naive wall-clock subtraction
 *     (76d 1h 35m true vs 76d 0h 35m naive).
 *   - Movement since the 2026-12-15 06:48:03 AM PT snapshot: DOCK50, DOCK56, DOCK59 and DOCK67
 *     came free (their tickets' work closed or their open task lost its ticket), DOCK55 and
 *     DOCK57 came live, and Bay-4 live doors moved 10 -> 8
 *     with active tasks 11 -> 10 (8 RECEIVE + 3 LOAD -> 6 RECEIVE + 4 LOAD). The 2026-12-14 KPI
 *     set is NOT reused: every count below was read again.
 *   - Prior-day cross-check: 2026-12-14 PT re-reads as inbounds 8 of 30 (26.7%) and outbounds
 *     82 of 109 (75.2%). The previous snapshot published 7 of 30 (23.3%) and 70 of 110 (63.6%):
 *     receipts and loads are live WMS records and kept moving after the day closed, and one
 *     2026-12-14 outbound appointment has since moved off the day, so the denominator is now
 *     109. Only the counts moved; no figure was estimated or fabricated.
 *   - 2026-12-11 PT baseline re-reads as inbounds 13 of 29 (44.8%) and outbounds 103 of 109
 *     (94.5%). Both have advanced since the previous snapshot (10 of 29 / 102 of 109) because
 *     receipts kept reaching CLOSED and loads kept reaching SHIPPED; the pull reproduces no stale
 *     value by design.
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
  utc: "2026-12-15T19:22:24.858446Z",
  localPT: "2026-12-15 11:22:24 AM PT",
  dayPT: "2026-12-15",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 189;
export const plannedGurunandaOrderCountRederived = true;


// Door Utilisation - all 23 doors. Occupied 8 - Reserved 0 - Available 15 - clear 0.
// The 8 live "Window Checked In" tickets are the occupancy evidence for the
// occupied doors; the remaining 3047 tickets sitting on these doors carry no live work
// behind them. Durations run from each occupied door's earliest live ticket window check-in to the
// snapshot; doors without live occupancy carry no duration. "N stale tickets" counts this door's
// "Window Checked In" tickets whose work is already closed; the door's live ticket(s) are counted
// separately. An open task with no checked-in ticket of its own is flagged, not counted as
// occupancy (DOCK50, DOCK53 at this snapshot).
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Available", assignee: "daira gonzalez RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5090739"],
    duration: "No live occupancy (open work with no checked-in ticket of its own) - dock AVAILABLE, space OCCUPIED - 1 open task(s): TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - 176 stale tickets - ANOMALY: open work with no checked-in ticket of its own",
    anomaly: true },
  { door: "DOCK51", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447429"],
    duration: "12h 51m occupied (entry ET-1193556 window check-in 2026-12-14 22:31 PT - dock RESERVED, space OCCUPIED - 1 open task(s): TASK-5447429 ARNULFO MUNGUIA LOAD IN_PROGRESS - 172 stale tickets - ANOMALY: live occupancy while dockStatus reads RESERVED",
    anomaly: true },
  { door: "DOCK52", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447254"],
    duration: "20h 9m occupied (entry ET-1193372 window check-in 2026-12-14 15:13 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447254 ARNULFO MUNGUIA LOAD IN_PROGRESS - 216 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Available", assignee: "ARNULFO MUNGUIA RECEIVE IN_PROGRESS", customer: "KARAKA, LLC", taskIds: ["TASK-5447825"],
    duration: "No live occupancy (open work with no checked-in ticket of its own) - dock AVAILABLE, space OCCUPIED - 1 open task(s): TASK-5447825 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 212 stale tickets - ANOMALY: open work with no checked-in ticket of its own",
    anomaly: true },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447042"],
    duration: "23h 30m occupied (entry ET-1193169 window check-in 2026-12-14 11:52 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5447042 ARNULFO MUNGUIA LOAD IN_PROGRESS - 238 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Occupied", assignee: "DANIEL BELTRAN LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447988"],
    duration: "1h 8m occupied (entry ET-1193861 window check-in 2026-12-15 10:13 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447988 DANIEL BELTRAN LOAD IN_PROGRESS - 245 stale tickets",
    anomaly: false },
  { door: "DOCK56", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 220 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK57", status: "Occupied", assignee: "Gonzalo Rangel RECEIVE NEW", customer: "MAMMA CHIA", taskIds: ["TASK-5447729"],
    duration: "3h 1m occupied (entry ET-1193713 window check-in 2026-12-15 08:20 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5447729 Gonzalo Rangel RECEIVE NEW - 186 stale tickets",
    anomaly: false },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA RECEIVE IN_PROGRESS", customer: "KARAKA, LLC", taskIds: ["TASK-5438792"],
    duration: "11d 2h 37m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT - dock AVAILABLE, space OCCUPIED - 1 open task(s): TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 142 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK59", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 100 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 125 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 91 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK64", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 106 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios RECEIVE IN_PROGRESS", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "21d 1h 45m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5429183 julian rios RECEIVE IN_PROGRESS - 119 stale tickets",
    anomaly: false },
  { door: "DOCK66", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 102 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK67", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 107 stale tickets",
    anomaly: false },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 84 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK69", status: "Occupied", assignee: "Jorge Antonio Franco RECEIVE NEW", customer: "GURUNANDA, LLC", taskIds: ["TASK-5381972"],
    duration: "76d 1h 35m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT - dock AVAILABLE, space EMPTY - 1 open task(s): TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 70 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK70", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 63 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK71", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 44 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK72", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 31 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

export const kpiMetrics: KpiMetric[] = [
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 34.8 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 43.5 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 65.2 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 73.9 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 17; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 1; // `dockStatus` = RESERVED, flag only (DOCK51, which is live-occupied)
export const dockFlagMatchingLive = 5; // flagged OCCUPIED and live: DOCK52, DOCK54, DOCK55, DOCK57, DOCK65
export const doorsOccupiedLive = 8;
// Every door without a live ticket (15 = 15).
export const doorsTicketOpenWorkClosed = 13;
export const doorsOpenTaskNoTicket = 2; // DOCK50, DOCK53
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 10 total = 6 RECEIVE + 4 LOAD on 10 doors
// (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK57, DOCK58, DOCK65, DOCK69). GURUNANDA scope 6; ORG-585450 (KARAKA, LLC) 3; ORG-685351 (MAMMA CHIA) 1.
export const bay4AllCustomerActiveTaskCount = 10;
export const bay4AllCustomerActiveReceiveCount = 6;
export const bay4AllCustomerActiveLoadCount = 4;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 6. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 10 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 5 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "Gonzalo Rangel", taskCount: 1 },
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-15 PT: 25 inbound : 87 outbound
// of 112 appointments that are NOT excluded (114 rows pulled, 2 CANCEL-led rows removed, one of
// which also carried no appointmentActions). Appointment-level and
// facility-wide by necessity - appointments carry no dock/bay field, so no Bay-4-scoped version
// exists. Labels stay exactly "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 87, total: 112 },
  { label: "Inbound", count: 25, total: 112 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 21, total: 23 },
  { label: "Inbound", count: 2, total: 23 },
];

// Surrounding days, re-read by this pull (excluded rows removed).
export const appointmentDayContext = {
  dayPT: "2026-12-15",
  day: { inbound: 25, outbound: 87, total: 112 },
  carriedForward: {
    "2026-12-14": { inbound: 30, outbound: 109, total: 139 },
    "2026-12-13": { inbound: 1, outbound: 0, total: 1 },
    "2026-12-12": { inbound: 3, outbound: 0, total: 3 },
  },
  note: "2026-12-14, 2026-12-13 and 2026-12-12 were re-read by this pull, not carried forward. 2026-12-15 PT is a Tuesday and the pull lands at 2026-12-15 11:22:24 AM PT, mid-shift: 25 inbound and 87 outbound appointments are booked for the day, of which 23 outbound loads have reached SHIPPED or LOADED and 1 of the 25 scheduled receipts has reached RECEIVED / CLOSED / TASK_COMPLETED. The weekend carried no OUTBOUND appointments at all (0 on 2026-12-12 and 0 on 2026-12-13), which is why no weekend outbound rate exists; 2026-12-16 was read for forward context (17 IN + 49 OUT) and is not used for any rate on this page.",
} as const;

// Mix of the 10 ACTIVE Bay-4 tasks (door-scoped, physical): 4 LOAD (outbound) + 6 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 4, total: 10 },
  { label: "Inbound", count: 6, total: 10 },
];

// Schedule Data - facility-wide, 2026-12-15 PT. Denominators are the day's appointment counts
// (excluded rows removed), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 25 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is 25, so the rate is computed and published as 1 of 25.";
export const outboundScheduleAvailable = true; // 87 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 25;
export const scheduledInboundReceived = 1;
export const scheduledOutboundOrders = 87;
export const scheduledOutboundLoaded = 23;
export const pctScheduledInboundReceived = 4.0;
// 23 of 87: the numerator counts loads at SHIPPED or LOADED; the other
// 64 of the day's 87 load objects sit at {"NEW": 39, "LOADING": 11, "WINDOW_CHECKIN_DONE": 14}.
// This is an in-progress figure for 2026-12-15 PT (2026-12-15 11:22:24 AM PT), not a result for
// the day. The last completed day (2026-12-14) is published separately in
// priorOperatingDaySchedule and is never substituted into today's KPI.
export const pctScheduledOutboundLoaded = 26.4;
// Receipts at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 10;
export const pctScheduledInboundReceivedIncludingInProgress = 40.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 2;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 21;
export const gurunandaScheduledOutboundLoaded = 6;
export const pctGurunandaScheduledOutboundLoaded = 28.6;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-14 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate. A Monday that carried BOTH sides: 30 scheduled inbound
// appointments with 8 at RECEIVED / CLOSED / TASK_COMPLETED (26.7%), and 109 scheduled
// outbound appointments carrying a load object, 82 at SHIPPED / LOADED (75.2%).
// At this snapshot the most recent completed day is also the last one that carried a scheduled
// OUTBOUND set, so lastBookedDaySchedule and priorOperatingDaySchedule describe the same day;
// each stays in its own object so neither can be misread as today's figure.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-14",
  inboundOrders: 30,
  inboundReceived: 8,
  pctInboundReceived: 26.7,
  inboundStatusBreakdown: {"CLOSED": 8, "IMPORTED": 7, "FORCE_CLOSED": 9, "IN_PROGRESS": 4, "EXCEPTION": 2},
  outboundOrders: 109,
  outboundLoaded: 82,
  pctOutboundLoaded: 75.2,
  note: "re-read on 2026-12-15 11:22:24 AM PT - inbound 8 of 30 = 26.7% strict (12 of 30 = 40.0% including IN_PROGRESS); outbound 82 of 109 = 75.2%. 110 outbound appointments were pulled for the day and APPT-6048842 carries no appointmentActions, so the documented exclusion leaves the 109 appointments that do carry a load object as the denominator",
} as const;
export const lastBookedDayScheduleRederived = true;

// Last completed operating day that actually carried a scheduled OUTBOUND set (2026-12-14 PT) -
// re-read by this pull, kept in its own object so the 75.2% outbound figure can never be read as
// today's or as last night's result. The strict inbound count is 8 of 30: the 30 inbound
// appointments carry {"CLOSED": 8, "IMPORTED": 7, "FORCE_CLOSED": 9, "IN_PROGRESS": 4, "EXCEPTION": 2}. The outbound side is
// 82 of 109 loads at SHIPPED or LOADED ({"SHIPPED": 71, "LOADED": 11, "NEW": 23, "LOADING": 1, "WINDOW_CHECKIN_DONE": 2, "CANCELLED": 1}).
export const priorOperatingDaySchedule = {
  dayPT: "2026-12-14",
  inboundOrders: 30,
  inboundReceived: 8,
  pctInboundReceived: 26.7,
  inboundStatusBreakdown: {"CLOSED": 8, "IMPORTED": 7, "FORCE_CLOSED": 9, "IN_PROGRESS": 4, "EXCEPTION": 2},
  outboundOrders: 109,
  outboundLoaded: 82,
  pctOutboundLoaded: 75.2,
  note: "re-read on 2026-12-15 11:22:24 AM PT; inbound 8 of 30 = 26.7% strict (12 of 30 = 40.0% including IN_PROGRESS), outbound 82 of 109 = 75.2%. Receipts and loads are live WMS records and keep moving after the appointment day closes, so this day is expected to differ from the reading taken on 2026-12-15 06:48:03 AM PT (7 of 30 / 70 of 110). The filter and the status sets are unchanged; one 2026-12-14 outbound appointment has since moved off the day, so the denominator is now 109",
} as const;
export const priorOperatingDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 2026-12-15 PT carries 87 scheduled OUTBOUND appointments facility-wide, so the loaded rate is computed and published as 23 of 87 = 26.4% (numerator = loads at SHIPPED or LOADED). It is an in-progress figure at 2026-12-15 11:22:24 AM PT, not a result for the day.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 25 inbound appointments' receipts: {"IMPORTED": 12, "OPEN": 3, "IN_PROGRESS": 9, "CLOSED": 1}.
// Load status mix across the 87 outbound loads: {"NEW": 39, "LOADING": 11, "WINDOW_CHECKIN_DONE": 14, "SHIPPED": 17, "LOADED": 6}.
export const facilityWideReceiptsCreated = 25; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 1; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 87; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 23; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-15T00:00:00", "2026-12-15T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 114, inbound: 25, outbound: 89, cancelLed: 2, noAppointmentActions: 1 },
  // status mixes below are the published (excluded rows removed) set
  statusBreakdown: {
    inbound: {"IMPORTED": 12, "OPEN": 3, "IN_PROGRESS": 9, "CLOSED": 1},
    outbound: {"NEW": 39, "LOADING": 11, "WINDOW_CHECKIN_DONE": 14, "SHIPPED": 17, "LOADED": 6},
  },
  gurunanda: { appointments: 24, inbound: 2, outbound: 22 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks. Three LOAD and three RECEIVE
// tasks started on 2026-12-15 PT; two of each have already closed, so both percentages are
// published on a non-zero denominator.
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: true,
  load: {
    startedToday: 3,
    closed: 2,
    inProgress: 1,
    pctClosed: 66.7,
  },
  receive: {
    published: true,
    startedToday: 3,
    closed: 2,
    inProgress: 1,
    pctClosed: 66.7,
    reason: "3 receive tasks have started on 2026-12-15 PT by this snapshot; 2 are closed and 1 is IN_PROGRESS",
  },
  reason: "3 LOAD and 3 RECEIVE tasks started on these 23 doors on 2026-12-15 PT by 2026-12-15 11:22:24 AM PT; 2 LOAD and 2 RECEIVE have closed, so both completion rates are published on a non-zero denominator",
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
  liveOut: 3,
  liveIn: 0,
  liveOutTaskIds: ["TASK-5447042", "TASK-5447254", "TASK-5447429"],
  liveInTaskIds: [],
  closedToday: 0,
  closedTodayOut: 0,
  closedTodayIn: 0,
  closedTodayTaskIds: [],
  transactionsToday: 3,
  arnulfoLiveBay4Tasks: 5,
  arnulfoLiveBay4Gurunanda: 3,
  arnulfoLiveBay4OtherCustomers: 2,
  gurunandaLiveBay4Load: 4,
  gurunandaLiveBay4Receive: 2,
  gurunandaLiveBay4Total: 6,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's 2 other live Bay-4 task(s) (TASK-5447825 DOCK53 ORG-585450, TASK-5438792 DOCK58 ORG-585450) sit outside the GURUNANDA scope. No GURUNANDA LOAD or RECEIVE task assigned to Arnulfo has closed on 2026-12-15 PT by this snapshot, so the named filter's transaction count for the day is 3 live out + 0 live in + 0 closed out + 0 closed in = 3.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (8 of 8). Ticket-open/work-closed doors and the two open-task/no-ticket doors carry no
// occupancy duration.
export const doorDurationsAvailable = true;

// All 10 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-15 11:22:24 AM PT: 4 LOAD + 6
// RECEIVE (6 GURUNANDA + 4 other customer). Anomalies on these rows are kept in place and flagged,
// never dropped or reassigned.
export const assignments: TaskRecord[] = [
  { taskId: "TASK-5090739", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5090739 - daira gonzalez (assigneeUserId 1948070158297014492) - IN_PROGRESS - RECEIVE - start 2025-10-21 13:21:14 - entry ET-1027622 - receipt(s): RN-5002143 - customer ORG-655875 - door DOCK50",
    assignee: "daira gonzalez", door: "DOCK50" },
  { taskId: "TASK-5381972", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5381972 - Jorge Antonio Franco (assigneeUserId 2060441422549078018) - NEW - RECEIVE - start no startTime - entry ET-1162686 - receipt(s): RN-5010583 - customer ORG-655875 - door DOCK69",
    assignee: "Jorge Antonio Franco", door: "DOCK69" },
  { taskId: "TASK-5429183", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5429183 - julian rios (assigneeUserId 1988318610789830658) - IN_PROGRESS - RECEIVE - start 2026-11-25 06:20:56 - entry ET-1185386 - receipt(s): RN-195876, RN-195671 - customer ORG-585450 - door DOCK65",
    assignee: "julian rios", door: "DOCK65" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07 10:27:04 - entry ET-1188647 - receipt(s): RN-194357 - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5447042", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447042 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-14 11:52:32 - entry ET-1193169 - load(s): LOAD-5046820, LOAD-5046819, LOAD-5046818, LOAD-5046816, LOAD-5046761 - customer ORG-655875 - door DOCK54",
    assignee: "ARNULFO MUNGUIA", door: "DOCK54" },
  { taskId: "TASK-5447254", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447254 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-14 15:18:32 - entry ET-1193372 - load(s): LOAD-5046817, LOAD-5046754 - customer ORG-655875 - door DOCK52",
    assignee: "ARNULFO MUNGUIA", door: "DOCK52" },
  { taskId: "TASK-5447429", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447429 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-14 22:34:21 - entry ET-1193556 - load(s): LOAD-5046798, LOAD-5046797 - customer ORG-655875 - door DOCK51",
    assignee: "ARNULFO MUNGUIA", door: "DOCK51" },
  { taskId: "TASK-5447729", dns: "RECEIVE", customer: "ORG-685351",
    pieces: "TASK-5447729 - Gonzalo Rangel (assigneeUserId 2000828853478170980) - NEW - RECEIVE - start no startTime - entry ET-1193713 - receipt(s): RN-197110 - customer ORG-685351 - door DOCK57",
    assignee: "Gonzalo Rangel", door: "DOCK57" },
  { taskId: "TASK-5447825", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5447825 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-15 09:16:48 - entry ET-1193781 - receipt(s): RN-5012136 - customer ORG-585450 - door DOCK53",
    assignee: "ARNULFO MUNGUIA", door: "DOCK53" },
  { taskId: "TASK-5447988", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447988 - DANIEL BELTRAN (assigneeUserId 1932077596691410945) - IN_PROGRESS - LOAD - start 2026-12-15 10:48:59 - entry ET-1193861 - load(s): LOAD-5046733, LOAD-5046734, LOAD-5046735, LOAD-5046736, LOAD-5046737 - customer ORG-655875 - door DOCK55",
    assignee: "DANIEL BELTRAN", door: "DOCK55" },
];
