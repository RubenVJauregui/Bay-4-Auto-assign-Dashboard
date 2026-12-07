/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-07 14:36 PT (2026-12-07T22:36:00Z).
 *   Live read-only WISE/WMS pull. No WMS or WISE record was created, changed or deleted.
 *   Payloads behind this file: /wms/wms-location/search-by-paging (all 23 Bay-4 DOCK
 *   locations), /wms-bam/entry-ticket/search-by-paging (that pull's entry id per door),
 *   /wms-bam/inbound/receive-task/search-by-paging and
 *   /wms-bam/outbound/load-task/search-by-paging (active statuses facility-wide, then
 *   filtered to the 23 DOCK names; closed-today rows pulled by end time),
 *   /wms-bam/appointment/search-by-paging (appointment day 2026-12-07 PT, plus 2026-12-06
 *   and 2026-12-05 for context), and /mdm/organization + /wms-bam/user for names.
 *
 * TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with
 *   no offset. Every timestamp below was normalised explicitly and is printed as PT. Do NOT
 *   apply another zone shift.
 *
 * ============================ DEFINITIONS IN FORCE ============================
 *   DOOR OCCUPANCY (the headline "total doors occupied") - same rule as the previous
 *   snapshot, stated in full so the number cannot be misread:
 *     A door is OCCUPIED when the entry ticket registered to that door is still in status
 *     "Window Checked In" AND the work behind that ticket is still open - the ticket's own
 *     loadTask / receiveTask when WISE returns one, otherwise an open task on the same door
 *     that names the ticket's entry id or carries one of the ticket's activity / receipt
 *     numbers. The dock-master `dockStatus` flag is NOT used for the KPI because it is
 *     stale; flag-vs-live disagreements are flagged as anomalies and the flag count is
 *     published separately as dockFlagOccupiedCount. Both readings are published below and
 *     neither is silently substituted for the other.
 *     AT THIS SNAPSHOT: 5 of 23 doors occupied - DOCK53, DOCK54, DOCK55, DOCK58, DOCK62.
 *     The dock-master flag reads OCCUPIED on 10 doors, only 2 of which (DOCK53, DOCK55)
 *     carry live activity; a further 3 live-occupied doors (DOCK54 RESERVED, DOCK58 and
 *     DOCK62 AVAILABLE) are not flagged OCCUPIED at all.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = the live rule above
 *     Reserved  = dockStatus RESERVED and not live-occupied (0 doors at this snapshot;
 *                 DOCK54 reads RESERVED while live-occupied, so it is published as Occupied
 *                 and flagged as an anomaly instead)
 *     Available = everything else, INCLUDING doors whose dock-master flag still reads
 *                 OCCUPIED or RESERVED while no job is live on them. Those mismatches are
 *                 flagged with anomaly = true rather than being reported as occupied.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *     10 active = 7 RECEIVE + 3 LOAD on 10 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, with the GURUNANDA (ORG-655875) subset also
 *     published. Appointments carry NO dock or bay field, so a Bay-4-scoped appointment
 *     rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the ticket's window check-in time -> snapshot time.
 * ============================== VERIFIED LIVE ================================
 *   - Total doors occupied (live rule): 5 of 23 = 21.7%.
 *   - Total doors occupied (dock-master flag rule): 10 of 23 (plus 1 door at RESERVED).
 *   - Active Bay-4 tasks: 10 = 7 RECEIVE + 3 LOAD, on 10 doors
 *     (DOCK50, DOCK53, DOCK54, DOCK55, DOCK58, DOCK62, DOCK64, DOCK65, DOCK67, DOCK69).
 *   - Assignments by assignee (all customers): 10 = DANIELA GONZALEZ 3 · ARNULFO MUNGUIA 2 · daira gonzalez 1 · DANIEL BELTRAN 1 · julian rios 1 · Jorge Antonio Franco 1 · Gonzalo Rangel 1.
 *   - GURUNANDA-only subset (ORG-655875): 8 = DANIELA GONZALEZ 3 · ARNULFO MUNGUIA 1 · daira gonzalez 1 · DANIEL BELTRAN 1 · Jorge Antonio Franco 1 · Gonzalo Rangel 1.
 *   - Appointments on the 2026-12-07 PT day (facility-wide): 167 rows = 40 INBOUND + 125 OUTBOUND
 *     + 2 CANCEL-led OUTBOUND (excluded). GURUNANDA subset: 34 = 9 INBOUND + 25 OUTBOUND.
 *   - % scheduled inbounds received (facility-wide): 0 of 40 = 0.0%
 *     (IN_PROGRESS receipts included: 8 of 40 = 20.0%).
 *   - % scheduled outbounds loaded (facility-wide): 64 of 125 = 51.2%
 *     (appointment counts as loaded when at least one of its loads is SHIPPED or LOADED).
 *   - GURUNANDA: inbounds 0 of 9; outbounds loaded 5 of 25 = 20.0%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried by this pull): 213.
 * ============================ NOT COMPUTABLE HERE ============================
 *   Reported rather than substituted:
 *     - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *     - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt in this pull; the prior
 *       reconciliation-pull figures are carried forward and labelled rederived: false.
 * ============================ RE-CHECKED IN THIS PULL ========================
 *   - The named task "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name
 *     (no WMS field carries YMS task names). It remains resolved as a documented OPERATIONAL
 *     filter - customer = GURUNANDA (ORG-655875), assignee = ARNULFO MUNGUIA (userId 89),
 *     task type = LOAD (live out) / RECEIVE (live in) at DOCK50-DOCK72 - and every count
 *     produced by that filter is listed individually in namedTaskResolution.
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count:
 *     - DOCK50 TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 13:21:14 PT and is
 *       STILL IN_PROGRESS though its receipt RN-5002143 already reads CLOSED - over a year
 *       stale, and its entry ET-1027622 is not the ticket currently on the door.
 *     - DOCK67 has an open RECEIVE task (TASK-5439102) whose entry ET-1188754 is registered
 *       in WISE to DOCK64, so no entry ticket sits at DOCK67 itself.
 *     - DOCK64 carries two Window-Checked-In tickets; the later one (ET-1188982) is the one
 *       measured, and the earlier one (ET-1188754) is the ticket behind DOCK67's open task.
 *     - Live-occupied while the dock-master flag is not OCCUPIED: DOCK54 (RESERVED),
 *       DOCK58 (AVAILABLE), DOCK62 (AVAILABLE).
 *     - Flag OCCUPIED with no live job on the door: DOCK52, DOCK57, DOCK60, DOCK65, DOCK66,
 *       DOCK67, DOCK69, DOCK71.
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

export const TOTAL_DOORS = 23;

// Snapshot identity for this refresh.
export const snapshotAsOf = {
  utc: "2026-12-07T22:36:00Z",
  localPT: "2026-12-07 14:36 PT",
  dayPT: "2026-12-07",
  source: "live read-only WISE/WMS pull",
} as const;

// The occupancy rule the headline number uses, stated once so it cannot drift.
export const doorOccupancyRule =
  "OCCUPIED = the entry ticket registered to the door is still in status \"Window Checked In\" AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its activity / receipt numbers. The dock-master `dockStatus` flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// --- Section 1 - In-Yard FULL Equipment (TRAILER-only display) ---
// Outside the scope of this refresh: that KPI renders live from the WMS loader
// (loadInYardFullEquipment in src/lib/wms-loader.ts), so the static array stays
// empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

// Planned Orders context: WMS outbound orders for GURUNANDA (ORG-655875) at
// status PLANNED. Re-queried by this pull: 213 as of 2026-12-07 14:36 PT.
export const plannedGurunandaOrderCount = 213;
export const plannedGurunandaOrderCountRederived = true;

// --- Graza Dispatch Types (preserved for GrazaDispatchSummary component) ---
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

// --- Door Utilisation - all 23 doors, DOCK50-DOCK72 ---
// Occupied 5 · Ticket open / work closed 12 · Open task / no ticket 1 · Gate checked out 2 · Clear 3
// (re-read live at 2026-12-07 14:36 PT)
// Durations come from each occupied door's ticket window check-in time, measured to the
// snapshot above. Doors without live occupancy carry no duration.
// =====================================================================
export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Available",
    assignee: "daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5090739"],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1189131 (Window Checked In) · window check-in 2026-12-04 22:51:14 PT · 1 open task(s) · TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · RECEIVE · start 2025-10-21 13:21:14 · checked in 2025-10-22 10:41:46 · receipt(s): RN-5002143 (CLOSED) · customer ORG-655875 · NOTE: the ticket on this door (ET-1189131) is still checked in while its own load task TASK-5439683 reads CLOSED at 2026-12-07 11:25:22 - job finished, ticket never checked out (the open task above sits on entry ET-1027622 and is not the task behind the checked-in ticket) · ANOMALY NOTE: TASK-5090739 has been IN_PROGRESS since 2025-10-21 with a CLOSED receipt",
    anomaly: false,
  },
  {
    door: "DOCK51",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1188147 (Window Checked In) · window check-in 2026-12-03 12:21:24 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1188147) is still checked in while its own load task TASK-5438076 reads CLOSED at 2026-12-07 10:20:18 - job finished, ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (clear) · dock OCCUPIED, space EMPTY · no entry ticket registered to this door · 0 open task(s) · NOTE: the location record still points at ET-1188017, which WISE has registered to DOCK57 and gate-checked-out - stale link, no ticket on this door · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "DANIEL BELTRAN (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5441294"],
    duration: "19m occupied (entry ET-1189703 \"Live Load\" window check-in 2026-12-07 14:16:50 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5441294 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · LOAD · start 2026-12-07 14:27:50 · load(s): LOAD-5045418, LOAD-5045421, LOAD-5045592 (all LOADING) · customer ORG-655875",
    anomaly: false,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "Gonzalo Rangel (LOAD NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5441252"],
    duration: "1h 3m occupied (entry ET-1189672 \"Live Load\" window check-in 2026-12-07 13:32:36 PT) · dock RESERVED, space OCCUPIED · 1 open task(s) · TASK-5441252 · Gonzalo Rangel (assigneeUserId 2000828853478170980) · NEW · LOAD · start no startTime · load(s): LOAD-5046044 (WINDOW_CHECKIN_DONE) · customer ORG-655875 · ANOMALY: live occupancy while dock-master `dockStatus` reads RESERVED",
    anomaly: true,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5441164"],
    duration: "2h 29m occupied (entry ET-1189595 \"Live Load\" window check-in 2026-12-07 12:06:19 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5441164 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-07 13:11:59 · load(s): LOAD-5045984 (LOADED) · customer ORG-655875",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1189347 (Window Checked In) · window check-in 2026-12-07 07:05:39 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1189347) is still checked in while its own load task TASK-5440692 reads CLOSED at 2026-12-07 09:16:27 - job finished, ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (gate checked out) · dock OCCUPIED, space OCCUPIED · entry ET-1188017 (Gate Checked Out) · window check-in 2026-12-03 08:15:50 PT · 0 open task(s) · NOTE: the truck on this door was gate-checked-out, so the ticket is no longer open · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5438792"],
    duration: "3d 5h 50m occupied (entry ET-1188647 \"Live Delivery\" window check-in 2026-12-04 08:45:06 PT) · dock AVAILABLE, space OCCUPIED · 1 open task(s) · TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 (IN_PROGRESS) · customer ORG-585450 (KARAKA, LLC) · NOTE: the ticket carries no loadTask/receiveTask in the payload; the open task behind it is identified by the ticket's own activity RN-194357 and entry ET-1188647 · ANOMALY: live occupancy while dock-master `dockStatus` still reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK59",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (clear) · dock AVAILABLE, space EMPTY · no entry ticket on the door · 0 open task(s)",
    anomaly: false,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1188409 (Window Checked In) · window check-in 2026-12-03 18:22:56 PT · 0 open task(s) · NOTE: the ticket's activity RN-5011830 belongs to a receipt task that is no longer open, so nothing behind the ticket is live - ticket never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK61",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1187188 (Window Checked In) · window check-in 2026-12-01 11:40:12 PT · 0 open task(s) · NOTE: the ticket's activity RN-196558 belongs to a receipt task that is no longer open - ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439665"],
    duration: "2d 19h 47m occupied (entry ET-1189056 window check-in 2026-12-04 18:48:54 PT) · dock AVAILABLE, space EMPTY · 1 open task(s) · TASK-5439665 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-04 18:56:31 · checked in 2026-12-04 18:56:33 · receipt(s): RN-5011883 (IN_PROGRESS) · customer ORG-655875 · NOTE: the ticket carries no loadTask/receiveTask in the payload; the open task behind it is identified by the ticket's own activity RN-5011883 and entry ET-1189056 · ANOMALY: live occupancy while dock-master `dockStatus` still reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK63",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1188984 (Window Checked In) · window check-in 2026-12-04 15:22:41 PT · 0 open task(s) · NOTE: the ticket's activity RN-5011829 belongs to receive task TASK-5439519, which closed at 2026-12-07 10:56:38 - job finished, ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK64",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5431033"],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1188982 (Window Checked In) · window check-in 2026-12-04 15:21:00 PT · 1 open task(s) · TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-11-25 17:52:58 · checked in 2026-11-25 19:21:12 · receipt(s): RN-5011741 (IN_PROGRESS) · customer ORG-655875 · NOTE: the ticket on this door (ET-1188982) carries activity RN-5011847, whose task TASK-5439517 closed at 2026-12-07 12:57:45 - job finished, ticket never checked out; the open task above sits on entry ET-1186078 and is not the task behind the checked-in ticket · NOTE: a second Window-Checked-In ticket (ET-1188754, 2026-12-04 10:47:11) is also registered to DOCK64 but is older than the one measured",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Available",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5429183"],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1187032 (Window Checked In) · window check-in 2026-12-01 07:35:37 PT · 1 open task(s) · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876, RN-195671 (both IN_PROGRESS) · customer ORG-585450 (KARAKA, LLC) · NOTE: the ticket's own activity RN-196534 belongs to a receipt task that is no longer open; the open task above sits on entry ET-1185386 and is not the task behind the checked-in ticket · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1184169 (Window Checked In) · window check-in 2026-11-19 15:32:37 PT · 0 open task(s) · NOTE: the ticket's activity RN-5011643 belongs to a receipt task that is no longer open - ticket never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK67",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439102"],
    duration: "No live occupancy duration (open task no ticket) · dock OCCUPIED, space EMPTY · no entry ticket registered to this door · 1 open task(s) · TASK-5439102 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-04 16:12:16 · checked in 2026-12-04 16:12:51 · receipt(s): RN-5011885 (IN_PROGRESS) · customer ORG-655875 · NOTE: the open task's entry ET-1188754 is registered in WISE to DOCK64, so no ticket is checked in at DOCK67 itself · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (gate checked out) · dock AVAILABLE, space EMPTY · entry ET-1184494 (Gate Checked Out) · window check-in 2026-11-20 12:02:57 PT · 0 open task(s) · NOTE: the truck was gate-checked-out and its load task TASK-5426700 is CLOSED, so nothing is live on the door",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Available",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5381972"],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1188457 (Window Checked In) · window check-in 2026-12-03 21:17:46 PT · 1 open task(s) · TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 (IMPORTED) · customer ORG-655875 · NOTE: the ticket's own activity RN-5011840 belongs to a receipt task that is no longer open; the open task above sits on entry ET-1162686 and is not the task behind the checked-in ticket · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK70",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1172826 (Window Checked In) · window check-in 2026-10-20 19:19:44 PT · 0 open task(s) · NOTE: the ticket's activity RN-5011023 belongs to a receipt task that is no longer open - ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK71",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (clear) · dock OCCUPIED, space EMPTY · no entry ticket registered to this door · 0 open task(s) · NOTE: the location record still points at ET-1182729, which WISE has registered to DOCK63 - stale link, no ticket on this door · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1185321 (Window Checked In) · window check-in 2026-11-24 08:31:47 PT · 0 open task(s) · NOTE: the ticket's activity RN-195991 belongs to a receipt task that is no longer open - ticket never checked out",
    anomaly: false,
  },
];
const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = entry ticket Window Checked In + that ticket's work still open, snapshot 2026-12-07 14:36 PT.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: `${occupied}/23`,
    numerator: occupied,
    denominator: 23,
    percentage: 21.7,
  },
  {
    label: "Doors w/ Active Tasks",
    value: `${doorsWithTasks}`,
    numerator: doorsWithTasks,
    denominator: 23,
    percentage: 43.5,
  },
  {
    label: "Doors Available",
    value: `${available}`,
    numerator: available,
    denominator: 23,
    percentage: 78.3,
  },
  {
    label: "Anomalies",
    value: `${anomalyDoors}`,
    numerator: anomalyDoors,
    denominator: 23,
    percentage: 47.8,
  },
];

// 0 doors are published with status Reserved: DOCK54 reads dockStatus RESERVED while
// live-occupied, so it is published as Occupied and flagged as an anomaly instead.
export const reservedDoorCount = reserved;

// Cross-check figures for the headline occupancy number - published so the flag-vs-live
// disagreement can be audited rather than taken on trust.
export const dockFlagOccupiedCount = 10; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 1; // `dockStatus` = RESERVED, flag only (DOCK54)
export const dockFlagMatchingLive = 2; // of the OCCUPIED-flagged doors, live-occupied (DOCK53, DOCK55)
export const doorsOccupiedLive = 5;
export const doorsTicketOpenWorkClosed = 12;
export const doorsOpenTaskNoTicket = 1;
export const doorsGateCheckedOut = 2;
export const doorsClear = 3;

// BAY 4 ACTIVE TASKS: 10 total = 7 RECEIVE + 3 LOAD on 10 doors
// (DOCK50, DOCK53, DOCK54, DOCK55, DOCK58, DOCK62, DOCK64, DOCK65, DOCK67, DOCK69).
// GURUNANDA (ORG-655875) scope: 8 tasks; ORG-585450 (KARAKA, LLC): 2.
export const bay4AllCustomerActiveTaskCount = 10;
export const bay4AllCustomerActiveReceiveCount = 7;
export const bay4AllCustomerActiveLoadCount = 3;

// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-07 14:36 PT live open tasks:
//       DANIELA GONZALEZ (3)
//       ARNULFO MUNGUIA (1)
//       daira gonzalez (1)
//       DANIEL BELTRAN (1)
//       Jorge Antonio Franco (1)
//       Gonzalo Rangel (1)
// = 8 GURUNANDA tasks. Names are reproduced exactly as WISE returns
// them in assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "DANIELA GONZALEZ", taskCount: 3 },
  { name: "ARNULFO MUNGUIA", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "Gonzalo Rangel", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 10 tasks (2026-12-07 14:36 PT).
//       DANIELA GONZALEZ (3)
//       ARNULFO MUNGUIA (2)
//       daira gonzalez (1)
//       DANIEL BELTRAN (1)
//       julian rios (1)
//       Jorge Antonio Franco (1)
//       Gonzalo Rangel (1)
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "DANIELA GONZALEZ", taskCount: 3 },
  { name: "ARNULFO MUNGUIA", taskCount: 2 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "julian rios", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "Gonzalo Rangel", taskCount: 1 },
];
// All-time assignment counts - preserved from prior baseline (Jul 13 2026).
// NOT re-pulled in this refresh (out of scope of the request); carried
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-07 PT:
// 40 inbound : 125 outbound of 165 appointments that are not CANCEL-led
// (2 CANCEL-led outbound rows excluded).
// This is appointment-level and facility-wide by necessity: appointments carry no dock or
// bay field, so no Bay-4-scoped version of this mix exists. Labels stay exactly
// "Outbound"/"Inbound" because OperationalMetrics.tsx keys its colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 125, total: 165 },
  { label: "Inbound", count: 40, total: 165 },
];
export const appointmentMixAvailable = true;

// The same mix for the GURUNANDA (ORG-655875) subset of the day's appointments.
export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 25, total: 34 },
  { label: "Inbound", count: 9, total: 34 },
];

// Surrounding days, re-read by this pull.
export const appointmentDayContext = {
  dayPT: "2026-12-07",
  day: { inbound: 40, outbound: 125, total: 165 },
  carriedForward: {
    "2026-12-06": { inbound: 0, outbound: 0, total: 0 },
    "2026-12-05": { inbound: 3, outbound: 0, total: 3 },
  },
  note: "2026-12-06 (Sunday) carried no appointment records in WMS at all; 2026-12-05 held 3 inbound only. Both were re-read by this pull (not carried forward) and are unchanged.",
} as const;

// Mix of the 10 ACTIVE Bay-4 tasks (door-scoped, physical):
// 3 LOAD (outbound) + 7 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 3, total: 10 },
  { label: "Inbound", count: 7, total: 10 },
];

// --- Schedule Data (facility-wide, 2026-12-07 PT) ---
// Denominators are the day's appointment counts (CANCEL-led appointments excluded), because
// the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 40 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true;       // 125 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 40;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 125;
export const scheduledOutboundLoaded = 64;
export const pctScheduledInboundReceived = 0.0;
export const pctScheduledOutboundLoaded = 51.2;
// Receipt in IN_PROGRESS counted as reached (kept as a separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 8;
export const pctScheduledInboundReceivedIncludingInProgress = 20.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 9;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 25;
export const gurunandaScheduledOutboundLoaded = 5;
export const pctGurunandaScheduledOutboundLoaded = 20.0;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last booked day reference (2026-12-05 PT) - re-read by this pull, unchanged.
// Kept as its own object so it can never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-05",
  inboundOrders: 3,
  inboundReceived: 0,
  pctInboundReceived: 0.0,
  inboundStatusBreakdown: { CHECKED_IN: 1, NEW: 2 },
  outboundOrders: 0,
  outboundLoaded: 0,
  pctOutboundLoaded: null,
  note: "re-read on 2026-12-07 14:36 PT - inbound 0 of 3 = 0.0%, outbound had no denominator; identical to the previous snapshot's reading",
} as const;
export const lastBookedDayScheduleRederived = true;

// Guard for any consumer of the outbound rate: no longer zero-denominator at this snapshot,
// kept so the component contract does not change.
export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 125 scheduled OUTBOUND appointments give a non-zero denominator and 64 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull. NOT refreshed here.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 40 inbound appointments' receipts: IMPORTED 23, IN_PROGRESS 8, OPEN 7, EXCEPTION 1, FORCE_CLOSED 1.
// Load status mix across the 125 outbound appointments' loads: SHIPPED 51, NEW 37, LOADING 18, LOADED 13, WINDOW_CHECKIN_DONE 5, CANCELLED 1.
export const facilityWideReceiptsCreated = 40; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts at status RECEIVED
export const facilityWideLoadsCreated = 125; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 51; // load objects at status SHIPPED
export const facilityWideContextRederived = true;

// Appointment-level cross-check for the day (facility-wide). This is the source of the two
// appointment denominators above, not a substitute for them.
export const appointmentCrossCheck = {
  window: ["2026-12-07T00:00:00", "2026-12-07T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 165, inbound: 40, outbound: 125, cancelLed: 2 },
  statusBreakdown: {
    inbound: { "NOT_CONFIRMED": 18, "CHECKED_IN": 11, "NEW": 7, "PENDING_DISPATCH": 2, "WAITING_FOR_DRIVER": 2 },
    outbound: { "CHECKED_IN": 61, "NOT_CONFIRMED": 42, "NEW": 21, "PRE_CHECK_IN_COMPLETE": 1 },
  },
  gurunanda: { appointments: 34, inbound: 9, outbound: 25 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: LOAD tasks that STARTED today at Bay-4 docks.
// startTimeFrom/startTimeTo DO filter on this surface; the pair below is derived from the
// per-door load-task payloads, so it is a small but real sample.
const loadStartedToday = 4;
const loadStartedTodayClosed = 2;
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: true,
  load: {
    startedToday: loadStartedToday,
    closed: loadStartedTodayClosed,
    inProgress: loadStartedToday - loadStartedTodayClosed,
    pctClosed: loadStartedToday ? Math.round((loadStartedTodayClosed / loadStartedToday) * 1000) / 10 : null,
  },
  receive: { published: false, reason: "only 1 receive task started on the snapshot day at these doors (0 closed), too few to publish a completion rate" },
  reason: "small sample: only the load tasks whose recorded start date is the snapshot day at these 23 doors",
};

// Closed GURUNANDA tasks at Bay-4 docks, ALL TIME. NOT re-derived by this pull: no Bay-4
// subset was rebuilt, so these remain the prior reconciliation-pull figures, labelled as such.
export const closedGurunandaAtBay4AllTime = { load: 3219, receive: 739 };
export const closedGurunandaAtBay4Rederived = false;

// Assigned Activity - the task named "Guru live out / in assign to Arnulfo" / Bay 4.
// The phrase is NOT a stored WISE task name; it is resolved here as an explicit operational
// filter and every count it produces is listed, so the user can audit the interpretation:
//   customer = GURUNANDA, LLC (ORG-655875) AND assignee = ARNULFO MUNGUIA (userId 89)
//   AND door in DOCK50-DOCK72, split LOAD (live out) / RECEIVE (live in).
export const namedTaskResolution = {
  taskName: "Guru live out / in assign to Arnulfo",
  storedWiseField: false,
  resolutionMethod: "operational filter (customer GURUNANDA + assignee ARNULFO MUNGUIA + Bay-4 doors), not a stored task name",
  // Live work for Arnulfo on GURUNANDA Bay-4 tasks at the snapshot
  liveOut: 1,
  liveIn: 0,
  liveOutTaskIds: ["TASK-5441164"],
  liveInTaskIds: [],
  // Closed today (endTime on the snapshot day, PT)
  closedToday: 8,
  closedTodayOut: 8,
  closedTodayIn: 0,
  closedTodayTaskIds: [
    "TASK-5441124",
    "TASK-5439653",
    "TASK-5439687",
    "TASK-5439685",
    "TASK-5439683",
    "TASK-5438161",
    "TASK-5438076",
    "TASK-5437623",
  ],
  transactionsToday: 9,
  // All of Arnulfo's live Bay-4 holdings, including other customers
  arnulfoLiveBay4Tasks: 2,
  arnulfoLiveBay4Gurunanda: 1,
  arnulfoLiveBay4OtherCustomers: 1,
  // Every GURUNANDA live task at Bay 4, any assignee (context for the named filter)
  gurunandaLiveBay4Load: 3,
  gurunandaLiveBay4Receive: 5,
  gurunandaLiveBay4Total: 8,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's second live Bay-4 task (TASK-5438792, DOCK58, RECEIVE) belongs to KARAKA, LLC and is therefore outside the GURUNANDA scope of the named filter. The 8 tasks closed today are all LOAD at DOCK50/DOCK51/DOCK53/DOCK54/DOCK55/DOCK56.",
};

// Door occupancy duration: available for every live-occupied door that carries a checked-in
// entry ticket (5 of 5 at this snapshot, 2026-12-07 14:36 PT).
// Ticket-open/work-closed, open-task/no-ticket and clear doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 10 active Bay-4 task records (DOCK50-DOCK72), read 2026-12-07 14:36 PT.
// 3 LOAD + 7 RECEIVE (8 GURUNANDA + 2 other customer).
// Anomalies present on these rows are kept in place and flagged, never dropped or reassigned.
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · RECEIVE · start 2025-10-21 13:21:14 · checked in 2025-10-22 10:41:46 · receipt(s): RN-5002143 (CLOSED) · customer ORG-655875 · door DOCK50",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5441294",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5441294 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · LOAD · start 2026-12-07 14:27:50 · load(s): LOAD-5045418, LOAD-5045421, LOAD-5045592 (LOADING) · customer ORG-655875 · door DOCK53",
    assignee: "DANIEL BELTRAN",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5441252",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5441252 · Gonzalo Rangel (assigneeUserId 2000828853478170980) · NEW · LOAD · start no startTime · load(s): LOAD-5046044 (WINDOW_CHECKIN_DONE) · customer ORG-655875 · door DOCK54",
    assignee: "Gonzalo Rangel",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5441164",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5441164 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-07 13:11:59 · load(s): LOAD-5045984 (LOADED) · customer ORG-655875 · door DOCK55",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK55",
  },
  {
    taskId: "TASK-5438792",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 (IN_PROGRESS) · customer ORG-585450 · door DOCK58",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK58",
  },
  {
    taskId: "TASK-5439665",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439665 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-04 18:56:31 · checked in 2026-12-04 18:56:33 · receipt(s): RN-5011883 (IN_PROGRESS) · customer ORG-655875 · door DOCK62",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK62",
  },
  {
    taskId: "TASK-5431033",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-11-25 17:52:58 · checked in 2026-11-25 19:21:12 · receipt(s): RN-5011741 (IN_PROGRESS) · customer ORG-655875 · door DOCK64",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5429183",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876, RN-195671 (both IN_PROGRESS) · customer ORG-585450 · door DOCK65",
    assignee: "julian rios",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5439102",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439102 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-04 16:12:16 · checked in 2026-12-04 16:12:51 · receipt(s): RN-5011885 (IN_PROGRESS) · customer ORG-655875 · door DOCK67",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK67",
  },
  {
    taskId: "TASK-5381972",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 (IMPORTED) · customer ORG-655875 · door DOCK69",
    assignee: "Jorge Antonio Franco",
    door: "DOCK69",
  },
];
