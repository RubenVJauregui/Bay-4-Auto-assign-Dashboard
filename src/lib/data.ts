/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-11 1:03:43 PM PT (2026-12-11T21:03:43.000Z).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Surfaces: /wms/wms-location/search-by-paging (one `name` query per door, all 23 DOCKs);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (NEW /
 *   IN_PROGRESS / EXCEPTION facility-wide, then filtered to the 23 DOCK location ids);
 *   /wms-bam/entry-ticket/search-by-paging (status "Window Checked In", paged - reachable window
 *   6,000 tickets back to 2026-10-08 10:54 PT - plus one `entryId` lookup per open task and per
 *   dock-master link); each appointment's own receipt/load status; /wms-bam/appointment/
 *   search-by-paging (2026-12-11 PT, plus 2026-12-10 and 2026-12-09 for context).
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
 *     AT THIS SNAPSHOT: 8 of 23 doors occupied. The flag reads OCCUPIED on 17 doors, only 6 of
 *     which carry live work; 2 live-occupied doors (DOCK53, DOCK58) are not flagged OCCUPIED.
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (0 at this snapshot - DOCK53 is RESERVED but holds live work, so it is Occupied + anomaly);
 *     Available = everything else, including doors whose flag still reads OCCUPIED with no live
 *     job (flagged anomaly = true rather than reported as occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 12 active = 7 RECEIVE +
 *     5 LOAD on 9 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry NO
 *     dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time.
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 8 of 23 = 34.8%
 *     (DOCK51, DOCK53, DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 17 of 23 (1 door at RESERVED).
 *   - Active Bay-4 tasks: 12 = 7 RECEIVE + 5 LOAD on 9 doors.
 *   - Assignments by assignee, all customers: 12 = ARNULFO MUNGUIA 4, then 8 assignees on 1 each.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 9 = ARNULFO MUNGUIA 2, then 7 on 1 each.
 *   - Appointments 2026-12-11 PT (facility-wide): 142 = 30 INBOUND + 112 OUTBOUND + 0 CANCEL-led.
 *     GURUNANDA subset: 21 = 7 IN + 14 OUT.
 *   - % scheduled inbounds received: 3 of 30 = 10.0% (incl. IN_PROGRESS: 9 of 30 = 30.0%).
 *   - % scheduled outbounds loaded: 41 of 112 = 36.6% (an appointment counts as loaded when at
 *     least one of its loads is SHIPPED or LOADED; WISE returns both states in mixed casing -
 *     "Shipped" / "SHIPPED", "Loaded" / "LOADED" - and both are matched).
 *   - GURUNANDA: inbounds received 0 of 7; outbounds loaded 4 of 14 = 28.6%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 151.
 *   - Bay-4 tasks closed on 2026-12-11 PT: 8 = 7 LOAD + 1 RECEIVE.
 *   - PULL TIMING: 1:03 PM PT, early afternoon, so the two schedule rates are mid-day figures, not
 *     end-of-day results. 2026-12-10 PT (last completed day) is published as lastBookedDaySchedule
 *     for comparison: inbounds 32.3%, outbounds 84.9%.
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (reachable closed-task window
 *     starts 2026-08-12 PT); prior reconciliation figures carried forward, rederived: false.
 *   - Door-scoped LOAD completion on 2026-12-11 PT: 0 load tasks started at these doors on the
 *     day, so the rate is withheld rather than shown as 0%.
 *   - Entry-ticket paging IS live at this pull (the prior snapshot found it a no-op): 6,000
 *     Window-Checked-In tickets reachable back to 2026-10-08 10:54 PT. Older live tickets are
 *     still covered because every open task's own `entryId` and every dock-master `entryId` was
 *     resolved individually by `entryId`.
 *   - The appointment list's own date filter is a no-op (a from/to filter still returns the whole
 *     table), so each day was located by binary-searching the appointmentTime-sorted list.
 *
 * RE-CHECKED IN THIS PULL
 *   - "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name (no WMS field carries
 *     YMS task names). It remains a documented OPERATIONAL filter - customer GURUNANDA
 *     (ORG-655875) + assignee ARNULFO MUNGUIA (userId 89), LOAD (live out) / RECEIVE (live in) at
 *     DOCK50-DOCK72 - and every count it produces is listed in namedTaskResolution.
 *   - All 23 dock locations re-read one by one; 1 carries dockStatus RESERVED.
 *   - A ticket counts as registered to a door only when the ticket's OWN dock field matches. The
 *     dock-master `entryId` link is wrong on 3 doors (DOCK50 -> DOCK45, DOCK67 -> DOCK64,
 *     DOCK71 -> DOCK63); those doors were read from their own tickets instead.
 *
 * KNOWN ANOMALIES (kept visible, never excluded from a count; 15 doors flagged:
 *   DOCK50, DOCK53, DOCK55, DOCK58, DOCK59, DOCK60, DOCK63, DOCK64, DOCK66, DOCK67, DOCK68,
 *   DOCK69, DOCK70, DOCK71, DOCK72)
 *   - Flag OCCUPIED with no live job (11): DOCK50, DOCK59, DOCK60, DOCK63, DOCK64, DOCK66,
 *     DOCK67, DOCK68, DOCK70, DOCK71, DOCK72.
 *   - Live-occupied while the flag is not OCCUPIED: DOCK53 (RESERVED), DOCK58 (AVAILABLE).
 *   - Long-running live ticket, counted occupied by the rule but flagged as data hygiene:
 *     DOCK69 72d 2h 16m since 2026-09-30 10:46. DOCK65 (17d 3h 27m) and DOCK58 (7d 4h 18m) are
 *     aged but below the 30-day flagging threshold.
 *   - 575 tickets across 15 doors are still "Window Checked In" although their work is closed -
 *     tickets are routinely never checked out (within the reachable 6,000-ticket window).
 *   - DOCK55 carries three live tickets at once (ET-1192246, ET-1192267, ET-1192448).
 *   - DOCK50 carries TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 and still
 *     IN_PROGRESS although its receipt already reads CLOSED - over a year stale. The door is not
 *     counted occupied because its ticket ET-1027622 is Dock Checked In, not Window Checked In.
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
  utc: "2026-12-11T21:03:43.000Z",
  localPT: "2026-12-11 1:03:43 PM PT",
  dayPT: "2026-12-11",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 151;
export const plannedGurunandaOrderCountRederived = true;

// Door Utilisation - all 23 doors. Occupied 8 - Reserved 0 - Available 15 - stale-ticket doors 15
// - clear 0. Durations run from each occupied door's earliest live ticket window check-in to the
// snapshot; doors without live occupancy carry no duration.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Available", assignee: null, customer: null, taskIds: ["TASK-5090739"],
    duration: "No live occupancy (open work with no checked-in ticket) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - 42 stale tickets - dock-master entryId ET-1192412 is registered to DOCK45, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId on another door's ticket; open work with no checked-in ticket",
    anomaly: true },
  { door: "DOCK51", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445095"],
    duration: "3h 51m occupied (entry ET-1192251 window check-in 2026-12-11 09:12 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445095 ARNULFO MUNGUIA LOAD NEW - 36 stale tickets",
    anomaly: false },
  { door: "DOCK52", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 50 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Occupied", assignee: "Gonzalo Rangel (LOAD NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445441"],
    duration: "0h 12m occupied (entry ET-1192454 window check-in 2026-12-11 12:50 PT) - dock RESERVED, space OCCUPIED - 1 open task: TASK-5445441 Gonzalo Rangel LOAD NEW - 52 stale tickets - ANOMALY: live occupancy while dockStatus reads RESERVED",
    anomaly: true },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445265"],
    duration: "2h 8m occupied (entry ET-1192349 window check-in 2026-12-11 10:55 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5445265 ARNULFO MUNGUIA LOAD NEW - 56 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Occupied", assignee: "Fatima ponce (RECEIVE IN_PROGRESS) + ARNULFO MUNGUIA (RECEIVE IN_PROGRESS) + DANIEL BELTRAN (LOAD NEW)", customer: "GURUNANDA, LLC, KARAKA, LLC", taskIds: ["TASK-5445092", "TASK-5445114", "TASK-5445423"],
    duration: "3h 55m occupied (entry ET-1192246 window check-in 2026-12-11 09:08 PT) - dock OCCUPIED, space EMPTY - 3 open tasks: TASK-5445092 Fatima ponce RECEIVE IN_PROGRESS; TASK-5445114 ARNULFO MUNGUIA RECEIVE IN_PROGRESS; TASK-5445423 DANIEL BELTRAN LOAD NEW - 3 live tickets: ET-1192246 (09:08), ET-1192267 (09:24), ET-1192448 (12:39) - 68 stale tickets - ANOMALY: three live tickets on the door",
    anomaly: true },
  { door: "DOCK56", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 42 stale tickets",
    anomaly: false },
  { door: "DOCK57", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 40 stale tickets",
    anomaly: false },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS) + Luis Alberto Paredes (LOAD NEW)", customer: "KARAKA, LLC, GURUNANDA, LLC", taskIds: ["TASK-5438792", "TASK-5445412"],
    duration: "7d 4h 18m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT) - dock AVAILABLE, space OCCUPIED - 2 open tasks: TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS; TASK-5445412 Luis Alberto Paredes LOAD NEW - 25 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK59", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 11 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 24 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5443625"],
    duration: "1d 21h 34m occupied (entry ET-1191293 window check-in 2026-12-09 15:29 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5443625 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 23 stale tickets",
    anomaly: false },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 19 stale tickets",
    anomaly: false },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 16 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK64", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 12 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "17d 3h 27m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5429183 julian rios RECEIVE IN_PROGRESS - 12 stale tickets",
    anomaly: false },
  { door: "DOCK66", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 6 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK67", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 15 stale tickets - dock-master entryId ET-1188754 is registered to DOCK64, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 8 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK69", status: "Occupied", assignee: "Jorge Antonio Franco (RECEIVE NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5381972"],
    duration: "72d 2h 16m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 8 stale tickets - ANOMALY: live ticket aged 72d 2h 16m (data hygiene); still counted occupied by the stated rule",
    anomaly: true },
  { door: "DOCK70", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 3 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK71", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 4 stale tickets - dock-master entryId ET-1182729 is registered to DOCK63, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId on another door's ticket",
    anomaly: true },
  { door: "DOCK72", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 3 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

export const kpiMetrics: KpiMetric[] = [
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 34.8 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 39.1 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 65.2 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 65.2 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 17; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 1; // `dockStatus` = RESERVED, flag only (DOCK53)
export const dockFlagMatchingLive = 6; // flagged OCCUPIED and live: DOCK51, DOCK54, DOCK55, DOCK61, DOCK65, DOCK69
export const doorsOccupiedLive = 8;
export const doorsTicketOpenWorkClosed = 15;
export const doorsOpenTaskNoTicket = 2; // DOCK50, DOCK58
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 12 total = 7 RECEIVE + 5 LOAD on 9 doors (DOCK50, DOCK51, DOCK53, DOCK54,
// DOCK55, DOCK58, DOCK61, DOCK65, DOCK69). GURUNANDA scope 9; ORG-585450 (KARAKA, LLC) 3.
export const bay4AllCustomerActiveTaskCount = 12;
export const bay4AllCustomerActiveReceiveCount = 7;
export const bay4AllCustomerActiveLoadCount = 5;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 9. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 2 },
  { name: "Gonzalo Rangel", taskCount: 1 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "Luis Alberto Paredes", taskCount: 1 },
  { name: "Fatima ponce", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 12 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 4 },
  { name: "Gonzalo Rangel", taskCount: 1 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "Luis Alberto Paredes", taskCount: 1 },
  { name: "Fatima ponce", taskCount: 1 },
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-11 PT: 30 inbound : 112 outbound
// of 142 appointments that are not CANCEL (0 CANCEL-led, of 142 rows pulled). Appointment-level and
// facility-wide by necessity - appointments carry no dock/bay field, so no Bay-4-scoped version
// exists. Labels stay exactly "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 112, total: 142 },
  { label: "Inbound", count: 30, total: 142 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 14, total: 21 },
  { label: "Inbound", count: 7, total: 21 },
];

// Surrounding days, re-read by this pull (CANCEL-led rows excluded).
export const appointmentDayContext = {
  dayPT: "2026-12-11",
  day: { inbound: 30, outbound: 112, total: 142 },
  carriedForward: {
    "2026-12-10": { inbound: 31, outbound: 126, total: 157 },
    "2026-12-09": { inbound: 39, outbound: 121, total: 160 },
  },
  note: "2026-12-10 (157 of 157 rows, 0 CANCEL excluded) and 2026-12-09 (160 of 163 rows, 3 CANCEL excluded) were re-read by this pull, not carried forward.",
} as const;

// Mix of the 12 ACTIVE Bay-4 tasks (door-scoped, physical): 5 LOAD (outbound) + 7 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 5, total: 12 },
  { label: "Inbound", count: 7, total: 12 },
];

// Schedule Data - facility-wide, 2026-12-11 PT. Denominators are the day's appointment counts
// (CANCEL-led excluded), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 30 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true; // 112 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 30;
export const scheduledInboundReceived = 3;
export const scheduledOutboundOrders = 112;
export const scheduledOutboundLoaded = 41;
export const pctScheduledInboundReceived = 10.0;
export const pctScheduledOutboundLoaded = 36.6;
// Receipt at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 9;
export const pctScheduledInboundReceivedIncludingInProgress = 30.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 7;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 14;
export const gurunandaScheduledOutboundLoaded = 4;
export const pctGurunandaScheduledOutboundLoaded = 28.6;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-10 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-10",
  inboundOrders: 31,
  inboundReceived: 10,
  pctInboundReceived: 32.3,
  inboundStatusBreakdown: {"NEW": 3, "NOT_CONFIRMED": 13, "CHECKED_IN": 9, "PRE_CHECK_IN_COMPLETE": 2, "WAITING_FOR_DRIVER": 2, "PENDING_DISPATCH": 2},
  outboundOrders: 126,
  outboundLoaded: 107,
  pctOutboundLoaded: 84.9,
  note: "re-read on 2026-12-11 1:03:43 PM PT - inbound 10 of 31 = 32.3% strict (20 of 31 = 64.5% including IN_PROGRESS), outbound 107 of 126 = 84.9%",
} as const;
export const lastBookedDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 112 scheduled OUTBOUND appointments give a non-zero denominator and 41 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 30 inbound appointments' receipts: OPEN 3, CLOSED 2, IMPORTED 18,
// IN_PROGRESS 6, TASK_COMPLETED 1. Load status mix across the 112 outbound appointments' loads:
// SHIPPED 32, LOADED 9, NEW 43, WINDOW_CHECKIN_DONE 19, LOADING 8, CANCELLED 1 (WISE casing
// normalised here).
export const facilityWideReceiptsCreated = 30; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 3; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 112; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 41; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-11T00:00:00", "2026-12-11T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 142, inbound: 30, outbound: 112, cancelLed: 0 },
  statusBreakdown: {
    inbound: {"NEW": 2, "NOT_CONFIRMED": 14, "CHECKED_IN": 6, "PRE_CHECK_IN_COMPLETE": 3, "WAITING_FOR_DRIVER": 2, "PENDING_DISPATCH": 3},
    outbound: {"NEW": 36, "NOT_CONFIRMED": 66, "CHECKED_IN": 6, "PENDING_DISPATCH": 2, "WAITING_FOR_DRIVER": 1, "PRE_CHECK_IN_COMPLETE": 1},
  },
  gurunanda: { appointments: 21, inbound: 7, outbound: 14 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks (partial day - the snapshot is
// early afternoon).
const loadStartedToday = 0;
const loadStartedTodayClosed = 0;
const receiveStartedToday = 2;
const receiveStartedTodayClosed = 0;
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: false,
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
    reason: "very small sample (2 receive tasks started at these doors on 2026-12-11 PT, none closed yet); published with its denominator so it cannot be misread as a rate",
  },
  reason: "small sample: only the tasks whose recorded start date is the snapshot day at these 23 doors; no LOAD task had started on 2026-12-11 PT at this snapshot, so the load rate is withheld rather than shown as 0%",
};

// Closed GURUNANDA tasks at Bay-4 docks, ALL TIME. NOT re-derived by this pull (the reachable
// closed-task window starts 2026-08-12 PT), so these remain the prior reconciliation figures.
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
  gurunandaLiveBay4Load: 5,
  gurunandaLiveBay4Receive: 4,
  gurunandaLiveBay4Total: 9,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's other live Bay-4 tasks (TASK-5445114 DOCK55; TASK-5438792 DOCK58) belong to KARAKA, LLC and sit outside the GURUNANDA scope. 5 Bay-4 tasks assigned to Arnulfo closed on 2026-12-11 PT before this 1:03:43 PM PT snapshot (TASK-5445158 DOCK57 LOAD, TASK-5445142 DOCK56 LOAD, TASK-5444738 DOCK52 LOAD, TASK-5444649 DOCK53 LOAD, TASK-5443080 DOCK54 LOAD), so the named filter's transaction count for the day is 7 = 2 live + 5 closed.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (8 of 8). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 12 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-11 1:03:43 PM PT: 5 LOAD + 7
// RECEIVE (9 GURUNANDA + 3 other customer). Anomalies on these rows are kept in place and flagged,
// never dropped or reassigned.
export const assignments: TaskRecord[] = [
  { taskId: "TASK-5090739", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 - daira gonzalez (assigneeUserId 1948070158297014492) - IN_PROGRESS - RECEIVE - start 2025-10-21 13:21 - receipt(s): RN-5002143 (CLOSED) - customer ORG-655875 - door DOCK50",
    assignee: "daira gonzalez", door: "DOCK50" },
  { taskId: "TASK-5445095", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445095 - ARNULFO MUNGUIA (assigneeUserId 89) - NEW - LOAD - start no startTime - load(s): LOAD-5046661 (WINDOW_CHECKIN_DONE) - customer ORG-655875 - door DOCK51",
    assignee: "ARNULFO MUNGUIA", door: "DOCK51" },
  { taskId: "TASK-5445441", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445441 - Gonzalo Rangel (assigneeUserId 2000828853478170980) - NEW - LOAD - start no startTime - load(s): LOAD-5046510 (WINDOW_CHECKIN_DONE) - customer ORG-655875 - door DOCK53",
    assignee: "Gonzalo Rangel", door: "DOCK53" },
  { taskId: "TASK-5445265", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445265 - ARNULFO MUNGUIA (assigneeUserId 89) - NEW - LOAD - start no startTime - load(s): LOAD-5046758, LOAD-5046757, LOAD-5046756, LOAD-5046755, LOAD-5046666, LOAD-5046663 (all WINDOW_CHECKIN_DONE) - customer ORG-655875 - door DOCK54",
    assignee: "ARNULFO MUNGUIA", door: "DOCK54" },
  { taskId: "TASK-5445092", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445092 - Fatima ponce (assigneeUserId 2053885581368619009) - IN_PROGRESS - RECEIVE - start 2026-12-11 09:26 - receipt(s): RN-5012078 (IN_PROGRESS) - customer ORG-655875 - door DOCK55",
    assignee: "Fatima ponce", door: "DOCK55" },
  { taskId: "TASK-5445114", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5445114 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-11 09:36 - receipt(s): RN-196806 (IN_PROGRESS) - customer ORG-585450 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
  { taskId: "TASK-5445423", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445423 - DANIEL BELTRAN (assigneeUserId 1932077596691410945) - NEW - LOAD - start no startTime - load(s): LOAD-5046628, LOAD-5046629 (WINDOW_CHECKIN_DONE) - customer ORG-655875 - door DOCK55",
    assignee: "DANIEL BELTRAN", door: "DOCK55" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07 10:27 - receipt(s): RN-194357 (IN_PROGRESS) - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5445412", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445412 - Luis Alberto Paredes (assigneeUserId 2000828853478171162) - NEW - LOAD - start no startTime - load(s): LOAD-5046687 (WINDOW_CHECKIN_DONE) - customer ORG-655875 - door DOCK58",
    assignee: "Luis Alberto Paredes", door: "DOCK58" },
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
