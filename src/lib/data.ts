/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-11 2:57:00 PM PT (2026-12-11T22:57:00.000Z).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Surfaces: /wms/wms-location/search-by-paging (one `name` query per door, all 23 DOCKs);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (NEW /
 *   IN_PROGRESS / EXCEPTION facility-wide, then filtered to the 23 DOCK location ids);
 *   /wms-bam/entry-ticket/search-by-paging (status "Window Checked In", paged in full - all
 *   46,605 rows of that status were scanned, 3,021 of them on the 23 Bay-4 doors); each
 *   appointment's own receipt/load status; /wms-bam/appointment/search-by-paging (2026-12-11 PT,
 *   plus 2026-12-10 and 2026-12-09 for context); /wms-bam/outbound/order/search-by-paging.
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
 *     AT THIS SNAPSHOT: 7 of 23 doors occupied. The flag reads OCCUPIED on 16 doors, only 6 of
 *     which carry live work; 1 live-occupied door (DOCK55) is not flagged OCCUPIED.
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (3 at this snapshot - DOCK50, DOCK53, DOCK56); Available = everything else, including doors
 *     whose flag still reads OCCUPIED with no live job (flagged anomaly = true rather than
 *     reported as occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 9 active = 6 RECEIVE +
 *     3 LOAD on 8 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry NO
 *     dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time.
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 7 of 23 = 30.4%
 *     (DOCK51, DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 16 of 23 (3 doors at RESERVED).
 *   - Active Bay-4 tasks: 9 = 6 RECEIVE + 3 LOAD on 8 doors.
 *   - Assignments by assignee, all customers: 9 = ARNULFO MUNGUIA 4, then 5 assignees on 1 each.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 6 = ARNULFO MUNGUIA 2, then 4 on 1 each.
 *   - Appointments 2026-12-11 PT (facility-wide): 142 = 31 INBOUND + 111 OUTBOUND + 0 CANCEL-led.
 *     GURUNANDA subset: 22 = 8 IN + 14 OUT.
 *   - % scheduled inbounds received: 3 of 31 = 9.7% (incl. IN_PROGRESS: 11 of 31 = 35.5%).
 *   - % scheduled outbounds loaded: 77 of 111 = 69.4% (an appointment counts as loaded when at
 *     least one of its loads is SHIPPED or LOADED; WISE returns both states in mixed casing -
 *     "Shipped" / "SHIPPED", "Loaded" / "LOADED" - and both are matched).
 *   - GURUNANDA: inbounds received 0 of 8; outbounds loaded 10 of 14 = 71.4%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 147.
 *   - Bay-4 tasks closed on 2026-12-11 PT: 11 = 9 LOAD + 2 RECEIVE.
 *   - PULL TIMING: 2:57 PM PT, mid-afternoon, so the two schedule rates are mid-day figures, not
 *     end-of-day results. 2026-12-10 PT (last completed day) is published as lastBookedDaySchedule
 *     for comparison: inbounds 35.5%, outbounds 91.3%.
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped at 6,200 rows per task type); prior reconciliation figures carried
 *     forward, rederived: false.
 *   - Door-scoped completion is a partial-day, very small sample (7 LOAD / 2 RECEIVE tasks
 *     started at these doors on the day) - published with its denominators, never as a stable rate.
 *   - The appointment list's own date filter is a no-op (a from/to filter still returns the whole
 *     table), so each day was located by binary-searching the appointmentTime-sorted list.
 *   - The entry-ticket endpoint accepts no dock filter and its page size caps at 2,000, so the
 *     full "Window Checked In" population (46,605 rows) was paged 24 times and filtered client
 *     side to the 23 Bay-4 dock ids (3,021 rows).
 *
 * RE-CHECKED IN THIS PULL
 *   - "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name (no WMS field carries
 *     YMS task names). It remains a documented OPERATIONAL filter - customer GURUNANDA
 *     (ORG-655875) + assignee ARNULFO MUNGUIA (userId 89), LOAD (live out) / RECEIVE (live in) at
 *     DOCK50-DOCK72 - and every count it produces is listed in namedTaskResolution.
 *   - All 23 dock locations re-read one by one; 3 carry dockStatus RESERVED (DOCK50, DOCK53,
 *     DOCK56).
 *   - A ticket counts as registered to a door only when the ticket's OWN dock field matches. The
 *     dock-master `entryId` link is wrong on 5 doors at this snapshot (DOCK50 -> DOCK38,
 *     DOCK53 -> DOCK6, DOCK56 -> DOCK55, DOCK67 -> DOCK64, DOCK71 -> DOCK63); those doors were
 *     read from their own tickets instead.
 *
 * KNOWN ANOMALIES (kept visible, never excluded from a count; 16 doors flagged:
 *   DOCK50, DOCK53, DOCK55, DOCK56, DOCK58, DOCK59, DOCK60, DOCK63, DOCK64, DOCK66, DOCK67,
 *   DOCK68, DOCK69, DOCK70, DOCK71, DOCK72)
 *   - Flag OCCUPIED with no live job (10): DOCK59, DOCK60, DOCK63, DOCK64, DOCK66, DOCK67,
 *     DOCK68, DOCK70, DOCK71, DOCK72.
 *   - Live-occupied while the flag is not OCCUPIED: DOCK55 (AVAILABLE).
 *   - Open work with no checked-in ticket: DOCK50 (TASK-5090739, whose ticket ET-1027622 is "Dock
 *     Checked In", not "Window Checked In") - the door is NOT counted occupied.
 *   - dock-master entryId registered to another door's ticket (5): DOCK50, DOCK53, DOCK56,
 *     DOCK67, DOCK71.
 *   - Two live tickets on one door: DOCK58 (ET-1188647 checked in 2026-12-04, ET-1192489 checked
 *     in 2026-12-11).
 *   - Long-running live ticket, counted occupied by the rule but flagged as data hygiene:
 *     DOCK69 72d 4h 10m since 2026-09-30 10:46. DOCK65 (17d 5h 20m) and DOCK58 (7d 6h 11m) are
 *     aged but below the 30-day flagging threshold.
 *   - 3,013 of the 3,021 tickets on these 23 doors are still "Window Checked In" although their
 *     work is closed - tickets are routinely never checked out.
 *   - DOCK50 carries TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 and still
 *     IN_PROGRESS although its receipt already reads CLOSED - over a year stale.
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
  utc: "2026-12-11T22:57:00.000Z",
  localPT: "2026-12-11 2:57:00 PM PT",
  dayPT: "2026-12-11",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 147;
export const plannedGurunandaOrderCountRederived = true;

// Door Utilisation - all 23 doors. Occupied 7 - Reserved 3 - Available 13 - stale-ticket doors 13
// - clear 0. Durations run from each occupied door's earliest live ticket window check-in to the
// snapshot; doors without live occupancy carry no duration.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Reserved", assignee: null, customer: null, taskIds: ["TASK-5090739"],
    duration: "No live occupancy (open work with no checked-in ticket) - dock RESERVED, space OCCUPIED - 1 open task: TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - 174 stale tickets - dock-master entryId ET-1192518 is registered to DOCK38, not this door - ANOMALY: open work with no checked-in ticket; dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK51", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445095"],
    duration: "5h 44m occupied (entry ET-1192251 window check-in 2026-12-11 09:12 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445095 ARNULFO MUNGUIA LOAD NEW - 170 stale tickets",
    anomaly: false },
  { door: "DOCK52", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 215 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Reserved", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock RESERVED, space EMPTY - 0 open task(s) - 210 stale tickets - dock-master entryId ET-1192454 is registered to DOCK6, not this door - ANOMALY: dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445265"],
    duration: "4h 1m occupied (entry ET-1192349 window check-in 2026-12-11 10:55 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5445265 ARNULFO MUNGUIA LOAD NEW - 237 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Occupied", assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5445114"],
    duration: "5h 32m occupied (entry ET-1192267 window check-in 2026-12-11 09:24 PT) - dock AVAILABLE, space OCCUPIED - 1 open task: TASK-5445114 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 239 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK56", status: "Reserved", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock RESERVED, space OCCUPIED - 0 open task(s) - 218 stale tickets - dock-master entryId ET-1192494 is registered to DOCK55, not this door - ANOMALY: dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK57", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 186 stale tickets",
    anomaly: false },
  { door: "DOCK58", status: "Occupied", assignee: "ENRIQUE HIGAREDA (LOAD IN_PROGRESS) + ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC, KARAKA, LLC", taskIds: ["TASK-5445528", "TASK-5438792"],
    duration: "7d 6h 11m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT) - dock OCCUPIED, space OCCUPIED - 2 open tasks: TASK-5445528 ENRIQUE HIGAREDA LOAD IN_PROGRESS; TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 2 live tickets: ET-1188647 (2026-12-04 08:45), ET-1192489 (2026-12-11 13:39) - 141 stale tickets - ANOMALY: two live tickets on the door",
    anomaly: true },
  { door: "DOCK59", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 98 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 123 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5443625"],
    duration: "1d 23h 27m occupied (entry ET-1191293 window check-in 2026-12-09 15:29 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5443625 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 89 stale tickets",
    anomaly: false },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 99 stale tickets",
    anomaly: false },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 98 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK64", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 103 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "17d 5h 20m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5429183 julian rios RECEIVE IN_PROGRESS - 119 stale tickets",
    anomaly: false },
  { door: "DOCK66", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 100 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK67", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 104 stale tickets - dock-master entryId ET-1188754 is registered to DOCK64, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 83 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK69", status: "Occupied", assignee: "Jorge Antonio Franco (RECEIVE NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5381972"],
    duration: "72d 4h 10m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 69 stale tickets - ANOMALY: live ticket aged 72d 4h 10m (data hygiene); still counted occupied by the stated rule",
    anomaly: true },
  { door: "DOCK70", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 63 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK71", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 44 stale tickets - dock-master entryId ET-1182729 is registered to DOCK63, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId on another door's ticket",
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
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 30.4 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 34.8 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 56.5 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 69.6 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 16; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 3; // `dockStatus` = RESERVED, flag only (DOCK50, DOCK53, DOCK56)
export const dockFlagMatchingLive = 6; // flagged OCCUPIED and live: DOCK51, DOCK54, DOCK58, DOCK61, DOCK65, DOCK69
export const doorsOccupiedLive = 7;
export const doorsTicketOpenWorkClosed = 13;
export const doorsOpenTaskNoTicket = 1; // DOCK50
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 9 total = 6 RECEIVE + 3 LOAD on 8 doors (DOCK50, DOCK51, DOCK54, DOCK55,
// DOCK58, DOCK61, DOCK65, DOCK69). GURUNANDA scope 6; ORG-585450 (KARAKA, LLC) 3.
export const bay4AllCustomerActiveTaskCount = 9;
export const bay4AllCustomerActiveReceiveCount = 6;
export const bay4AllCustomerActiveLoadCount = 3;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 6. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 2 },
  { name: "ENRIQUE HIGAREDA", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 9 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 4 },
  { name: "ENRIQUE HIGAREDA", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-11 PT: 31 inbound : 111 outbound
// of 142 appointments that are not CANCEL (0 CANCEL-led, of 142 rows pulled). Appointment-level and
// facility-wide by necessity - appointments carry no dock/bay field, so no Bay-4-scoped version
// exists. Labels stay exactly "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 111, total: 142 },
  { label: "Inbound", count: 31, total: 142 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 14, total: 22 },
  { label: "Inbound", count: 8, total: 22 },
];

// Surrounding days, re-read by this pull (CANCEL-led rows excluded).
export const appointmentDayContext = {
  dayPT: "2026-12-11",
  day: { inbound: 31, outbound: 111, total: 142 },
  carriedForward: {
    "2026-12-10": { inbound: 31, outbound: 126, total: 157 },
    "2026-12-09": { inbound: 41, outbound: 121, total: 162 },
  },
  note: "2026-12-10 (157 of 157 rows, 0 CANCEL) and 2026-12-09 (162 rows, 3 CANCEL-status rows left in the row count and excluded from the inbound/outbound split) were re-read by this pull, not carried forward.",
} as const;

// Mix of the 9 ACTIVE Bay-4 tasks (door-scoped, physical): 3 LOAD (outbound) + 6 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 3, total: 9 },
  { label: "Inbound", count: 6, total: 9 },
];

// Schedule Data - facility-wide, 2026-12-11 PT. Denominators are the day's appointment counts
// (CANCEL-led excluded), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 31 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true; // 111 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 31;
export const scheduledInboundReceived = 3;
export const scheduledOutboundOrders = 111;
export const scheduledOutboundLoaded = 77;
export const pctScheduledInboundReceived = 9.7;
export const pctScheduledOutboundLoaded = 69.4;
// Receipt at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 11;
export const pctScheduledInboundReceivedIncludingInProgress = 35.5;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 8;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 14;
export const gurunandaScheduledOutboundLoaded = 10;
export const pctGurunandaScheduledOutboundLoaded = 71.4;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-10 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-10",
  inboundOrders: 31,
  inboundReceived: 11,
  pctInboundReceived: 35.5,
  inboundStatusBreakdown: {"CHECKED_IN": 24, "PENDING_DISPATCH": 1, "NOT_CONFIRMED": 4, "NEW": 2},
  outboundOrders: 126,
  outboundLoaded: 115,
  pctOutboundLoaded: 91.3,
  note: "re-read on 2026-12-11 2:57:00 PM PT - inbound 11 of 31 = 35.5% strict (23 of 31 = 74.2% including IN_PROGRESS), outbound 115 of 126 = 91.3%",
} as const;
export const lastBookedDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 111 scheduled OUTBOUND appointments give a non-zero denominator and 77 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 31 inbound appointments' receipts: IMPORTED 17, IN_PROGRESS 8,
// OPEN 3, CLOSED 2, TASK_COMPLETED 1. Load status mix across the 111 outbound appointments' loads:
// SHIPPED 53, LOADED 24, NEW 24, LOADING 5, WINDOW_CHECKIN_DONE 4, CANCELLED 1 (WISE casing
// normalised here).
export const facilityWideReceiptsCreated = 31; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 3; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 111; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 77; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-11T00:00:00", "2026-12-11T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 142, inbound: 31, outbound: 111, cancelLed: 0 },
  statusBreakdown: {
    inbound: {"CHECKED_IN": 14, "PENDING_DISPATCH": 2, "NEW": 7, "NOT_CONFIRMED": 7, "WAITING_FOR_DRIVER": 1},
    outbound: {"NOT_CONFIRMED": 26, "CHECKED_IN": 48, "NEW": 36, "PENDING_DISPATCH": 1},
  },
  gurunanda: { appointments: 22, inbound: 8, outbound: 14 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks (partial day - the snapshot is
// mid-afternoon).
const loadStartedToday = 7;
const loadStartedTodayClosed = 6;
const receiveStartedToday = 2;
const receiveStartedTodayClosed = 1;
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
    reason: "very small sample (2 receive tasks started at these doors on 2026-12-11 PT, 1 closed); published with its denominator so it cannot be misread as a rate",
  },
  reason: "small sample: only the tasks whose recorded start date is the snapshot day at these 23 doors (7 LOAD + 2 RECEIVE); published with denominators, not as a stable completion rate",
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
  liveOutTaskIds: ["TASK-5445265", "TASK-5445095"],
  liveInTaskIds: [],
  closedToday: 5,
  closedTodayOut: 5,
  closedTodayIn: 0,
  closedTodayTaskIds: ["TASK-5445158", "TASK-5445142", "TASK-5444738", "TASK-5444649", "TASK-5443080"],
  transactionsToday: 7,
  arnulfoLiveBay4Tasks: 4,
  arnulfoLiveBay4Gurunanda: 2,
  arnulfoLiveBay4OtherCustomers: 2,
  gurunandaLiveBay4Load: 3,
  gurunandaLiveBay4Receive: 3,
  gurunandaLiveBay4Total: 6,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's other live Bay-4 tasks (TASK-5445114 DOCK55; TASK-5438792 DOCK58) belong to KARAKA, LLC and sit outside the GURUNANDA scope. 5 Bay-4 tasks assigned to Arnulfo closed on 2026-12-11 PT before this 2:57:00 PM PT snapshot (TASK-5445158 DOCK57 LOAD, TASK-5445142 DOCK56 LOAD, TASK-5444738 DOCK52 LOAD, TASK-5444649 DOCK53 LOAD, TASK-5443080 DOCK54 LOAD), so the named filter's transaction count for the day is 7 = 2 live + 5 closed.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (7 of 7). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 9 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-11 2:57:00 PM PT: 3 LOAD + 6
// RECEIVE (6 GURUNANDA + 3 other customer). Anomalies on these rows are kept in place and flagged,
// never dropped or reassigned.
export const assignments: TaskRecord[] = [
  { taskId: "TASK-5090739", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 - daira gonzalez (assigneeUserId 1948070158297014492) - IN_PROGRESS - RECEIVE - start 2025-10-21 13:21 - receipt(s): RN-5002143 (CLOSED) - customer ORG-655875 - door DOCK50",
    assignee: "daira gonzalez", door: "DOCK50" },
  { taskId: "TASK-5445095", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445095 - ARNULFO MUNGUIA (assigneeUserId 89) - NEW - LOAD - start no startTime - load(s): LOAD-5046661 (WINDOW_CHECKIN_DONE) - customer ORG-655875 - door DOCK51",
    assignee: "ARNULFO MUNGUIA", door: "DOCK51" },
  { taskId: "TASK-5445265", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445265 - ARNULFO MUNGUIA (assigneeUserId 89) - NEW - LOAD - start no startTime - load(s): LOAD-5046758, LOAD-5046757, LOAD-5046756, LOAD-5046755, LOAD-5046666, LOAD-5046663 (all WINDOW_CHECKIN_DONE) - customer ORG-655875 - door DOCK54",
    assignee: "ARNULFO MUNGUIA", door: "DOCK54" },
  { taskId: "TASK-5445114", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5445114 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-11 09:36 - receipt(s): RN-196806 (IN_PROGRESS) - customer ORG-585450 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
  { taskId: "TASK-5445528", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445528 - ENRIQUE HIGAREDA (assigneeUserId 2025991609074176001) - IN_PROGRESS - LOAD - start 2026-12-11 13:40 - load(s): LOAD-5046687 (LOADING) - customer ORG-655875 - door DOCK58",
    assignee: "ENRIQUE HIGAREDA", door: "DOCK58" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07 10:27 - receipt(s): RN-194357 (IN_PROGRESS) - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5443625", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5443625 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-10 21:23 - receipt(s): RN-5011851 (IN_PROGRESS) - customer ORG-655875 - door DOCK61",
    assignee: "DANIELA GONZALEZ", door: "DOCK61" },
  { taskId: "TASK-5429183", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5429183 - julian rios (assigneeUserId 1988318610789830658) - IN_PROGRESS - RECEIVE - start 2026-11-25 06:20 - receipt(s): RN-195876, RN-195671 (IN_PROGRESS) - customer ORG-585450 - door DOCK65",
    assignee: "julian rios", door: "DOCK65" },
  { taskId: "TASK-5381972", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 - Jorge Antonio Franco (assigneeUserId 2060441422549078018) - NEW - RECEIVE - start no startTime - receipt(s): RN-5010583 (IMPORTED) - customer ORG-655875 - door DOCK69",
    assignee: "Jorge Antonio Franco", door: "DOCK69" },
];
