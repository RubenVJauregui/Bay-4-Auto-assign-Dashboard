/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-09 13:46 PT (2026-12-09T21:46:00Z).
 *   Live read-only WISE/WMS pull. No WMS or WISE record was created, changed or deleted.
 *   Payloads behind this file: /wms/wms-location/search-by-paging (all 23 Bay-4 DOCK
 *   locations), /wms-bam/entry-ticket/search-by-paging (every ticket still in status
 *   "Window Checked In", then filtered by the ticket's own dock reference) plus
 *   /wms-bam/entry-ticket/{id} per candidate ticket,
 *   /wms-bam/inbound/receive-task/search-by-paging and
 *   /wms-bam/outbound/load-task/search-by-paging (active statuses facility-wide, then
 *   filtered to the 23 DOCK names; closed rows pulled by end time for 2026-12-09 PT),
 *   /wms-bam/inbound/receipt/search-by-paging and /wms-bam/outbound/load/{id} for the
 *   receipt / load statuses quoted below, and
 *   /wms-bam/appointment/search-by-paging (appointment day 2026-12-09 PT, plus 2026-12-08 and
 *   2026-12-07 for context).
 *
 * TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with
 *   no offset. Every timestamp below was normalised explicitly and is printed as PT. Do NOT
 *   apply another zone shift.
 *
 * ============================ DEFINITIONS IN FORCE ============================
 *   DOOR OCCUPANCY (the headline "total doors occupied") - rule unchanged from the previous
 *   snapshot, stated in full so the number cannot be misread:
 *     A door is OCCUPIED when the entry ticket registered to that door is still in status
 *     "Window Checked In" AND the work behind that ticket is still open - the ticket's own
 *     loadTask / receiveTask when WISE returns one, otherwise an open task (NEW /
 *     IN_PROGRESS / EXCEPTION) on the same door that names the ticket's entry id or carries
 *     one of the ticket's activity / receipt / load numbers. A ticket whose every
 *     referencing task is CLOSED / FORCE_CLOSED is reported as "ticket open / work closed",
 *     NOT as occupancy. The dock-master `dockStatus` flag is NOT used for the KPI because it
 *     is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is
 *     published separately as dockFlagOccupiedCount. Both readings are published below and
 *     neither is silently substituted for the other.
 *     AT THIS SNAPSHOT: 8 of 23 doors occupied - DOCK50, DOCK51, DOCK54, DOCK56, DOCK57, DOCK58, DOCK65, DOCK69.
 *     The dock-master flag reads OCCUPIED on 16 doors, only
 *     3 of which (DOCK51, DOCK54, DOCK58) carry live activity; a
 *     further 5 live-occupied doors (DOCK50 RESERVED, DOCK56,
 *     DOCK57 and DOCK69 AVAILABLE, DOCK65 RESERVED) are not flagged OCCUPIED at all.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = the live rule above
 *     Reserved  = dockStatus RESERVED and not live-occupied (1 door: DOCK52)
 *     Available = everything else, INCLUDING doors whose dock-master flag still reads
 *                 OCCUPIED while no job is live on them. Those mismatches are flagged with
 *                 anomaly = true rather than being reported as occupied.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *     11 active = 10 RECEIVE + 1 LOAD on 8 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, with the GURUNANDA (ORG-655875) subset also
 *     published. Appointments carry NO dock or bay field, so a Bay-4-scoped appointment
 *     rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the ticket's window check-in time -> snapshot time.
 * ============================== VERIFIED LIVE ================================
 *   - Total doors occupied (live rule): 8 of 23 = 34.8%.
 *   - Total doors occupied (dock-master flag rule): 16 of 23 (plus 3 doors at RESERVED).
 *   - Active Bay-4 tasks: 11 = 10 RECEIVE + 1 LOAD, on 8 doors
 *     (DOCK50, DOCK51, DOCK54, DOCK56, DOCK57, DOCK58, DOCK65, DOCK69).
 *   - Assignments by assignee (all customers): 11 = ARNULFO MUNGUIA 6 · Gonzalo Rangel 1 · DANIELA GONZALEZ 1 · julian rios 1 · Jorge Antonio Franco 1 · daira gonzalez 1.
 *   - GURUNANDA-only subset (ORG-655875): 5 = Gonzalo Rangel 1 · DANIELA GONZALEZ 1 · Jorge Antonio Franco 1 · daira gonzalez 1 · ARNULFO MUNGUIA 1.
 *   - Appointments on the 2026-12-09 PT day (facility-wide): 171 rows = 45 INBOUND + 126 OUTBOUND
 *     + 2 CANCEL-led rows (excluded) -> 169 rate-eligible = 43 INBOUND + 126 OUTBOUND.
 *     GURUNANDA subset: 31 = 9 INBOUND + 22 OUTBOUND.
 *   - % scheduled inbounds received (facility-wide): 0 of 43 = 0.0%
 *     (IN_PROGRESS receipts included: 15 of 43 = 34.9%).
 *   - % scheduled outbounds loaded (facility-wide): 63 of 126 = 50.0%
 *     (appointment counts as loaded when at least one of its loads is SHIPPED or LOADED).
 *   - GURUNANDA: inbounds 0 of 9; outbounds loaded 15 of 22 = 68.2%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried by this pull): 168.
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
 *   - The dock-master `entryId` link is stale on several doors (it lags the ticket that is
 *     actually on the door); each door row records both readings.
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count:
 *     - DOCK50 TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 13:21:14 PT and is
 *       STILL IN_PROGRESS though its receipt RN-5002143 already reads CLOSED - over a year
 *       stale, and its entry ET-1027622 is not the ticket currently on the door.
 *     - DOCK69's live ticket ET-1162686 has been Window Checked In since 2026-09-30 10:46:48
 *       PT (70d) behind TASK-5381972 (RECEIVE NEW, receipt RN-5010583 IMPORTED). The door is
 *       counted occupied by the stated rule; the age of the ticket is a data-hygiene anomaly.
 *     - DOCK65 carries two checked-in tickets with open work: ET-1190622 (2026-12-08 16:02:05)
 *       and ET-1185386 (2026-11-24 09:33:58, 15d).
 *     - DOCK57 carries two checked-in tickets with open work: ET-1190305 and ET-1190255.
 *     - Live-occupied while the dock-master flag is not OCCUPIED: DOCK50 (RESERVED),
 *       DOCK56 (AVAILABLE), DOCK57 (AVAILABLE), DOCK65 (RESERVED), DOCK69 (AVAILABLE).
 *     - Flag OCCUPIED with no live job on the door: DOCK53, DOCK55, DOCK59, DOCK60, DOCK61,
 *       DOCK62, DOCK63, DOCK64, DOCK66, DOCK68, DOCK70, DOCK71, DOCK72.
 *     - Every one of the 15 non-occupied doors still carries at least one ticket in status
 *       "Window Checked In" whose work is closed - tickets are routinely never checked out.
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
  utc: "2026-12-09T21:46:00Z",
  localPT: "2026-12-09 13:46 PT",
  dayPT: "2026-12-09",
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
// status PLANNED. Re-queried by this pull: 168 as of 2026-12-09 13:46 PT.
export const plannedGurunandaOrderCount = 168;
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
// Occupied 8 · Reserved 1 · Ticket open / work closed 15 · Open task / no ticket 0 · Clear 0
// (re-read live at 2026-12-09 13:46 PT)
// Durations come from each occupied door's ticket window check-in time, measured to the
// snapshot above. Doors without live occupancy carry no duration.
// =====================================================================
export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Occupied",
    assignee: "Gonzalo Rangel (RECEIVE NEW) + daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443454", "TASK-5090739"],
    duration: "39m occupied (entry ET-1191170 window check-in 2026-12-09 13:06:26 PT) · dock RESERVED, space OCCUPIED · 2 open task(s) · TASK-5443454 · Gonzalo Rangel (assigneeUserId 2000828853478170980) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-196963 (IMPORTED) · customer ORG-655875 ; TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · RECEIVE · start 2025-10-21 13:21:14 · checked in 2025-10-22 10:41:46 · receipt(s): RN-5002143 (CLOSED) · customer ORG-655875 · NOTE: the dock-master `entryId` link still points at ET-1191004 (Gate Checked Out); the live ticket on the door is ET-1191170 · ANOMALY: live occupancy while dock-master `dockStatus` reads RESERVED",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5443269"],
    duration: "3h 32m occupied (entry ET-1191020 window check-in 2026-12-09 10:13:05 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5443269 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-09 10:54:05 · checked in 2026-12-09 10:54:08 · receipt(s): RN-196649 (IN_PROGRESS), RN-196543 (IN_PROGRESS) · customer ORG-585450",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Reserved",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock RESERVED, space EMPTY · entry ET-1190675 (Window Checked In) · window check-in 2026-12-08 18:04:48 PT · 0 open task(s) · referencing tasks: TASK-5442698=CLOSED - the ticket was never checked out · NOTE: the dock-master `entryId` link points at ET-1191101 (Window Checked In)",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1189924 (Window Checked In) · window check-in 2026-12-07 23:10:17 PT · 0 open task(s) · referencing tasks: TASK-5441675=CLOSED - the ticket was never checked out · NOTE: the dock-master `entryId` link points at ET-1190449 (Window Checked In) · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443080"],
    duration: "4h 57m occupied (entry ET-1190932 window check-in 2026-12-09 08:48:56 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5443080 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 12:22:58 · load(s): LOAD-5046358 (LOADING), LOAD-5046483 (LOADED), LOAD-5046210 (LOADED) · customer ORG-655875",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1191101 (Window Checked In) · window check-in 2026-12-09 11:51:35 PT · 0 open task(s) · referencing tasks: TASK-5443386=CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK56",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5443120"],
    duration: "4h 42m occupied (entry ET-1190944 window check-in 2026-12-09 09:03:10 PT) · dock AVAILABLE, space OCCUPIED · 1 open task(s) · TASK-5443120 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-09 09:58:17 · checked in 2026-12-09 09:58:19 · receipt(s): RN-196805 (IN_PROGRESS) · customer ORG-585450 · NOTE: the dock-master `entryId` link still points at ET-1191004 (Gate Checked Out); the live ticket on the door is ET-1190944 · ANOMALY: live occupancy while dock-master `dockStatus` reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK57",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE NEW) ×2",
    customer: "ORG-585450",
    taskIds: ["TASK-5442339", "TASK-5442189"],
    duration: "1d 2h 24m occupied (entry ET-1190305 window check-in 2026-12-08 11:21:36 PT) · dock AVAILABLE, space OCCUPIED · 2 open task(s) · TASK-5442339 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-196127 (IMPORTED), RN-196128 (IMPORTED) · customer ORG-585450 ; TASK-5442189 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-195123 (IMPORTED), RN-195124 (IMPORTED) · customer ORG-585450 · NOTE: a second checked-in ticket (ET-1190255, window check-in 2026-12-08 10:14:50 PT) is also registered to this door and still carries open work · NOTE: the dock-master `entryId` link still points at ET-1190954 (Window Checked In); the live ticket on the door is ET-1190305 · ANOMALY: live occupancy while dock-master `dockStatus` reads AVAILABLE · NOTE: the ticket behind this live job has been checked in for more than a day, so the duration is a data-hygiene signal as much as a dwell time",
    anomaly: true,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5438792"],
    duration: "5d 5h 1m occupied (entry ET-1188647 window check-in 2026-12-04 08:44:21 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 (IN_PROGRESS) · customer ORG-585450 · NOTE: the dock-master `entryId` link still points at ET-1190268 (Gate Checked Out); the live ticket on the door is ET-1188647 · NOTE: the ticket behind this live job has been checked in for more than a day, so the duration is a data-hygiene signal as much as a dwell time",
    anomaly: false,
  },
  {
    door: "DOCK59",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1183752 (Window Checked In) · window check-in 2026-11-18 16:57:59 PT · 0 open task(s) · referencing tasks: TASK-5424859=CLOSED - the ticket was never checked out · NOTE: the dock-master `entryId` link points at ET-1188742 (Gate Checked Out) · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189789 (Window Checked In) · window check-in 2026-12-07 16:07:46 PT · 0 open task(s) · referencing tasks: TASK-5441462=CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK61",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1190642 (Window Checked In) · window check-in 2026-12-08 16:35:25 PT · 0 open task(s) · referencing tasks: TASK-5442676=CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK62",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189056 (Window Checked In) · window check-in 2026-12-04 18:48:34 PT · 0 open task(s) · referencing tasks: TASK-5439665=FORCE_CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK63",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1188984 (Window Checked In) · window check-in 2026-12-04 15:21:50 PT · 0 open task(s) · referencing tasks: TASK-5439519=CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK64",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189863 (Window Checked In) · window check-in 2026-12-07 19:04:34 PT · 0 open task(s) · referencing tasks: TASK-5441578=CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK65",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS) + julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450, ORG-655875",
    taskIds: ["TASK-5442644", "TASK-5429183"],
    duration: "21h 43m occupied (entry ET-1190622 window check-in 2026-12-08 16:02:05 PT) · dock RESERVED, space EMPTY · 2 open task(s) · TASK-5442644 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-08 16:02:47 · checked in 2026-12-08 16:02:48 · receipt(s): RN-5011836 (IN_PROGRESS) · customer ORG-655875 ; TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876 (IN_PROGRESS), RN-195671 (IN_PROGRESS) · customer ORG-585450 · NOTE: a second checked-in ticket (ET-1185386, window check-in 2026-11-24 09:33:58 PT) is also registered to this door and still carries open work · ANOMALY: live occupancy while dock-master `dockStatus` reads RESERVED",
    anomaly: true,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189838 (Window Checked In) · window check-in 2026-12-07 18:02:38 PT · 0 open task(s) · referencing tasks: TASK-5441571=CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK67",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1185393 (Window Checked In) · window check-in 2026-11-24 09:48:26 PT · 0 open task(s) · referencing tasks: TASK-5429207=CLOSED - the ticket was never checked out · NOTE: the dock-master `entryId` link points at ET-1188754 (Window Checked In)",
    anomaly: false,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1177841 (Window Checked In) · window check-in 2026-10-30 13:40:03 PT · 0 open task(s) · referencing tasks: TASK-5408610=CLOSED - the ticket was never checked out · NOTE: the dock-master `entryId` link points at ET-1184494 (Gate Checked Out) · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK69",
    status: "Occupied",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5381972"],
    duration: "70d 2h 59m occupied (entry ET-1162686 window check-in 2026-09-30 10:46:48 PT) · dock AVAILABLE, space EMPTY · 1 open task(s) · TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 (IMPORTED) · customer ORG-655875 · NOTE: the dock-master `entryId` link still points at ET-1190729 (Window Checked In); the live ticket on the door is ET-1162686 · ANOMALY: live occupancy while dock-master `dockStatus` reads AVAILABLE · NOTE: the ticket behind this live job has been checked in for more than a day, so the duration is a data-hygiene signal as much as a dwell time",
    anomaly: true,
  },
  {
    door: "DOCK70",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189891 (Window Checked In) · window check-in 2026-12-07 20:43:29 PT · 0 open task(s) · referencing tasks: TASK-5441640=CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK71",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1176765 (Window Checked In) · window check-in 2026-10-28 20:09:36 PT · 0 open task(s) · referencing tasks: TASK-5406898=CLOSED - the ticket was never checked out · NOTE: the dock-master `entryId` link points at ET-1182729 (Window Checked In) · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1185321 (Window Checked In) · window check-in 2026-11-24 08:30:16 PT · 0 open task(s) · referencing tasks: TASK-5429045=CLOSED - the ticket was never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
];
const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = entry ticket Window Checked In + that ticket's work still open, snapshot 2026-12-09 13:46 PT.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: `${occupied}/23`,
    numerator: occupied,
    denominator: 23,
    percentage: 34.8,
  },
  {
    label: "Doors w/ Active Tasks",
    value: `${doorsWithTasks}`,
    numerator: doorsWithTasks,
    denominator: 23,
    percentage: 34.8,
  },
  {
    label: "Doors Available",
    value: `${available}`,
    numerator: available,
    denominator: 23,
    percentage: 60.9,
  },
  {
    label: "Anomalies",
    value: `${anomalyDoors}`,
    numerator: anomalyDoors,
    denominator: 23,
    percentage: 78.3,
  },
];

// 1 door is published with status Reserved: DOCK52 carries dockStatus RESERVED with no live job
// on it. The live-occupied RESERVED-flagged doors (DOCK50, DOCK65) are published as Occupied and
// flagged as anomalies instead.
export const reservedDoorCount = reserved;

// Cross-check figures for the headline occupancy number - published so the flag-vs-live
// disagreement can be audited rather than taken on trust.
export const dockFlagOccupiedCount = 16; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 3; // `dockStatus` = RESERVED, flag only (DOCK50, DOCK52, DOCK65)
export const dockFlagMatchingLive = 3; // of the OCCUPIED-flagged doors, live-occupied (DOCK51, DOCK54, DOCK58)
export const doorsOccupiedLive = 8;
export const doorsTicketOpenWorkClosed = 15;
export const doorsOpenTaskNoTicket = 0;
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;


// BAY 4 ACTIVE TASKS: 11 total = 10 RECEIVE + 1 LOAD on 8 doors
// (DOCK50, DOCK51, DOCK54, DOCK56, DOCK57, DOCK58, DOCK65, DOCK69).
// GURUNANDA (ORG-655875) scope: 5 tasks; ORG-585450 (KARAKA, LLC): 6.
export const bay4AllCustomerActiveTaskCount = 11;
export const bay4AllCustomerActiveReceiveCount = 10;
export const bay4AllCustomerActiveLoadCount = 1;


// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-09 13:46 PT live open tasks (5 GURUNANDA tasks):
//       Gonzalo Rangel (1)
//       DANIELA GONZALEZ (1)
//       Jorge Antonio Franco (1)
//       daira gonzalez (1)
//       ARNULFO MUNGUIA (1)
// = 5 GURUNANDA tasks. Names are reproduced exactly as WISE returns
// them in assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "Gonzalo Rangel", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "ARNULFO MUNGUIA", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 11 tasks (2026-12-09 13:46 PT).
//       ARNULFO MUNGUIA (6)
//       Gonzalo Rangel (1)
//       DANIELA GONZALEZ (1)
//       julian rios (1)
//       Jorge Antonio Franco (1)
//       daira gonzalez (1)
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 6 },
  { name: "Gonzalo Rangel", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "julian rios", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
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


// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-09 PT:
// 43 inbound : 126 outbound of 169 appointments that are not CANCEL
// (2 CANCEL-led rows excluded, of 171 rows pulled).
// This is appointment-level and facility-wide by necessity: appointments carry no dock or
// bay field, so no Bay-4-scoped version of this mix exists. Labels stay exactly
// "Outbound"/"Inbound" because OperationalMetrics.tsx keys its colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 126, total: 169 },
  { label: "Inbound", count: 43, total: 169 },
];
export const appointmentMixAvailable = true;

// The same mix for the GURUNANDA (ORG-655875) subset of the day's appointments.
export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 22, total: 31 },
  { label: "Inbound", count: 9, total: 31 },
];

// Surrounding days, re-read by this pull.
export const appointmentDayContext = {
  dayPT: "2026-12-09",
  day: { inbound: 43, outbound: 126, total: 169 },
  carriedForward: {
    "2026-12-08": { inbound: 34, outbound: 121, total: 155 },
    "2026-12-07": { inbound: 37, outbound: 117, total: 154 },
  },
  note: "2026-12-08 (155) and 2026-12-07 (154) were re-read by this pull, not carried forward; both are the CANCEL-excluded counts.",
} as const;

// Mix of the 11 ACTIVE Bay-4 tasks (door-scoped, physical):
// 1 LOAD (outbound) + 10 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 1, total: 11 },
  { label: "Inbound", count: 10, total: 11 },
];


// --- Schedule Data (facility-wide, 2026-12-09 PT) ---
// Denominators are the day's appointment counts (CANCEL-led appointments excluded), because
// the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 43 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true;       // 126 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 43;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 126;
export const scheduledOutboundLoaded = 63;
export const pctScheduledInboundReceived = 0.0;
export const pctScheduledOutboundLoaded = 50.0;
// Receipt in IN_PROGRESS counted as reached (kept as a separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 15;
export const pctScheduledInboundReceivedIncludingInProgress = 34.9;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 9;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 22;
export const gurunandaScheduledOutboundLoaded = 15;
export const pctGurunandaScheduledOutboundLoaded = 68.2;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Previous booked day reference (2026-12-08 PT) - re-read by this pull.
// Kept as its own object so it can never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-08",
  inboundOrders: 34,
  inboundReceived: 0,
  pctInboundReceived: 0.0,
  inboundStatusBreakdown: { CHECKED_IN: 19, NOT_CONFIRMED: 10, NEW: 4, PENDING_DISPATCH: 1 },
  outboundOrders: 121,
  outboundLoaded: 111,
  pctOutboundLoaded: 91.7,
  note: "re-read on 2026-12-09 13:46 PT - inbound 0 of 34 = 0.0%, outbound 111 of 121 = 91.7%",
} as const;
export const lastBookedDayScheduleRederived = true;

// Guard for any consumer of the outbound rate: no longer zero-denominator at this snapshot,
// kept so the component contract does not change.
export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 126 scheduled OUTBOUND appointments give a non-zero denominator and 63 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull. NOT refreshed here.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};


// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 43 inbound appointments' receipts: IMPORTED 19, IN_PROGRESS 15, OPEN 7, CLOSED 2.
// Load status mix across the 126 outbound appointments' loads: SHIPPED 43, NEW 40, LOADED 20, WINDOW_CHECKIN_DONE 13, LOADING 10.
export const facilityWideReceiptsCreated = 43; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts at status RECEIVED
export const facilityWideLoadsCreated = 126; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 43; // load objects at status SHIPPED
export const facilityWideContextRederived = true;

// Appointment-level cross-check for the day (facility-wide). This is the source of the two
// appointment denominators above, not a substitute for them.
export const appointmentCrossCheck = {
  window: ["2026-12-09T00:00:00", "2026-12-09T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 169, inbound: 43, outbound: 126, cancelLed: 2 },
  statusBreakdown: {
    inbound: {"NEW": 6, "NOT_CONFIRMED": 17, "CHECKED_IN": 19, "PRE_CHECK_IN_COMPLETE": 1},
    outbound: {"NOT_CONFIRMED": 46, "CHECKED_IN": 47, "NEW": 33},
  },
  gurunanda: { appointments: 31, inbound: 9, outbound: 22 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};


// Door-scoped completion: LOAD tasks that STARTED today at Bay-4 docks.
// startTimeFrom/startTimeTo do NOT filter on this surface; the pair below is derived from the
// per-door load-task payloads, so it is a small but real sample.
const loadStartedToday = 5;
const loadStartedTodayClosed = 4;
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: true,
  load: {
    startedToday: loadStartedToday,
    closed: loadStartedTodayClosed,
    inProgress: loadStartedToday - loadStartedTodayClosed,
    pctClosed: loadStartedToday ? Math.round((loadStartedTodayClosed / loadStartedToday) * 1000) / 10 : null,
  },
  receive: { published: false, reason: "only 2 receive task(s) started on the snapshot day at these doors (0 closed), too few to publish a completion rate" },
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
  liveOutTaskIds: ["TASK-5443080"],
  liveInTaskIds: [],
  // Closed today (endTime on the snapshot day, PT)
  closedToday: 2,
  closedTodayOut: 2,
  closedTodayIn: 0,
  closedTodayTaskIds: [ "TASK-5442698", "TASK-5442695" ],
  transactionsToday: 3,
  // All of Arnulfo's live Bay-4 holdings, including other customers
  arnulfoLiveBay4Tasks: 6,
  arnulfoLiveBay4Gurunanda: 1,
  arnulfoLiveBay4OtherCustomers: 5,
  // Every GURUNANDA live task at Bay 4, any assignee (context for the named filter)
  gurunandaLiveBay4Load: 1,
  gurunandaLiveBay4Receive: 4,
  gurunandaLiveBay4Total: 5,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's other live Bay-4 tasks (TASK-5443269 DOCK51, TASK-5443120 DOCK56, TASK-5442339 + TASK-5442189 DOCK57, TASK-5438792 DOCK58 - all RECEIVE) belong to KARAKA, LLC and are therefore outside the GURUNANDA scope of the named filter. The 2 tasks closed today are LOAD at DOCK51 and DOCK52.",
};


// Door occupancy duration: available for every live-occupied door that carries a checked-in
// entry ticket (8 of 8 at this snapshot, 2026-12-09 13:46 PT).
// Ticket-open/work-closed and the RESERVED door carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 11 active Bay-4 task records (DOCK50-DOCK72), read 2026-12-09 13:46 PT.
// 1 LOAD + 10 RECEIVE (5 GURUNANDA + 6 other customer).
// Anomalies present on these rows are kept in place and flagged, never dropped or reassigned.
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5443454",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443454 · Gonzalo Rangel (assigneeUserId 2000828853478170980) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-196963 (IMPORTED) · customer ORG-655875 · door DOCK50",
    assignee: "Gonzalo Rangel",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5443269",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5443269 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-09 10:54:05 · checked in 2026-12-09 10:54:08 · receipt(s): RN-196649 (IN_PROGRESS), RN-196543 (IN_PROGRESS) · customer ORG-585450 · door DOCK51",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK51",
  },
  {
    taskId: "TASK-5443120",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5443120 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-09 09:58:17 · checked in 2026-12-09 09:58:19 · receipt(s): RN-196805 (IN_PROGRESS) · customer ORG-585450 · door DOCK56",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK56",
  },
  {
    taskId: "TASK-5442644",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5442644 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-08 16:02:47 · checked in 2026-12-08 16:02:48 · receipt(s): RN-5011836 (IN_PROGRESS) · customer ORG-655875 · door DOCK65",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5442339",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5442339 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-196127 (IMPORTED), RN-196128 (IMPORTED) · customer ORG-585450 · door DOCK57",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK57",
  },
  {
    taskId: "TASK-5442189",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5442189 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-195123 (IMPORTED), RN-195124 (IMPORTED) · customer ORG-585450 · door DOCK57",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK57",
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
    taskId: "TASK-5429183",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876 (IN_PROGRESS), RN-195671 (IN_PROGRESS) · customer ORG-585450 · door DOCK65",
    assignee: "julian rios",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5381972",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 (IMPORTED) · customer ORG-655875 · door DOCK69",
    assignee: "Jorge Antonio Franco",
    door: "DOCK69",
  },
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · RECEIVE · start 2025-10-21 13:21:14 · checked in 2025-10-22 10:41:46 · receipt(s): RN-5002143 (CLOSED) · customer ORG-655875 · door DOCK50",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5443080",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443080 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 12:22:58 · load(s): LOAD-5046358 (LOADING), LOAD-5046483 (LOADED), LOAD-5046210 (LOADED) · customer ORG-655875 · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
];
