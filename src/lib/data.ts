/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-15T14:48:03.209601Z (2026-12-15 06:48:03 AM PT).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Surfaces: /wms/wms-location/search-by-paging (one `name` query per door, all 23 DOCKs);
 *   /wms-bam/entry-ticket/search-by-paging (status "Window Checked In", paged in full - all
 *   46797 rows reported, 3051 unique tickets kept on the 23 Bay-4 doors);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (NEW /
 *   IN_PROGRESS / EXCEPTION, paged facility-wide then filtered to the 23 DOCK location ids);
 *   /wms-bam/appointment/search-by-paging per day and per appointmentType (2026-12-11 through
 *   2026-12-16 PT); /wms-bam/outbound/order/search-by-paging (PLANNED, GURUNANDA); closed-task
 *   sweep on both task endpoints via endTimeFrom / endTimeTo and endTimePeriod.
 *
 * TIMESTAMP SEMANTICS: with the `item-time-zone: America/Los_Angeles` header (what
 *   src/lib/wms-loader.ts sends) WISE returns FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Every timestamp below was normalised explicitly and is printed as PT - do NOT apply
 *   another zone shift.
 *
 * CONSISTENCY: the open-task set was read before AND after the ticket scan and came back byte-identical
 *   (same 11 task ids), so no task opened or closed mid-pull; the open-task set, the
 *   closed-task set and the entry-ticket scan are one coherent snapshot. The ticket scan ran
 *   2026-12-15T14:43:39.023930+00:00 -> 2026-12-15T14:48:02.761004+00:00; all door occupancy, durations and task counts below are
 *   computed against that one instant.
 *
 * DEFINITIONS IN FORCE (unchanged from the previous snapshot):
 *   DOOR OCCUPANCY - a door is OCCUPIED when an entry ticket whose OWN dock field is that door is
 *     still "Window Checked In" AND the work behind it is still open (NEW / IN_PROGRESS /
 *     EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an
 *     open task on the same door naming the ticket's entry id or carrying one of its receipt /
 *     load numbers. A ticket whose referencing tasks are all CLOSED / FORCE_CLOSED is "ticket
 *     open / work closed", NOT occupancy. The dock-master `dockStatus` flag is NOT used for the
 *     KPI because it is stale; disagreements are flagged as anomalies and the flag count is
 *     published separately as dockFlagOccupiedCount. Both readings are published, neither is
 *     substituted. AT THIS SNAPSHOT: 10 of 23 doors occupied (DOCK50, DOCK51, DOCK52, DOCK54, DOCK56, DOCK58, DOCK59, DOCK65, DOCK67, DOCK69).
 *     The flag reads OCCUPIED on 13 doors, 8 of which carry live work;
 *     5 flagged door(s) carry no live job and 2 live-occupied door(s) are not
 *     flagged OCCUPIED.
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (0 at this snapshot); Available = everything else, including doors whose flag still
 *     reads OCCUPIED with no live job (flagged anomaly rather than reported as occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 11 active =
 *     8 RECEIVE + 3 LOAD on 10 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry
 *     NO dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is
 *     displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time, measured as
 *     real elapsed time (each PT wall-clock stamp resolved with its own UTC offset before
 *     subtraction - see the DOCK69 note below).
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 10 of 23 = 43.5%
 *     (DOCK50, DOCK51, DOCK52, DOCK54, DOCK56, DOCK58, DOCK59, DOCK65, DOCK67, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 13 of 23 (0 doors at RESERVED).
 *   - Active Bay-4 tasks: 11 = 8 RECEIVE + 3 LOAD on 10 doors.
 *     GURUNANDA scope 9; ORG-585450 (KARAKA, LLC) 2.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 9 = ARNULFO MUNGUIA 3, DANIELA GONZALEZ 2, Fatima ponce 2, Jorge Antonio Franco 1, daira gonzalez 1.
 *   - Assignments by assignee, all customers: 11 = ARNULFO MUNGUIA 4, DANIELA GONZALEZ 2, Fatima ponce 2, julian rios 1, Jorge Antonio Franco 1, daira gonzalez 1.
 *   - Appointments 2026-12-15 PT (facility-wide): 103 rows pulled (19 IN + 84 OUT), 3 CANCEL-led rows
 *     excluded (one of which also carried no appointmentActions) -> 100 = 18 INBOUND + 82 OUTBOUND.
 *     A Tuesday; this pull lands at 2026-12-15 06:48:03 AM PT, before the shift, so both
 *     schedule rates are in-progress figures, not results.
 *     GURUNANDA subset: 22 = 2 IN + 20 OUT.
 *   - % scheduled inbounds received: 0 of 18 = 0.0%
 *     (incl. IN_PROGRESS: 0 of 18 = 0.0%).
 *     Receipt status mix: {"IMPORTED": 18, "OPEN": 1} (1 receipt carries status OPEN;
 *     APPT-6048722 carries two receipts, so 19 receipts sit behind 18 appointments).
 *   - % scheduled outbounds loaded: 0 of 82 = 0.0%
 *     (load statuses {"NEW": 75, "WINDOW_CHECKIN_DONE": 7}; numerator = loads at SHIPPED or LOADED).
 *   - GURUNANDA: inbounds received 0 of 2; outbounds loaded
 *     0 of 20.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 146.
 *   - Bay-4 tasks closed on 2026-12-15 PT: 0 (0 LOAD + 0 RECEIVE). The sweep used the
 *     server-side end-time filter on both task endpoints - endTimeFrom / endTimeTo on load-task and
 *     endTimePeriod on receive-task - so these closures are today's, on these 23 doors. At
 *     2026-12-15 06:48:03 AM PT no task on these doors has closed yet today; that is a
 *     real reading of a pull taken before the shift, NOT a missing value.
 *     NOTE: these two endpoints do NOT accept the same parameter - load-task ignores endTimePeriod
 *     and receive-task ignores endTimeFrom / endTimeTo (verified again on this pull: load-task
 *     returns 0 rows for endTimePeriod on 2026-12-14 where endTimeFrom returns the day's closures,
 *     and receive-task does the reverse) - so each endpoint was queried with the filter it honours.
 *   - PULL TIMING: 2026-12-15 06:48:03 AM PT, so both schedule rates are in-progress figures.
 *     2026-12-14 PT (the last completed day, which carried both a scheduled INBOUND and a scheduled
 *     OUTBOUND set) is published as priorOperatingDaySchedule: inbounds 7 of 30
 *     (23.3%), outbounds 70 of 110 (63.6%).
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Door-scoped task completion: no Bay-4 task has started today yet at 2026-12-15 06:48:03 AM PT, so both
 *     denominators are 0 and no percentage is published (see doorScopedCompletion).
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped at 6,200 rows per task type); prior reconciliation figures carried
 *     forward, rederived: false.
 *   - The entry-ticket endpoint accepts no dock filter (dockId / dockIds / locationIds / dockName
 *     were re-tested on this pull and all still return all 46797 rows), so the
 *     full "Window Checked In" population was paged and filtered client side on each ticket's
 *     own dock field. Offset paging drifts while new tickets are inserted, so the published set is
 *     the de-duplicated union of every page (ticket-id keyed).
 *
 * RE-DERIVED IN THIS PULL (2026-12-15 06:48:03 AM PT)
 *   - Every door's duration is recomputed from its own earliest live ticket window check-in -> this
 *     snapshot as REAL elapsed time (each PT wall-clock stamp resolved to its actual instant with
 *     its own UTC offset, then subtracted). No duration was incremented by an assumed interval.
 *     DOCK69 crosses the 2026-11-01 PT fall-back - its check-in is PDT while this snapshot is
 *     PST - so its true elapsed time is one hour more than a naive wall-clock subtraction.
 *     DOCK58 carries one live ticket (ET-1188647 from 2026-12-04) and it is the door's earliest,
 *     so its duration is measured from that one.
 *   - Movement since the 2026-12-14 06:22:34 PM PT snapshot: DOCK64, DOCK66 went free (their
 *     tickets' work closed), DOCK51 and DOCK67 came live, and Bay-4 live doors moved 10 -> 10
 *     with active tasks 12 -> 11. The 2026-12-14 KPI set is NOT reused: every count below was
 *     read again.
 *   - Cross-check: the 2026-12-11 PT baseline reproduces byte-identically (inbounds 10 of 29 = 34.5%,
 *     outbounds 102 of 109 = 93.6%), and the 2026-12-14 INBOUND side reproduces exactly
 *     (7 of 30 = 23.3%). The 2026-12-14 OUTBOUND side re-reads as 70 of 110 = 63.6%
 *     (the previous snapshot published 70 of 111 = 63.1%): the 111th appointment (APPT-6048842)
 *     carries no appointmentActions and is excluded by the documented rule, so the denominator is
 *     the 110 appointments that do carry a load object. Only the denominator accounting moved; no
 *     count was estimated or fabricated.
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
  utc: "2026-12-15T14:48:03.209601Z",
  localPT: "2026-12-15 06:48:03 AM PT",
  dayPT: "2026-12-15",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 146;
export const plannedGurunandaOrderCountRederived = true;


// Door Utilisation - all 23 doors. Occupied 10 - Reserved 0 - Available 13 - clear 0.
// The 10 live "Window Checked In" tickets are the occupancy evidence for the
// occupied doors; the remaining 3041 tickets sitting on these doors carry no live work
// behind them (every non-occupied door carries only ticket-open/work-closed tickets). Durations run
// from each occupied door's earliest live ticket window check-in to the snapshot; doors without
// live occupancy carry no duration. "N stale tickets" counts this door's "Window Checked In"
// tickets whose work is already closed; the door's live ticket(s) are counted separately.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Occupied", assignee: "Fatima ponce RECEIVE IN_PROGRESS + daira gonzalez RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5446931", "TASK-5090739"],
    duration: "19h 51m occupied (entry ET-1193131 window check-in 2026-12-14 10:56 PT - dock OCCUPIED, space OCCUPIED - 2 open task(s): TASK-5446931 Fatima ponce RECEIVE IN_PROGRESS; TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - 174 stale tickets - ANOMALY: TASK-5090739 is open work with no checked-in ticket of its own",
    anomaly: true },
  { door: "DOCK51", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447429"],
    duration: "8h 16m occupied (entry ET-1193556 window check-in 2026-12-14 22:31 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5447429 ARNULFO MUNGUIA LOAD IN_PROGRESS - 172 stale tickets",
    anomaly: false },
  { door: "DOCK52", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447254"],
    duration: "15h 34m occupied (entry ET-1193372 window check-in 2026-12-14 15:13 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447254 ARNULFO MUNGUIA LOAD IN_PROGRESS - 216 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 211 stale tickets",
    anomaly: false },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447042"],
    duration: "18h 55m occupied (entry ET-1193169 window check-in 2026-12-14 11:52 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5447042 ARNULFO MUNGUIA LOAD IN_PROGRESS - 238 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 245 stale tickets",
    anomaly: false },
  { door: "DOCK56", status: "Occupied", assignee: "Fatima ponce RECEIVE NEW", customer: "GURUNANDA, LLC", taskIds: ["TASK-5446938"],
    duration: "19h 49m occupied (entry ET-1193133 window check-in 2026-12-14 10:58 PT - dock AVAILABLE, space OCCUPIED - 1 open task(s): TASK-5446938 Fatima ponce RECEIVE NEW - 219 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK57", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 186 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA RECEIVE IN_PROGRESS", customer: "KARAKA, LLC", taskIds: ["TASK-5438792"],
    duration: "10d 22h 2m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT - dock AVAILABLE, space OCCUPIED - 1 open task(s): TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 142 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK59", status: "Occupied", assignee: "DANIELA GONZALEZ RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447382"],
    duration: "12h 52m occupied (entry ET-1193468 window check-in 2026-12-14 17:55 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447382 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 99 stale tickets",
    anomaly: false },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 125 stale tickets",
    anomaly: false },
  { door: "DOCK61", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 91 stale tickets",
    anomaly: false },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 99 stale tickets",
    anomaly: false },
  { door: "DOCK64", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 106 stale tickets",
    anomaly: false },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios RECEIVE IN_PROGRESS", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "20d 21h 11m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5429183 julian rios RECEIVE IN_PROGRESS - 119 stale tickets",
    anomaly: false },
  { door: "DOCK66", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 102 stale tickets",
    anomaly: false },
  { door: "DOCK67", status: "Occupied", assignee: "DANIELA GONZALEZ RECEIVE IN_PROGRESS", customer: "GURUNANDA, LLC", taskIds: ["TASK-5447421"],
    duration: "9h 20m occupied (entry ET-1193537 window check-in 2026-12-14 21:27 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5447421 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 106 stale tickets",
    anomaly: false },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 84 stale tickets",
    anomaly: false },
  { door: "DOCK69", status: "Occupied", assignee: "Jorge Antonio Franco RECEIVE NEW", customer: "GURUNANDA, LLC", taskIds: ["TASK-5381972"],
    duration: "75d 21h 1m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 70 stale tickets",
    anomaly: false },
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
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 43.5 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 43.5 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 56.5 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 34.8 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 13; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 0; // `dockStatus` = RESERVED, flag only
export const dockFlagMatchingLive = 8; // flagged OCCUPIED and live: DOCK50, DOCK51, DOCK52, DOCK54, DOCK59, DOCK65, DOCK67, DOCK69
export const doorsOccupiedLive = 10;
// Every non-occupied door (23 - 10 = 13) carries only tickets whose work is already closed.
export const doorsTicketOpenWorkClosed = 13;
export const doorsOpenTaskNoTicket = 0; // none
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 11 total = 8 RECEIVE + 3 LOAD on 10 doors
// (DOCK50, DOCK51, DOCK52, DOCK54, DOCK56, DOCK58, DOCK59, DOCK65, DOCK67, DOCK69). GURUNANDA scope 9; ORG-585450 (KARAKA, LLC) 2.
export const bay4AllCustomerActiveTaskCount = 11;
export const bay4AllCustomerActiveReceiveCount = 8;
export const bay4AllCustomerActiveLoadCount = 3;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 9. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "DANIELA GONZALEZ", taskCount: 2 },
  { name: "Fatima ponce", taskCount: 2 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 11 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 4 },
  { name: "DANIELA GONZALEZ", taskCount: 2 },
  { name: "Fatima ponce", taskCount: 2 },
  { name: "julian rios", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-15 PT: 18 inbound : 82 outbound
// of 100 appointments that are NOT excluded (103 rows pulled, 3 CANCEL-led rows removed, one of
// which also carried no appointmentActions). Appointment-level and
// facility-wide by necessity - appointments carry no dock/bay field, so no Bay-4-scoped version
// exists. Labels stay exactly "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 82, total: 100 },
  { label: "Inbound", count: 18, total: 100 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 20, total: 22 },
  { label: "Inbound", count: 2, total: 22 },
];

// Surrounding days, re-read by this pull (excluded rows removed).
export const appointmentDayContext = {
  dayPT: "2026-12-15",
  day: { inbound: 18, outbound: 82, total: 100 },
  carriedForward: {
    "2026-12-14": { inbound: 30, outbound: 110, total: 140 },
    "2026-12-13": { inbound: 1, outbound: 0, total: 1 },
    "2026-12-12": { inbound: 3, outbound: 0, total: 3 },
  },
  note: "2026-12-14, 2026-12-13 and 2026-12-12 were re-read by this pull, not carried forward. 2026-12-15 PT is a Tuesday and the pull lands at 2026-12-15 06:48:03 AM PT, before the shift: 18 inbound and 82 outbound appointments are booked for the day, of which 0 loads have reached SHIPPED or LOADED and 0 of the 18 scheduled receipts has reached RECEIVED / CLOSED / TASK_COMPLETED. The weekend carried no OUTBOUND appointments at all (0 on 2026-12-12 and 0 on 2026-12-13), which is why no weekend outbound rate exists; 2026-12-16 was read for forward context (14 IN + 45 OUT) and is not used for any rate on this page.",
} as const;

// Mix of the 11 ACTIVE Bay-4 tasks (door-scoped, physical): 3 LOAD (outbound) + 8 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 3, total: 11 },
  { label: "Inbound", count: 8, total: 11 },
];

// Schedule Data - facility-wide, 2026-12-15 PT. Denominators are the day's appointment counts
// (excluded rows removed), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 18 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is 18, so the rate is computed and published as 0 of 18.";
export const outboundScheduleAvailable = true; // 82 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 18;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 82;
export const scheduledOutboundLoaded = 0;
export const pctScheduledInboundReceived = 0.0;
// 0 of 82: the numerator counts loads at SHIPPED or LOADED; the other
// 82 of the day's 82 load objects sit at {"NEW": 75, "WINDOW_CHECKIN_DONE": 7}. This is an in-progress figure
// for 2026-12-15 PT (2026-12-15 06:48:03 AM PT), not a result for the day. The last completed day
// (2026-12-14) is published separately in priorOperatingDaySchedule and is never
// substituted into today's KPI.
export const pctScheduledOutboundLoaded = 0.0;
// Receipts at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 0;
export const pctScheduledInboundReceivedIncludingInProgress = 0.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 2;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 20;
export const gurunandaScheduledOutboundLoaded = 0;
export const pctGurunandaScheduledOutboundLoaded = 0.0;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-14 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate. A Monday that carried BOTH sides: 30 scheduled inbound
// appointments with 7 at RECEIVED / CLOSED / TASK_COMPLETED (23.3%), and 110 scheduled
// outbound appointments carrying a load object, 70 at SHIPPED / LOADED (63.6%).
// At this snapshot the most recent completed day is also the last one that carried a scheduled
// OUTBOUND set, so lastBookedDaySchedule and priorOperatingDaySchedule describe the same day;
// each stays in its own object so neither can be misread as today's figure.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-14",
  inboundOrders: 30,
  inboundReceived: 7,
  pctInboundReceived: 23.3,
  inboundStatusBreakdown: {"IN_PROGRESS": 8, "IMPORTED": 7, "CLOSED": 7, "FORCE_CLOSED": 8},
  outboundOrders: 110,
  outboundLoaded: 70,
  pctOutboundLoaded: 63.6,
  note: "re-read on 2026-12-15 06:48:03 AM PT - inbound 7 of 30 = 23.3% strict (15 of 30 = 50.0% including IN_PROGRESS); outbound 70 of 110 = 63.6%. 111 outbound appointments were pulled for the day; APPT-6048842 carries no appointmentActions, so the documented exclusion leaves the 110 appointments that do carry a load object as the denominator",
} as const;
export const lastBookedDayScheduleRederived = true;

// Last completed operating day that actually carried a scheduled OUTBOUND set (2026-12-14 PT) -
// re-read by this pull, kept in its own object so the 63.6% outbound figure can never be read as
// today's or as last night's result. The strict inbound count is 7 of 30: the 30 inbound
// appointments carry {"IN_PROGRESS": 8, "IMPORTED": 7, "CLOSED": 7, "FORCE_CLOSED": 8}. The outbound side is
// 70 of 110 loads at SHIPPED or LOADED ({"SHIPPED": 66, "LOADED": 4, "NEW": 38, "LOADING": 1, "CANCELLED": 1}).
export const priorOperatingDaySchedule = {
  dayPT: "2026-12-14",
  inboundOrders: 30,
  inboundReceived: 7,
  pctInboundReceived: 23.3,
  inboundStatusBreakdown: {"IN_PROGRESS": 8, "IMPORTED": 7, "CLOSED": 7, "FORCE_CLOSED": 8},
  outboundOrders: 110,
  outboundLoaded: 70,
  pctOutboundLoaded: 63.6,
  note: "re-read on 2026-12-15 06:48:03 AM PT; inbound 7 of 30 = 23.3% strict (15 of 30 = 50.0% including IN_PROGRESS), outbound 70 of 110 = 63.6%. Receipts and loads are live WMS records and keep moving after the appointment day closes, so this day is expected to differ from the reading taken on 2026-12-14. The filter and the status sets are unchanged; the previous snapshot's 111 outbound denominator included an appointment with no appointmentActions, which the documented rule excludes",
} as const;
export const priorOperatingDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 2026-12-15 PT carries 82 scheduled OUTBOUND appointments facility-wide, so the loaded rate is computed and published as 0 of 82 = 0.0% (numerator = loads at SHIPPED or LOADED). It is an in-progress figure at 2026-12-15 06:48:03 AM PT, not a result for the day.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 18 inbound appointments' receipts: {"IMPORTED": 18, "OPEN": 1}.
// Load status mix across the 82 outbound loads: {"NEW": 75, "WINDOW_CHECKIN_DONE": 7}.
export const facilityWideReceiptsCreated = 18; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 82; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 0; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-15T00:00:00", "2026-12-15T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 103, inbound: 19, outbound: 84, cancelLed: 3, noAppointmentActions: 1 },
  // status mixes below are the published (excluded rows removed) set
  statusBreakdown: {
    inbound: {"IMPORTED": 18, "OPEN": 1},
    outbound: {"NEW": 75, "WINDOW_CHECKIN_DONE": 7},
  },
  gurunanda: { appointments: 22, inbound: 2, outbound: 20 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks. No task on these 23 doors has
// started on 2026-12-15 PT yet at this snapshot (the 11 live tasks all started on 2026-12-14 or earlier), so both
// denominators are 0 and neither percentage is published rather than asserted as 0%.
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: false,
  load: {
    startedToday: 0,
    closed: 0,
    inProgress: 0,
    pctClosed: null,
  },
  receive: {
    published: false,
    startedToday: 0,
    closed: 0,
    inProgress: 0,
    pctClosed: null,
    reason: "0 receive tasks have started on 2026-12-15 PT by this snapshot, so there is no denominator",
  },
  reason: "No LOAD or RECEIVE task on these 23 doors has started on 2026-12-15 PT by 2026-12-15 06:48:03 AM PT (0 LOAD, 0 RECEIVE), so completion cannot be expressed as a rate and no percentage is published",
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
  liveOutTaskIds: ["TASK-5447429", "TASK-5447254", "TASK-5447042"],
  liveInTaskIds: [],
  closedToday: 0,
  closedTodayOut: 0,
  closedTodayIn: 0,
  closedTodayTaskIds: [],
  transactionsToday: 3,
  arnulfoLiveBay4Tasks: 4,
  arnulfoLiveBay4Gurunanda: 3,
  arnulfoLiveBay4OtherCustomers: 1,
  gurunandaLiveBay4Load: 3,
  gurunandaLiveBay4Receive: 6,
  gurunandaLiveBay4Total: 9,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's 1 other live Bay-4 task(s) (TASK-5438792 DOCK58 ORG-585450) sit outside the GURUNANDA scope. No GURUNANDA LOAD or RECEIVE task assigned to Arnulfo has closed on 2026-12-15 PT by this snapshot, so the named filter's transaction count for the day is 3 live out + 0 live in + 0 closed out + 0 closed in = 3.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (10 of 10). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 11 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-15 06:48:03 AM PT: 3 LOAD + 8
// RECEIVE (9 GURUNANDA + 2 other customer). Anomalies on these rows are kept in place and flagged,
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
  { taskId: "TASK-5446931", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5446931 - Fatima ponce (assigneeUserId 2053885581368619009) - IN_PROGRESS - RECEIVE - start 2026-12-14 13:57:19 - entry ET-1193131 - receipt(s): RN-197212 - customer ORG-655875 - door DOCK50",
    assignee: "Fatima ponce", door: "DOCK50" },
  { taskId: "TASK-5446938", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5446938 - Fatima ponce (assigneeUserId 2053885581368619009) - NEW - RECEIVE - start no startTime - entry ET-1193133 - receipt(s): RN-197213 - customer ORG-655875 - door DOCK56",
    assignee: "Fatima ponce", door: "DOCK56" },
  { taskId: "TASK-5447042", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447042 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-14 11:52:32 - entry ET-1193169 - load(s): LOAD-5046820, LOAD-5046819, LOAD-5046818, LOAD-5046816, LOAD-5046761 - customer ORG-655875 - door DOCK54",
    assignee: "ARNULFO MUNGUIA", door: "DOCK54" },
  { taskId: "TASK-5447254", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447254 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-14 15:18:32 - entry ET-1193372 - load(s): LOAD-5046817, LOAD-5046754 - customer ORG-655875 - door DOCK52",
    assignee: "ARNULFO MUNGUIA", door: "DOCK52" },
  { taskId: "TASK-5447382", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5447382 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-14 17:56:16 - entry ET-1193468 - receipt(s): RN-5012109 - customer ORG-655875 - door DOCK59",
    assignee: "DANIELA GONZALEZ", door: "DOCK59" },
  { taskId: "TASK-5447421", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5447421 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-14 21:50:49 - entry ET-1193537 - receipt(s): RN-5012089 - customer ORG-655875 - door DOCK67",
    assignee: "DANIELA GONZALEZ", door: "DOCK67" },
  { taskId: "TASK-5447429", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5447429 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-14 22:34:21 - entry ET-1193556 - load(s): LOAD-5046798, LOAD-5046797 - customer ORG-655875 - door DOCK51",
    assignee: "ARNULFO MUNGUIA", door: "DOCK51" },
];
