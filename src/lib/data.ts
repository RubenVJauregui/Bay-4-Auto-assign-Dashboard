/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-11 5:28:00 PM PT (2026-12-12T01:28:00.000Z).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Surfaces: /wms/wms-location/search-by-paging (one `name` query per door, all 23 DOCKs);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (NEW /
 *   IN_PROGRESS / EXCEPTION facility-wide - 5 LOAD + 9 RECEIVE rows read in full -
 *   then filtered to the 23 DOCK location ids); /wms-bam/entry-ticket/search-by-paging (status
 *   "Window Checked In", paged in full: all 46,631 rows of that status were scanned, 3,027 of them on the 23
 *   Bay-4 doors); each appointment's own receipt/load status via
 *   /wms-bam/appointment/search-by-paging 2026-12-11 PT using the working appointmentTimeStart /
 *   appointmentTimeEnd window (plus 2026-12-10 and 2026-12-09 for context) and
 *   /wms-bam/inbound/receipt/search-by-paging for the inbound receipt statuses;
 *   /wms-bam/outbound/order/search-by-paging for PLANNED orders.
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
 *     AT THIS SNAPSHOT: 12 of 23 doors occupied. The flag reads OCCUPIED on 17 doors, only 10 of
 *     which carry live work; 2 live-occupied door(s) (DOCK58, DOCK69) are not flagged OCCUPIED.
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (2 at this snapshot - DOCK50, DOCK56); Available = everything else, including doors
 *     whose flag still reads OCCUPIED with no live job (flagged anomaly = true rather than
 *     reported as occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 14 active = 9 RECEIVE +
 *     5 LOAD on 13 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry NO
 *     dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time.
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 12 of 23 = 52.2%
 *     (DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK58, DOCK59, DOCK61, DOCK64, DOCK65, DOCK66, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 17 of 23 (2 doors at RESERVED).
 *   - Active Bay-4 tasks: 14 = 9 RECEIVE + 5 LOAD on 13 doors
 *     (11 GURUNANDA + 3 other customer).
 *   - Assignments by assignee, all customers: 14 = ARNULFO MUNGUIA 7, DANIELA GONZALEZ 4, daira gonzalez 1, Jorge Antonio Franco 1, julian rios 1.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 11 = ARNULFO MUNGUIA 5, DANIELA GONZALEZ 4, daira gonzalez 1, Jorge Antonio Franco 1.
 *   - Appointments 2026-12-11 PT (facility-wide): 140 = 29 INBOUND + 111 OUTBOUND + 0 CANCEL-led.
 *     GURUNANDA subset: 20 = 6 IN + 14 OUT.
 *   - % scheduled inbounds received: 3 of 29 = 10.3% (incl. IN_PROGRESS: 13 of 29 = 44.8%).
 *   - % scheduled outbounds loaded: 98 of 111 = 88.3% (an appointment counts as loaded when at
 *     least one of its loads is SHIPPED or LOADED; WISE returns mixed casing and both are matched).
 *   - GURUNANDA: inbounds received 0 of 6; outbounds loaded 12 of 14 = 85.7%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 145.
 *   - Bay-4 tasks closed on 2026-12-11 PT: 14 = 11 LOAD + 3 RECEIVE.
 *   - PULL TIMING: 5:28 PM PT, end of the operating day, so the two schedule rates are late-day
 *     figures, not settled results. 2026-12-10 PT (last completed day) is published as
 *     lastBookedDaySchedule for comparison: inbounds 45.2%, outbounds 92.0%.
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped per task type); prior reconciliation figures carried forward,
 *     rederived: false.
 *   - Door-scoped completion is a late-day, very small sample (7 LOAD / 2 RECEIVE tasks
 *     started and closed at these doors on the day) - published with its denominators, never as a
 *     stable rate.
 *   - The appointment list's own from/to date filter is a no-op, but the appointmentTimeStart /
 *     appointmentTimeEnd pair DOES filter correctly and was used to locate each day.
 *   - The entry-ticket endpoint accepts no dock filter and its page size caps at 2,000, so the
 *     full "Window Checked In" population (46,631 rows) was paged 24 times and filtered client
 *     side to the 23 Bay-4 dock ids (3,027 rows).
 *
 * RE-CHECKED IN THIS PULL
 *   - "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name (no WMS field carries
 *     YMS task names). It remains a documented OPERATIONAL filter - customer GURUNANDA
 *     (ORG-655875) + assignee ARNULFO MUNGUIA (userId 89), LOAD (live out) / RECEIVE (live in) at
 *     DOCK50-DOCK72 - and every count it produces is listed in namedTaskResolution.
 *   - All 23 dock locations re-read one by one; 2 carry dockStatus RESERVED (DOCK50, DOCK56).
 *   - A ticket counts as registered to a door only when the ticket's OWN dock field matches. The
 *     dock-master `entryId` link is wrong on 4 doors at this snapshot (DOCK50 -> DOCK38, DOCK56 -> DOCK55, DOCK67 -> DOCK64, DOCK71 -> DOCK63); those doors were
 *     read from their own tickets instead.
 *
 * KNOWN ANOMALIES (kept visible, never excluded from a count; 12 doors flagged:
 *   DOCK50, DOCK55, DOCK56, DOCK58, DOCK60, DOCK63, DOCK67, DOCK68, DOCK69, DOCK70, DOCK71, DOCK72)
 *   - DOCK50: open work with no checked-in ticket (TASK-5090739); dock-master entryId ET-1192518 registered to DOCK38.
 *   - DOCK55: two live tickets on one door (ET-1192576, ET-1192267).
 *   - DOCK56: dock-master entryId ET-1192494 registered to DOCK55.
 *   - DOCK58: live-occupied while the flag reads AVAILABLE.
 *   - DOCK60: flag OCCUPIED with no live job.
 *   - DOCK63: flag OCCUPIED with no live job.
 *   - DOCK67: flag OCCUPIED with no live job; dock-master entryId ET-1188754 registered to DOCK64.
 *   - DOCK68: flag OCCUPIED with no live job.
 *   - DOCK69: live-occupied while the flag reads AVAILABLE; live ticket aged 72d 6h 41m.
 *   - DOCK70: flag OCCUPIED with no live job.
 *   - DOCK71: flag OCCUPIED with no live job; dock-master entryId ET-1182729 registered to DOCK63.
 *   - DOCK72: flag OCCUPIED with no live job.
 *   - 3,027 tickets on these 23 doors are still "Window Checked In" although their
 *     work is closed - tickets are routinely never checked out.
 *   - 4 doors still carry spaceStatus OCCUPIED while not live-occupied (DOCK50, DOCK56, DOCK57, DOCK71).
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
  utc: "2026-12-12T01:28:00.000Z",
  localPT: "2026-12-11 5:28:00 PM PT",
  dayPT: "2026-12-11",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 145;
export const plannedGurunandaOrderCountRederived = true;

// Door Utilisation - all 23 doors. Occupied 12 - Reserved 2 - Available 9 - stale-ticket doors 10
// - clear 0. Durations run from each occupied door's earliest live ticket window check-in to the
// snapshot; doors without live occupancy carry no duration.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Reserved", assignee: "daira gonzalez (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5090739"],
    duration: "No live occupancy (open work with no checked-in ticket) - dock RESERVED, space OCCUPIED - 1 open task: TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - 174 stale tickets - dock-master entryId ET-1192518 is registered to DOCK38, not this door - ANOMALY: open work with no checked-in ticket; dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK51", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445095"],
    duration: "8h 15m occupied (entry ET-1192251 window check-in 2026-12-11 09:12 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5445095 ARNULFO MUNGUIA LOAD IN_PROGRESS - 171 stale tickets",
    anomaly: false },
  { door: "DOCK52", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445734"],
    duration: "0h 52m occupied (entry ET-1192618 window check-in 2026-12-11 16:35 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445734 ARNULFO MUNGUIA LOAD IN_PROGRESS - 216 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445709"],
    duration: "1h 43m occupied (entry ET-1192590 window check-in 2026-12-11 15:44 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445709 ARNULFO MUNGUIA LOAD IN_PROGRESS - 211 stale tickets",
    anomaly: false },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445265"],
    duration: "6h 33m occupied (entry ET-1192349 window check-in 2026-12-11 10:55 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5445265 ARNULFO MUNGUIA LOAD IN_PROGRESS - 238 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Occupied", assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS) + ARNULFO MUNGUIA (LOAD NEW)", customer: "KARAKA, LLC, GURUNANDA, LLC", taskIds: ["TASK-5445114", "TASK-5445706"],
    duration: "8h 3m occupied (entry ET-1192576 window check-in 2026-12-11 09:24 PT) - dock OCCUPIED, space OCCUPIED - 2 open tasks: TASK-5445114 ARNULFO MUNGUIA RECEIVE IN_PROGRESS; TASK-5445706 ARNULFO MUNGUIA LOAD NEW - 2 live tickets: ET-1192576 (2026-12-11 15:34), ET-1192267 (2026-12-11 09:24) - 241 stale tickets - ANOMALY: 2 live tickets on the door",
    anomaly: true },
  { door: "DOCK56", status: "Reserved", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock RESERVED, space OCCUPIED - 0 open task(s) - 218 stale tickets - dock-master entryId ET-1192494 is registered to DOCK55, not this door - ANOMALY: dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK57", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 186 stale tickets",
    anomaly: false },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5438792"],
    duration: "7d 8h 43m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT) - dock AVAILABLE, space OCCUPIED - 1 open task: TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 142 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK59", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445755"],
    duration: "0h 1m occupied (entry ET-1192638 window check-in 2026-12-11 17:27 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445755 DANIELA GONZALEZ RECEIVE NEW - 99 stale tickets",
    anomaly: false },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 124 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5443625"],
    duration: "2d 1h 59m occupied (entry ET-1191293 window check-in 2026-12-09 15:29 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5443625 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 90 stale tickets",
    anomaly: false },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 99 stale tickets",
    anomaly: false },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 98 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK64", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445733"],
    duration: "0h 53m occupied (entry ET-1192619 window check-in 2026-12-11 16:35 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445733 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 104 stale tickets",
    anomaly: false },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "17d 7h 51m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5429183 julian rios RECEIVE IN_PROGRESS - 120 stale tickets",
    anomaly: false },
  { door: "DOCK66", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445714"],
    duration: "1h 36m occupied (entry ET-1192599 window check-in 2026-12-11 15:51 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445714 DANIELA GONZALEZ RECEIVE NEW - 101 stale tickets",
    anomaly: false },
  { door: "DOCK67", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 104 stale tickets - dock-master entryId ET-1188754 is registered to DOCK64, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 83 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK69", status: "Occupied", assignee: "Jorge Antonio Franco (RECEIVE NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5381972"],
    duration: "72d 6h 41m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT) - dock AVAILABLE, space EMPTY - 1 open task: TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 70 stale tickets - live ticket aged 72d 6h 41m (data hygiene); still counted occupied by the stated rule - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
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
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 52.2 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 56.5 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 39.1 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 52.2 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 17; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 2; // `dockStatus` = RESERVED, flag only (DOCK50, DOCK56)
export const dockFlagMatchingLive = 10; // flagged OCCUPIED and live: DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK59, DOCK61, DOCK64, DOCK65, DOCK66
export const doorsOccupiedLive = 12;
export const doorsTicketOpenWorkClosed = 10; // tickets "Window Checked In" with all work closed and no live job
export const doorsOpenTaskNoTicket = 1; // DOCK50
export const doorsGateCheckedOut = 1; // own dock-master ticket at "Gate Checked Out" and no live job: DOCK57
export const doorsClear = 0; // no checked-in ticket at all
export const doorsAgedLiveTicket = 1; // live ticket older than 30 days: DOCK69 72d 6h 41m

// BAY 4 ACTIVE TASKS: 14 total = 9 RECEIVE + 5 LOAD on 13 doors (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK58, DOCK59, DOCK61, DOCK64, DOCK65, DOCK66, DOCK69).
// GURUNANDA scope 11; ORG-585450 (KARAKA, LLC) 3.
export const bay4AllCustomerActiveTaskCount = 14;
export const bay4AllCustomerActiveReceiveCount = 9;
export const bay4AllCustomerActiveLoadCount = 5;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 11. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 5 },
  { name: "DANIELA GONZALEZ", taskCount: 4 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 14 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 7 },
  { name: "DANIELA GONZALEZ", taskCount: 4 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-11 PT: 29 inbound : 111 outbound
// of 140 appointments that are not CANCEL (0 CANCEL-led, of 140 rows pulled). Appointment-level and
// facility-wide by necessity - appointments carry no dock/bay field, so no Bay-4-scoped version
// exists. Labels stay exactly "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 111, total: 140 },
  { label: "Inbound", count: 29, total: 140 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 14, total: 20 },
  { label: "Inbound", count: 6, total: 20 },
];

// Surrounding days, re-read by this pull (CANCEL-led rows excluded from the IN/OUT split).
export const appointmentDayContext = {
  dayPT: "2026-12-11",
  day: { inbound: 29, outbound: 111, total: 140 },
  priorDays: {
    "2026-12-10": { inbound: 31, outbound: 125, total: 156, cancelLed: 0 },
    "2026-12-09": { inbound: 41, outbound: 121, total: 162, cancelLed: 3 },
  },
  note: "2026-12-10 (156 of 156 rows, 0 CANCEL) and 2026-12-09 (162 rows, 3 CANCEL-status rows left in the row count and excluded from the inbound/outbound split) were re-read by this pull, not carried forward.",
} as const;

// Mix of the 14 ACTIVE Bay-4 tasks (door-scoped, physical): 5 LOAD (outbound) + 9 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 5, total: 14 },
  { label: "Inbound", count: 9, total: 14 },
];

// Schedule Data - facility-wide, 2026-12-11 PT. Denominators are the day's appointment counts
// (CANCEL-led excluded), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 29 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true; // 111 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 29;
export const scheduledInboundReceived = 3;
export const scheduledOutboundOrders = 111;
export const scheduledOutboundLoaded = 98;
export const pctScheduledInboundReceived = 10.3;
export const pctScheduledOutboundLoaded = 88.3;
// Receipt at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 13;
export const pctScheduledInboundReceivedIncludingInProgress = 44.8;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 6;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0;
export const gurunandaScheduledOutboundOrders = 14;
export const gurunandaScheduledOutboundLoaded = 12;
export const pctGurunandaScheduledOutboundLoaded = 85.7;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-10 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-10",
  inboundOrders: 31,
  inboundReceived: 14,
  pctInboundReceived: 45.2,
  inboundStatusBreakdown: {"NOT_CONFIRMED":4,"CHECKED_IN":25,"NEW":1,"PENDING_DISPATCH":1},
  outboundOrders: 125,
  outboundLoaded: 115,
  pctOutboundLoaded: 92,
  note: "re-read on 2026-12-11 5:28:00 PM PT - inbound 14 of 31 = 45.2% strict (21 of 31 = 67.7% including IN_PROGRESS), outbound 115 of 125 = 92.0%",
} as const;
export const lastBookedDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 111 scheduled OUTBOUND appointments give a non-zero denominator and 98 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 29 inbound appointments' receipts: IMPORTED 13, IN_PROGRESS 10, OPEN 3, CLOSED 2, TASK_COMPLETED 1.
// Load status mix across the 111 outbound appointments' loads:
// SHIPPED 81, LOADED 17, NEW 12, CANCELLED 1 (WISE casing normalised here).
export const facilityWideReceiptsCreated = 29; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 3; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 111; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 98; // appointments with at least one SHIPPED / LOADED load
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-11T00:00:00", "2026-12-11T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 140, inbound: 29, outbound: 111, cancelLed: 0 },
  statusBreakdown: {
    inbound: {"NOT_CONFIRMED":4,"NEW":6,"CHECKED_IN":17,"PENDING_DISPATCH":2},
    outbound: {"NEW":36,"NOT_CONFIRMED":24,"CHECKED_IN":50,"PENDING_DISPATCH":1},
  },
  gurunanda: { appointments: 20, inbound: 6, outbound: 14 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks (closed ones plus those still
// open) - late-day figures, small sample.
const loadStartedToday = 11;
const loadStartedTodayClosed = 7;
const receiveStartedToday = 4;
const receiveStartedTodayClosed = 2;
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
    reason: "very small sample (4 receive tasks started at these doors on 2026-12-11 PT, 2 closed); published with its denominator so it cannot be misread as a rate",
  },
  reason: "small sample: only the tasks whose recorded start date is the snapshot day at these 23 doors (11 LOAD + 4 RECEIVE); published with denominators, not as a stable completion rate",
};

// Closed GURUNANDA tasks at Bay-4 docks, ALL TIME. NOT re-derived by this pull (the reachable
// closed-task window is capped per task type), so these remain the prior reconciliation figures.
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
  liveOutTaskIds: ["TASK-5445734", "TASK-5445709", "TASK-5445706", "TASK-5445265", "TASK-5445095"],
  liveInTaskIds: [],
  closedToday: 6,
  closedTodayOut: 6,
  closedTodayIn: 0,
  closedTodayTaskIds: ["TASK-5257000", "TASK-5443080", "TASK-5444649", "TASK-5444738", "TASK-5445142", "TASK-5445158"],
  transactionsToday: 11,
  arnulfoLiveBay4Tasks: 7,
  arnulfoLiveBay4Gurunanda: 5,
  arnulfoLiveBay4OtherCustomers: 2,
  gurunandaLiveBay4Load: 5,
  gurunandaLiveBay4Receive: 6,
  gurunandaLiveBay4Total: 11,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's other live Bay-4 tasks (TASK-5445114 DOCK55; TASK-5438792 DOCK58) belong to KARAKA, LLC and sit outside the GURUNANDA scope. 6 Bay-4 tasks assigned to Arnulfo closed on 2026-12-11 PT before this 2026-12-11 5:28:00 PM PT snapshot (TASK-5257000 DOCK53 LOAD, TASK-5443080 DOCK54 LOAD, TASK-5444649 DOCK53 LOAD, TASK-5444738 DOCK52 LOAD, TASK-5445142 DOCK56 LOAD, TASK-5445158 DOCK57 LOAD), so the named filter's transaction count for the day is 11 = 5 live + 6 closed.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (12 of 12). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 14 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-11 5:28:00 PM PT: 5 LOAD + 9
// RECEIVE (11 GURUNANDA + 3 other customer). Anomalies on these rows are kept in place and flagged,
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
  { taskId: "TASK-5445114", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5445114 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-11 09:36 - receipt(s): RN-196806 (IN_PROGRESS) - customer ORG-585450 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
  { taskId: "TASK-5445706", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445706 - ARNULFO MUNGUIA (assigneeUserId 89) - NEW - LOAD - start no startTime - load(s): LOAD-5046660 (WINDOW_CHECKIN_DONE) - customer ORG-655875 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07 10:27 - receipt(s): RN-194357 (IN_PROGRESS) - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5445755", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445755 - DANIELA GONZALEZ (assigneeUserId 11769) - NEW - RECEIVE - start no startTime - receipt(s): RN-5012031 (IMPORTED) - customer ORG-655875 - door DOCK59",
    assignee: "DANIELA GONZALEZ", door: "DOCK59" },
  { taskId: "TASK-5443625", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5443625 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-10 21:23 - receipt(s): RN-5011851 (IN_PROGRESS) - customer ORG-655875 - door DOCK61",
    assignee: "DANIELA GONZALEZ", door: "DOCK61" },
  { taskId: "TASK-5445733", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445733 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-11 16:43 - receipt(s): RN-5012014 (IN_PROGRESS) - customer ORG-655875 - door DOCK64",
    assignee: "DANIELA GONZALEZ", door: "DOCK64" },
  { taskId: "TASK-5429183", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5429183 - julian rios (assigneeUserId 1988318610789830658) - IN_PROGRESS - RECEIVE - start 2026-11-25 06:20 - receipt(s): RN-195876 (IN_PROGRESS), RN-195671 (IN_PROGRESS) - customer ORG-585450 - door DOCK65",
    assignee: "julian rios", door: "DOCK65" },
  { taskId: "TASK-5445714", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445714 - DANIELA GONZALEZ (assigneeUserId 11769) - NEW - RECEIVE - start no startTime - receipt(s): RN-5012043 (IMPORTED) - customer ORG-655875 - door DOCK66",
    assignee: "DANIELA GONZALEZ", door: "DOCK66" },
  { taskId: "TASK-5381972", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 - Jorge Antonio Franco (assigneeUserId 2060441422549078018) - NEW - RECEIVE - start no startTime - receipt(s): RN-5010583 (IMPORTED) - customer ORG-655875 - door DOCK69",
    assignee: "Jorge Antonio Franco", door: "DOCK69" },
];
