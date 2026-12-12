/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-12 6:36:00 AM PT (2026-12-12T14:36:00.000Z).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Pull window on the clock: 2026-12-12 06:21-06:36 PT.
 *   Surfaces: /wms-bam/location/dock/search-by-paging (all 23 DOCKs re-read);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (statuses NEW /
 *   IN_PROGRESS / EXCEPTION facility-wide - 45 LOAD and 81 RECEIVE rows returned, then filtered to
 *   the 23 DOCK location ids); /wms-bam/entry-ticket/search-by-paging status "Window Checked In"
 *   (the whole 46,655-row population was paged in full, 24 pages of 2,000, 3,030 of those rows sit
 *   on the 23 Bay-4 doors); /wms-bam/appointment/search-by-paging with appointmentTimePeriod for
 *   2026-12-12, 2026-12-11 and 2026-12-10 (this filter DOES narrow - a from/to pair returns 3 rows
 *   for 2026-12-12 against 51,859 for the unfiltered table); /wms-bam/outbound/order/search-by-paging
 *   (customer ORG-655875, status PLANNED).
 *
 * TIMESTAMP SEMANTICS - unchanged: with the `item-time-zone: America/Los_Angeles` header (what
 *   src/lib/wms-loader.ts sends) WISE returns FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Every timestamp below was normalised explicitly and is printed as PT - do NOT apply
 *   another zone shift.
 *
 * DEFINITIONS IN FORCE (unchanged from the previous snapshot):
 *   DOOR OCCUPANCY - a door is OCCUPIED when an entry ticket whose OWN dock field is that door is
 *     still "Window Checked In" AND the work behind it is still open: the ticket's own
 *     loadTask/receiveTask when WISE returns one, otherwise an open task (NEW / IN_PROGRESS /
 *     EXCEPTION) on the same door naming the ticket's entry id or carrying one of its receipt /
 *     load numbers. A ticket whose referencing tasks are all CLOSED / FORCE_CLOSED is "ticket open
 *     / work closed", NOT occupancy. The dock-master `dockStatus` flag is NOT used for the KPI
 *     because it is stale; disagreements are flagged as anomalies and the flag count is published
 *     separately as dockFlagOccupiedCount. Both readings are published, neither is substituted.
 *     AT THIS SNAPSHOT: 10 of 23 doors occupied. The flag reads OCCUPIED on 17 doors, only 8 of
 *     which carry live work; 2 live-occupied doors (DOCK58, DOCK61) are flagged AVAILABLE.
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (0 at this snapshot - no Bay-4 door reads RESERVED); Available = everything else, including
 *     doors whose flag still reads OCCUPIED with no live job (flagged anomaly = true rather than
 *     reported as occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 12 active = 7 RECEIVE +
 *     5 LOAD on 11 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry NO
 *     dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time.
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 10 of 23 = 43.5%
 *     (DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK67, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 17 of 23 (0 doors at RESERVED).
 *   - Active Bay-4 tasks: 12 = 7 RECEIVE + 5 LOAD on 11 doors. GURUNANDA 10, KARAKA, LLC 2.
 *   - Assignments by assignee, all customers: 12 = ARNULFO MUNGUIA 6, DANIELA GONZALEZ 3, then
 *     julian rios / Jorge Antonio Franco / daira gonzalez on 1 each.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 10 = ARNULFO MUNGUIA 5, DANIELA GONZALEZ 3,
 *     then Jorge Antonio Franco / daira gonzalez on 1 each.
 *   - Appointments 2026-12-12 PT (facility-wide): 3 = 3 INBOUND + 0 OUTBOUND. All 3 are GURUNANDA
 *     and all 3 are NOT_CONFIRMED. It is 6:36 AM on a Saturday, so the booked day has barely started.
 *   - % scheduled inbounds received: 0 of 3 = 0.0% (the 3 receipts behind those appointments all
 *     read IMPORTED; including IN_PROGRESS: 0 of 3 = 0.0%).
 *   - % scheduled outbounds loaded: NOT COMPUTABLE today - the denominator is 0 (no OUTBOUND
 *     appointment is booked for 2026-12-12). Nothing is substituted for it.
 *   - Last booked day 2026-12-11 PT (re-read by this pull): 140 = 29 INBOUND + 111 OUTBOUND.
 *     Inbounds received 3 of 29 = 10.3% (13 of 29 = 44.8% including IN_PROGRESS); outbounds loaded
 *     98 of 111 = 88.3% (an appointment counts as loaded when at least one of its loads is SHIPPED
 *     or LOADED; WISE returns both states in mixed casing and both are matched).
 *   - 2026-12-10 PT (re-read): 156 = 31 INBOUND + 125 OUTBOUND; inbounds received 14 of 31 = 45.2%
 *     (20 of 31 = 64.5% including IN_PROGRESS); outbounds loaded 115 of 125 = 92.0%.
 *   - GURUNANDA on 2026-12-11 PT: 20 appointments = 6 INBOUND + 14 OUTBOUND; inbounds received 0 of
 *     6; outbounds loaded 12 of 14 = 85.7%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 128.
 *   - Bay-4 tickets: 3,030 still "Window Checked In" on these 23 doors, of which only 11 back live
 *     work - 3,019 are stale (tickets are routinely never checked out).
 *   - PULL TIMING: 6:36 AM PT on a Saturday. Door occupancy and the task board are overnight
 *     carry-over; the two schedule rates are start-of-day figures (and the outbound one has no
 *     denominator). 2026-12-11 PT is published as lastBookedDaySchedule for comparison.
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - % scheduled outbounds loaded for 2026-12-12: denominator 0. No percentage is asserted.
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed-task counts for today (including the closed leg of the named Guru filter): the task
 *     search endpoints' start/end time filters are NOT honoured consistently (load-task
 *     endTimePeriod returns the entire 23,875-row table; receive-task endTimePeriod returns 0 rows
 *     while 18,719 rows carry an endTime). No closed-today count is asserted; the previous
 *     snapshot's closed figures are not carried into today's numbers.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped at 6,200 rows per task type); prior reconciliation figures carried forward,
 *     rederived: false.
 *   - Door-scoped completion for today: not re-derived - 0 of the 12 active Bay-4 tasks carry a
 *     start date of 2026-12-12, and closed-task time filters are unreliable (above).
 *
 * RE-CHECKED IN THIS PULL
 *   - "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name (no WMS field carries
 *     YMS task names). It remains a documented OPERATIONAL filter - customer GURUNANDA
 *     (ORG-655875) + assignee ARNULFO MUNGUIA (userId 89), LOAD (live out) / RECEIVE (live in) at
 *     DOCK50-DOCK72 - and every count it produces is listed in namedTaskResolution.
 *   - All 23 dock locations re-read one by one; NONE carries dockStatus RESERVED at this snapshot.
 *   - The dock-master `entryId` link does not point at another Bay-4 door's ticket for any of the
 *     23 doors at this snapshot, so the cross-registration anomaly of the previous snapshot does
 *     not reproduce. Those doors were read from their own tickets, not from the dock-master link.
 *
 * KNOWN ANOMALIES (kept visible, never excluded from a count; 13 doors flagged:
 *   DOCK50, DOCK57, DOCK58, DOCK59, DOCK60, DOCK61, DOCK62, DOCK63, DOCK66, DOCK69, DOCK70, DOCK71, DOCK72)
 *   - Flag OCCUPIED with no live job (9): DOCK57, DOCK59, DOCK60, DOCK62, DOCK63, DOCK66, DOCK70,
 *     DOCK71, DOCK72.
 *   - Live-occupied while the flag is not OCCUPIED (2): DOCK58, DOCK61 (both AVAILABLE).
 *   - Open work with no checked-in ticket: DOCK50 (TASK-5090739, whose ticket ET-1027622 is not in
 *     "Window Checked In") - the door is NOT counted occupied.
 *   - Two live tickets on one door: DOCK69 (ET-1192740 checked in 2026-12-11 22:48, ET-1162686
 *     checked in 2026-09-30 10:46).
 *   - Long-running live tickets, counted occupied by the rule but flagged as data hygiene:
 *     DOCK69 72d 19h 49m since 2026-09-30 10:46, DOCK65 17d 20h 59m since 2026-11-25 06:20,
 *     DOCK58 7d 21h 50m since 2026-12-04 08:45, DOCK61 2d 15h 6m since 2026-12-09 15:29.
 *   - 3,019 of the 3,030 tickets on these 23 doors are still "Window Checked In" although their
 *     work is closed - tickets are routinely never checked out.
 *   - DOCK50 still carries TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 and still
 *     IN_PROGRESS although its receipt RN-5002143 already reads CLOSED - over a year stale.
 *   - All 5 open GURUNANDA LOAD tasks are loadMode PRE_LOAD: at 6:36 AM PT there is no open
 *     LIVE_LOAD ("live out") task at Bay 4. The LOAD count and the PRE_LOAD split are both published.
 *
 * Do NOT fabricate, estimate, or guess any metric.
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
  utc: "2026-12-12T14:36:00.000Z",
  localPT: "2026-12-12 6:36:00 AM PT",
  dayPT: "2026-12-12",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 128;
export const plannedGurunandaOrderCountRederived = true;
// Door Utilisation - all 23 doors. Occupied 10 - Reserved 0 - Available 13 - stale-ticket doors 12
// - clear 0. Durations run from each occupied door's earliest live ticket window check-in to the
// snapshot; doors without live occupancy carry no duration.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Available", assignee: "daira gonzalez", customer: "GURUNANDA, LLC", taskIds: ["TASK-5090739"],
    duration: "No live occupancy (open work with no checked-in ticket) - dock AVAILABLE, space EMPTY - 1 open task(s): TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS (GURUNANDA, LLC) - 174 stale tickets - ANOMALY: open work with no checked-in ticket",
    anomaly: true },
  { door: "DOCK51", status: "Occupied", assignee: "ARNULFO MUNGUIA", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445095"],
    duration: "0d 21h 23m occupied (entry ET-1192251 window check-in 2026-12-11 09:12 PT) - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5445095 ARNULFO MUNGUIA LOAD IN_PROGRESS (GURUNANDA, LLC) - 170 stale tickets",
    anomaly: false },
  { door: "DOCK52", status: "Occupied", assignee: "ARNULFO MUNGUIA", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445734"],
    duration: "0d 14h 0m occupied (entry ET-1192618 window check-in 2026-12-11 16:35 PT) - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5445734 ARNULFO MUNGUIA LOAD IN_PROGRESS (GURUNANDA, LLC) - 215 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Occupied", assignee: "ARNULFO MUNGUIA", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445709"],
    duration: "0d 14h 51m occupied (entry ET-1192590 window check-in 2026-12-11 15:44 PT) - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5445709 ARNULFO MUNGUIA LOAD IN_PROGRESS (GURUNANDA, LLC) - 210 stale tickets",
    anomaly: false },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445265"],
    duration: "0d 19h 40m occupied (entry ET-1192349 window check-in 2026-12-11 10:55 PT) - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5445265 ARNULFO MUNGUIA LOAD IN_PROGRESS (GURUNANDA, LLC) - 237 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Occupied", assignee: "ARNULFO MUNGUIA", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445706"],
    duration: "0d 15h 1m occupied (entry ET-1192576 window check-in 2026-12-11 15:34 PT) - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5445706 ARNULFO MUNGUIA LOAD IN_PROGRESS (GURUNANDA, LLC) - 240 stale tickets",
    anomaly: false },
  { door: "DOCK56", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 218 stale tickets",
    anomaly: false },
  { door: "DOCK57", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 186 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA", customer: "KARAKA, LLC", taskIds: ["TASK-5438792"],
    duration: "7d 21h 50m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT) - dock AVAILABLE, space OCCUPIED - 1 open task(s): TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS (KARAKA, LLC) - 141 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK59", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 124 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Occupied", assignee: "DANIELA GONZALEZ", customer: "GURUNANDA, LLC", taskIds: ["TASK-5443625"],
    duration: "2d 15h 6m occupied (entry ET-1191293 window check-in 2026-12-09 15:29 PT) - dock AVAILABLE, space OCCUPIED - 1 open task(s): TASK-5443625 DANIELA GONZALEZ RECEIVE IN_PROGRESS (GURUNANDA, LLC) - 89 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 98 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK64", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 104 stale tickets",
    anomaly: false },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "17d 20h 59m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT) - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5429183 julian rios RECEIVE IN_PROGRESS (KARAKA, LLC) - 119 stale tickets",
    anomaly: false },
  { door: "DOCK66", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 101 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK67", status: "Occupied", assignee: "DANIELA GONZALEZ", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445794"],
    duration: "0d 12h 22m occupied (entry ET-1192659 window check-in 2026-12-11 18:13 PT) - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5445794 DANIELA GONZALEZ RECEIVE IN_PROGRESS (GURUNANDA, LLC) - 104 stale tickets",
    anomaly: false },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 84 stale tickets",
    anomaly: false },
  { door: "DOCK69", status: "Occupied", assignee: "DANIELA GONZALEZ + Jorge Antonio Franco", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445838", "TASK-5381972"],
    duration: "72d 19h 49m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT) - dock OCCUPIED, space OCCUPIED - 2 open task(s): TASK-5445838 DANIELA GONZALEZ RECEIVE IN_PROGRESS (GURUNANDA, LLC); TASK-5381972 Jorge Antonio Franco RECEIVE NEW (GURUNANDA, LLC) - 69 stale tickets - ANOMALY: 2 live tickets on one door (ET-1162686 checked in 2026-09-30 10:46, ET-1192740 checked in 2026-12-11 22:48); long-running live ticket ET-1162686 (72d 19h 49m) - data hygiene",
    anomaly: true },
  { door: "DOCK70", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 63 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK71", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 44 stale tickets - ANOMALY: flag OCCUPIED with no live job",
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
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 47.8 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 56.5 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 56.5 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 17; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 0; // `dockStatus` = RESERVED, flag only (none at this snapshot)
export const dockFlagMatchingLive = 8; // flagged OCCUPIED and live: DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK65, DOCK67, DOCK69
export const doorsOccupiedLive = 10;
export const doorsTicketOpenWorkClosed = 12;
export const doorsOpenTaskNoTicket = 1; // DOCK50
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 12 total = 7 RECEIVE + 5 LOAD on 11 doors (DOCK50, DOCK51, DOCK52, DOCK53,
// DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK67, DOCK69 - DOCK69 carries two). GURUNANDA scope 10;
// ORG-585450 (KARAKA, LLC) 2.
export const bay4AllCustomerActiveTaskCount = 12;
export const bay4AllCustomerActiveReceiveCount = 7;
export const bay4AllCustomerActiveLoadCount = 5;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 10. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 5 },
  { name: "DANIELA GONZALEZ", taskCount: 3 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 12 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 6 },
  { name: "DANIELA GONZALEZ", taskCount: 3 },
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-12 PT: 0 outbound : 3 inbound of 3
// appointments. Appointment-level and facility-wide by necessity - appointments carry no dock/bay
// field, so no Bay-4-scoped version exists. Labels stay exactly "Outbound"/"Inbound";
// OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 0, total: 3 },
  { label: "Inbound", count: 3, total: 3 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 0, total: 3 },
  { label: "Inbound", count: 3, total: 3 },
];

// Surrounding days, re-read by this pull.
export const appointmentDayContext = {
  dayPT: "2026-12-12",
  day: { inbound: 3, outbound: 0, total: 3 },
  carriedForward: {
    "2026-12-11": { inbound: 29, outbound: 111, total: 140 },
    "2026-12-10": { inbound: 31, outbound: 125, total: 156 },
  },
  note: "All three days were re-read by this pull through appointmentTimePeriod, which does narrow. The 2026-12-11 read is 140 (29 IN + 111 OUT) against 142 (31 IN + 111 OUT) at the previous 2:57 PM snapshot, and 2026-12-10 is 156 (31 IN + 125 OUT) against 157 (31 IN + 126 OUT): appointment records were edited between the two reads. These are the re-read values, not carried forward.",
} as const;

// Mix of the 12 ACTIVE Bay-4 tasks (door-scoped, physical): 5 LOAD (outbound) + 7 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 5, total: 12 },
  { label: "Inbound", count: 7, total: 12 },
];

// Schedule Data - facility-wide, 2026-12-12 PT, 6:36 AM. Denominators are the day's appointment
// counts, because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 3 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero (3).";
export const outboundScheduleAvailable = false; // 0 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 3;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 0;
export const scheduledOutboundLoaded = 0;
export const pctScheduledInboundReceived = 0.0;
export const pctScheduledOutboundLoaded: number | null = null;
// Receipt at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 0;
export const pctScheduledInboundReceivedIncludingInProgress = 0.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 3;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 0;
export const gurunandaScheduledOutboundLoaded = 0;
export const pctGurunandaScheduledOutboundLoaded: number | null = null;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-11 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-11",
  inboundOrders: 29,
  inboundReceived: 3,
  pctInboundReceived: 10.3,
  inboundStatusBreakdown: {"IMPORTED": 13, "IN_PROGRESS": 10, "OPEN": 3, "CLOSED": 2, "TASK_COMPLETED": 1},
  outboundOrders: 111,
  outboundLoaded: 98,
  pctOutboundLoaded: 88.3,
  note: "re-read on 2026-12-12 6:36:00 AM PT - inbound 3 of 29 = 10.3% strict (13 of 29 = 44.8% including IN_PROGRESS), outbound 98 of 111 = 88.3% (loads at SHIPPED or LOADED)",
} as const;
export const lastBookedDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Today (2026-12-12 PT) has 0 scheduled OUTBOUND appointments as of 6:36 AM, so the rate has no denominator. No value is substituted; see lastBookedDaySchedule for 2026-12-11 (98 of 111 = 88.3%).";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 3 inbound appointments' receipts: IMPORTED 3. No OUTBOUND
// appointment exists today, so there is no load status mix to report.
export const facilityWideReceiptsCreated = 3; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 0; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 0; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-12T00:00:00", "2026-12-12T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 3, inbound: 3, outbound: 0, cancelLed: 0 },
  statusBreakdown: {
    inbound: {"NOT_CONFIRMED": 3},
    outbound: {},
  },
  gurunanda: { appointments: 3, inbound: 3, outbound: 0 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion for the snapshot day: NOT re-derived. None of the 12 active Bay-4 tasks
// carries a start date of 2026-12-12 (they are overnight carry-over), and the task endpoints'
// closed-window filters are not honoured consistently (load-task endTimePeriod returns all 23,875
// rows; receive-task endTimePeriod returns 0 rows while 18,719 rows carry an endTime).
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: false,
  load: { startedToday: 0, closed: null, inProgress: null, pctClosed: null },
  receive: { startedToday: 0, closed: null, inProgress: null, pctClosed: null,
    reason: "no Bay-4 task started on 2026-12-12 as of 6:36 AM PT" },
  reason: "not re-derived at this snapshot: the day is under 7 hours old, 0 of 12 active Bay-4 tasks carry a 2026-12-12 start date, and closed-task time filters on /wms-bam/outbound/load-task and /wms-bam/inbound/receive-task are unreliable. Nothing is estimated.",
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
  liveOut: 5,
  liveIn: 0,
  liveOutTaskIds: ["TASK-5445095", "TASK-5445734", "TASK-5445709", "TASK-5445265", "TASK-5445706"],
  liveInTaskIds: [],
  liveOutLoadModeSplit: { PRE_LOAD: 5, LIVE_LOAD: 0 },
  closedToday: null,
  closedTodayRederived: false,
  transactionsToday: 5,
  arnulfoLiveBay4Tasks: 6,
  arnulfoLiveBay4Gurunanda: 5,
  arnulfoLiveBay4OtherCustomers: 1,
  gurunandaLiveBay4Load: 5,
  gurunandaLiveBay4Receive: 5,
  gurunandaLiveBay4Total: 10,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. All 5 matched LOAD tasks are loadMode PRE_LOAD and already IN_PROGRESS with their loads at LOADED - there is no open LIVE_LOAD ('live out') task at Bay 4 at 6:36 AM PT. Arnulfo's other live Bay-4 task (TASK-5438792 DOCK58 RECEIVE) belongs to KARAKA, LLC and sits outside the GURUNANDA scope. Closed-side counts for 2026-12-12 are not asserted: the closed-task time filters are unreliable, so transactionsToday covers the 5 live rows only and is not a day total.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (10 of 10). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 12 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-12 6:36:00 AM PT: 5 LOAD + 7
// RECEIVE (10 GURUNANDA + 2 other customer). Anomalies on these rows are kept in place and flagged,
// never dropped or reassigned.
export const assignments: TaskRecord[] = [
  { taskId: "TASK-5090739", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 - daira gonzalez (assigneeUserId 1948070158297014492) - IN_PROGRESS - RECEIVE - start 2025-10-21 13:21 - receipt(s): RN-5002143 (CLOSED) - customer ORG-655875 - door DOCK50",
    assignee: "daira gonzalez", door: "DOCK50" },
  { taskId: "TASK-5445095", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445095 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 15:58 - load(s): LOAD-5046661 (LOADED) - customer ORG-655875 - door DOCK51",
    assignee: "ARNULFO MUNGUIA", door: "DOCK51" },
  { taskId: "TASK-5445734", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445734 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 17:09 - load(s): LOAD-5046749 (LOADED) - customer ORG-655875 - door DOCK52",
    assignee: "ARNULFO MUNGUIA", door: "DOCK52" },
  { taskId: "TASK-5445709", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445709 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 15:46 - load(s): LOAD-5046663 (LOADED) - customer ORG-655875 - door DOCK53",
    assignee: "ARNULFO MUNGUIA", door: "DOCK53" },
  { taskId: "TASK-5445265", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445265 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 15:04 - load(s): LOAD-5046755 (LOADED), LOAD-5046666 (LOADED), LOAD-5046757 (LOADED), LOAD-5046756 (LOADED), LOAD-5046758 (LOADED) - customer ORG-655875 - door DOCK54",
    assignee: "ARNULFO MUNGUIA", door: "DOCK54" },
  { taskId: "TASK-5445706", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445706 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 17:53 - load(s): LOAD-5046660 (LOADED) - customer ORG-655875 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07 10:27 - receipt(s): RN-194357 (IN_PROGRESS) - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5443625", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5443625 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-10 21:23 - receipt(s): RN-5011851 (IN_PROGRESS) - customer ORG-655875 - door DOCK61",
    assignee: "DANIELA GONZALEZ", door: "DOCK61" },
  { taskId: "TASK-5429183", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5429183 - julian rios (assigneeUserId 1988318610789830658) - IN_PROGRESS - RECEIVE - start 2026-11-25 06:20 - receipt(s): RN-195876 (IN_PROGRESS), RN-195671 (IN_PROGRESS) - customer ORG-585450 - door DOCK65",
    assignee: "julian rios", door: "DOCK65" },
  { taskId: "TASK-5445794", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445794 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-11 18:14 - receipt(s): RN-5012092 (IN_PROGRESS) - customer ORG-655875 - door DOCK67",
    assignee: "DANIELA GONZALEZ", door: "DOCK67" },
  { taskId: "TASK-5445838", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445838 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-11 22:50 - receipt(s): RN-5011857 (IN_PROGRESS) - customer ORG-655875 - door DOCK69",
    assignee: "DANIELA GONZALEZ", door: "DOCK69" },
  { taskId: "TASK-5381972", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 - Jorge Antonio Franco (assigneeUserId 2060441422549078018) - NEW - RECEIVE - start no startTime - receipt(s): RN-5010583 (IMPORTED) - customer ORG-655875 - door DOCK69",
    assignee: "Jorge Antonio Franco", door: "DOCK69" },
];
