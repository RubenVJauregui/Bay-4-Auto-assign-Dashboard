/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-11 09:28:48 PT (2026-12-11T17:28:48.025Z).
 *   Live read-only WISE/WMS pull. No WMS or WISE record was created, changed or deleted.
 *   Payloads behind this file: /wms/wms-location/search-by-paging (all 23 Bay-4 DOCK
 *   locations, one `name` query per door), /wms-bam/entry-ticket/search-by-paging (status
 *   "Window Checked In", newest 500, then filtered by each ticket's own `dockName`) plus
 *   /wms-bam/entry-ticket/search-by-paging?entryId= per candidate ticket (every door's
 *   dock-master `entryId` and every `entryId` named by an open Bay-4 task),
 *   /wms-bam/inbound/receive-task/search-by-paging and
 *   /wms-bam/outbound/load-task/search-by-paging (status NEW / IN_PROGRESS / EXCEPTION
 *   facility-wide, then filtered to the 23 DOCK names), and
 *   /wms-bam/appointment/search-by-paging (appointmentTimePeriod = appointment days
 *   2026-12-11, 2026-12-10 and 2026-12-09 PT, 138 / 158 / 164 rows respectively).
 *
 * TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header come back as
 *   FACILITY-LOCAL (PT) wall-clock strings with no offset. Every timestamp below was
 *   normalised explicitly and is printed as PT. Do NOT apply another zone shift.
 *
 * ============================ DEFINITIONS IN FORCE ============================
 *   DOOR OCCUPANCY (the headline "total doors occupied") - rule unchanged from the previous
 *   snapshot, stated in full so the number cannot be misread:
 *     A door is OCCUPIED when the entry ticket registered to that door is still in status
 *     "Window Checked In" AND the work behind that ticket is still open - the ticket's own
 *     receiptTask / loadTask when WISE returns one, otherwise an open task (NEW /
 *     IN_PROGRESS / EXCEPTION) on the same door that names the ticket's entry id or carries
 *     one of the ticket's activity / receipt / load numbers. A ticket whose every
 *     referencing task is CLOSED / FORCE_CLOSED is reported as "ticket open / work closed",
 *     NOT as occupancy. The dock-master `dockStatus` flag is NOT used for the KPI because it
 *     is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is
 *     published separately as dockFlagOccupiedCount. Both readings are published below and
 *     neither is silently substituted for the other.
 *     AT THIS SNAPSHOT: 10 of 23 doors occupied - DOCK51, DOCK52, DOCK53, DOCK54, DOCK55,
 *     DOCK58, DOCK61, DOCK62, DOCK65, DOCK69.
 *     The dock-master flag reads OCCUPIED on 18 doors, only
 *     9 of which (DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK61, DOCK62, DOCK65, DOCK69)
 *     carry live activity; a
 *     further 1 live-occupied door (DOCK58 AVAILABLE) is not flagged OCCUPIED at all.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = the live rule above
 *     Reserved  = dockStatus RESERVED and not live-occupied (1 door at this snapshot:
 *                 DOCK50 carries dockStatus RESERVED)
 *     Available = everything else, INCLUDING doors whose dock-master flag still reads
 *                 OCCUPIED while no job is live on them. Those mismatches are flagged with
 *                 anomaly = true rather than being reported as occupied.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *     11 active = 7 RECEIVE + 4 LOAD on 11 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, with the GURUNANDA (ORG-655875) subset also
 *     published. Appointments carry NO dock or bay field, so a Bay-4-scoped appointment
 *     rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the ticket's window check-in time -> snapshot time.
 * ============================== VERIFIED LIVE ================================
 *   - Total doors occupied (live rule): 10 of 23 = 43.5%.
 *   - Total doors occupied (dock-master flag rule): 18 of 23 (1 door at RESERVED, DOCK50).
 *   - Active Bay-4 tasks: 11 = 7 RECEIVE + 4 LOAD, on 11 doors
 *     (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK58, DOCK61, DOCK62, DOCK65, DOCK69).
 *   - Assignments by assignee (all customers): 11 = ARNULFO MUNGUIA 5 · DANIELA GONZALEZ 1 ·
 *     daira gonzalez 1 · Fatima ponce 1 · Gonzalo Rangel 1 · Jorge Antonio Franco 1 ·
 *     julian rios 1.
 *   - GURUNANDA-only subset (ORG-655875): 9 = ARNULFO MUNGUIA 4 · DANIELA GONZALEZ 1 ·
 *     daira gonzalez 1 · Fatima ponce 1 · Gonzalo Rangel 1 · Jorge Antonio Franco 1.
 *   - Appointments on the 2026-12-11 PT day (facility-wide): 138 rows = 28 INBOUND + 110
 *     OUTBOUND + 0 CANCEL-led rows (excluded) -> 138 rate-eligible.
 *     GURUNANDA subset: 19 = 5 INBOUND + 14 OUTBOUND.
 *   - % scheduled inbounds received (facility-wide): 0 of 28 = 0.0%.
 *     Receipts still IN_PROGRESS are NOT counted in that strict figure; counting them
 *     additively gives 4 of 28 = 14.3%.
 *   - % scheduled outbounds loaded (facility-wide): 10 of 110 = 9.1%
 *     (appointment counts as loaded when at least one of its loads is SHIPPED or LOADED).
 *   - GURUNANDA: inbounds 0 of 5 = 0.0%; outbounds loaded 0 of 14 = 0.0%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried by this pull): 176.
 *   - PULL TIMING, please read before comparing with earlier snapshots: this pull ran at
 *     2026-12-11 09:28:48 PT, i.e. about 90 minutes into the operating day. Facility-wide on
 *     2026-12-11 PT only 7 receive task(s) had closed and 2 load task(s) had closed (the
 *     newest closed load task in the newest reachable window ended 2026-12-11 09:09:09 PT),
 *     and 0 of those closes were at a Bay-4 door. The two schedule rates above are therefore
 *     genuinely low at this hour rather than suppressed or missing. 2026-12-10 PT - the last
 *     completed operating day - is published in full below as lastBookedDaySchedule: 107 of
 *     126 outbound appointments loaded (84.9%).
 * ============================ NOT COMPUTABLE HERE ============================
 *   Reported rather than substituted:
 *     - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *     - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt in this pull; the prior
 *       reconciliation-pull figures are carried forward and labelled rederived: false.
 *     - Door-scoped load completion: 0 load tasks started on 2026-12-11 PT at these doors, so
 *       the rate has a zero denominator and is not published as a percentage.
 *     - Entry-ticket pagination is a server-side no-op (pageNum returns page 1 again) and its
 *       date filters are no-ops too, so the Window-Checked-In set reachable in one request is
 *       the newest 500 tickets (back to 2026-12-07 14:16:25 PT). Doors whose live
 *       ticket predates that window are still covered because each door's dock-master
 *       `entryId` ticket and every ticket named by an active task were resolved individually
 *       by `entryId` (DOCK58 ET-1188647, DOCK65 ET-1185386 and DOCK69 ET-1162686 are all
 *       older than the paging window and were resolved that way).
 * ============================ RE-CHECKED IN THIS PULL ========================
 *   - The named task "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name
 *     (no WMS field carries YMS task names). It remains resolved as a documented OPERATIONAL
 *     filter - customer = GURUNANDA (ORG-655875), assignee = ARNULFO MUNGUIA (userId 89),
 *     task type = LOAD (live out) / RECEIVE (live in) at DOCK50-DOCK72 - and every count
 *     produced by that filter is listed individually in namedTaskResolution.
 *   - All 23 dock locations were re-read one by one; 1 carries dockStatus RESERVED (DOCK50).
 *   - The dock-master `entryId` link is stale on several doors (it lags the ticket that is
 *     actually on the door, and on a few doors it points at another door's ticket); each door
 *     row records both readings.
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count (10 doors flagged: DOCK58, DOCK59, DOCK60,
 *   DOCK63, DOCK64, DOCK66, DOCK67, DOCK70, DOCK71, DOCK72):
 *     - DOCK50 TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 13:21:14 PT and is
 *       STILL IN_PROGRESS though its receipt RN-5002143 already reads CLOSED - over a year
 *       stale, and its entry ET-1027622 is Dock Checked In, not Window Checked In, so the door
 *       carries no live occupancy and is reported as Reserved (dockStatus RESERVED).
 *     - DOCK69's live ticket ET-1162686 has been Window Checked In since
 *       2026-09-30 10:46:50 PT (71d 23h 41m) behind TASK-5381972
 *       (RECEIVE NEW, receipt RN-5010583 IMPORTED). The door is counted occupied by the
 *       stated rule; the age of the ticket is a data-hygiene anomaly.
 *     - DOCK65's live work sits behind a ticket checked in 2026-11-24 09:36:39 PT
 *       (16d 23h 52m); the dock-master ticket ET-1190622 on the same door has work that
 *       was FORCE_CLOSED, so it is not counted as occupancy.
 *     - DOCK58 carries two checked-in tickets; only ET-1188647 still has open work
 *       (TASK-5438792 IN_PROGRESS). The dock-master ticket ET-1191291's work TASK-5443624
 *       closed during this period, so the published duration uses the older, still-open one.
 *     - Live-occupied while the dock-master flag is not OCCUPIED: DOCK58 (AVAILABLE).
 *     - Flag OCCUPIED with no live job on the door (9): DOCK59, DOCK60, DOCK63, DOCK64,
 *       DOCK66, DOCK67, DOCK70, DOCK71, DOCK72.
 *     - The dock-master `entryId` on DOCK50 (ET-1191815), DOCK67 (ET-1188754) and DOCK71
 *       (ET-1182729) points at a ticket that belongs to another door; those doors were
 *       re-read from their own tickets.
 *     - 46 tickets across 10 non-occupied doors are still in status
 *       "Window Checked In" although their work is closed - tickets are routinely never
 *       checked out.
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
  utc: "2026-12-11T17:28:48.025Z",
  localPT: "2026-12-11 09:28:48 PT",
  dayPT: "2026-12-11",
  source: "live read-only WISE/WMS pull",
} as const;

// The occupancy rule the headline number uses, stated once so it cannot drift.
export const doorOccupancyRule =
  "OCCUPIED = the entry ticket registered to the door is still in status \"Window Checked In\" AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own receiptTask / loadTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its activity / receipt numbers. The dock-master `dockStatus` flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// --- Section 1 - In-Yard FULL Equipment (TRAILER-only display) ---
// Outside the scope of this refresh: that KPI renders live from the WMS loader
// (loadInYardFullEquipment in src/lib/wms-loader.ts), so the static array stays
// empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

// Planned Orders context: WMS outbound orders for GURUNANDA (ORG-655875) at
// status PLANNED. Re-queried by this pull: 176 as of 2026-12-11 09:28:48 PT.
export const plannedGurunandaOrderCount = 176;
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
// Occupied 10 · Reserved 1 · Ticket open / work closed 11 · Open task / no ticket 1 · Clear 2
// (re-read live at 2026-12-11 09:28:48 PT)
// Durations come from each occupied door's ticket window check-in time, measured to the
// snapshot above. Doors without live occupancy carry no duration.
// =====================================================================
export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Reserved",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock RESERVED, space OCCUPIED · 5 ticket(s) registered to this door are all still Window Checked In although their work is closed (ET-1191312 window check-in 2026-12-09 16:07:32 PT, ET-1191170 2026-12-09 13:07:06 PT · receiptTask TASK-5443454 FORCE_CLOSED, ET-1190331 2026-12-08 11:51:00 PT, ET-1190158 2026-12-08 08:58:57 PT, ET-1189837 2026-12-07 17:58:22 PT · receiptTask TASK-5441570 CLOSED) · open task with no checked-in ticket on this door: TASK-5090739 (IN_PROGRESS, daira gonzalez, RECEIVE, start 2025-10-21 13:21:14 PT, receipt RN-5002143 CLOSED) whose entry ET-1027622 is Dock Checked In, not Window Checked In · the dock-master `entryId` link points at ET-1191815, a ticket that is not registered to this door (its own dockName is DOCK166)",
    anomaly: false,
  },
  {
    door: "DOCK51",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5445095"],
    duration:
      "16m occupied (entry ET-1192251 window check-in 2026-12-11 09:12:39 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5445095 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · LOAD · start no startTime · checked in not checked in at dock · load(s): LOAD-5046661 (WINDOW_CHECKIN_DONE) · customer ORG-655875 · 4 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1191799, ET-1191020, ET-1190673, ET-1190504)",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5444738"],
    duration:
      "17h 28m occupied (entry ET-1191965 window check-in 2026-12-10 16:00:47 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5444738 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-10 16:04:01 · checked in 2026-12-10 16:18:38 · load(s): LOAD-5046751 (LOADED), LOAD-5046575 (LOADED), LOAD-5046574 (LOADED) · customer ORG-655875 · 3 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1191308, ET-1190675, ET-1189927)",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5444649"],
    duration:
      "18h 30m occupied (entry ET-1191891 window check-in 2026-12-10 14:58:46 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5444649 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-10 15:04:32 · checked in 2026-12-10 15:05:12 · load(s): LOAD-5046545 (LOADED), LOAD-5046641 (LOADED) · customer ORG-655875 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189924)",
    anomaly: false,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443080"],
    duration:
      "2d 0h 38m occupied (entry ET-1190932 window check-in 2026-12-09 08:50:23 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5443080 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 12:22:58 · checked in 2026-12-09 12:26:26 · load(s): LOAD-5046358 (LOADED), LOAD-5046483 (LOADED), LOAD-5046680 (LOADED), LOAD-5046210 (LOADED) · customer ORG-655875 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189928)",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: "Gonzalo Rangel (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5445092"],
    duration:
      "20m occupied (entry ET-1192246 window check-in 2026-12-11 09:08:04 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5445092 · Gonzalo Rangel (assigneeUserId 2000828853478170980) · IN_PROGRESS · RECEIVE · start 2026-12-11 09:26:31 · checked in 2026-12-11 09:26:32 · receipt(s): RN-5012078 (IN_PROGRESS) · customer ORG-655875 · 3 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1191577, ET-1191245, ET-1190277)",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1191837 (Window Checked In) · window check-in 2026-12-10 13:23:34 PT · 0 open task(s) · entry ET-1191353 (Window Checked In) · window check-in 2026-12-09 18:07:55 PT · 0 open task(s) · referencing tasks: TASK-5443693=CLOSED · entry ET-1190944 (Window Checked In) · window check-in 2026-12-09 09:04:27 PT · 0 open task(s) · referencing tasks: TASK-5443120=FORCE_CLOSED (ARNULFO MUNGUIA) · 2 further ticket(s) on this door: ET-1191274=Window Checked In, ET-1190449=Window Checked In · the dock-master `entryId` link (ET-1191863) is Gate Checked Out",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1190255 (Window Checked In) · window check-in 2026-12-08 10:16:28 PT · 0 open task(s) · referencing tasks: TASK-5442189=CLOSED (ARNULFO MUNGUIA) · entry ET-1190305 (Window Checked In) · window check-in 2026-12-08 11:22:44 PT · 0 open task(s) · referencing tasks: TASK-5442339=CLOSED · entry ET-1190665 (Window Checked In) · window check-in 2026-12-08 17:21:00 PT · 0 open task(s) · referencing tasks: TASK-5442693=FORCE_CLOSED · 1 further ticket(s) on this door: ET-1190954=Window Checked In",
    anomaly: false,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5438792"],
    duration:
      "7d 0h 43m occupied (entry ET-1188647 window check-in 2026-12-04 08:45:06 PT) · dock AVAILABLE, space OCCUPIED · 1 open task(s) · TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 (IN_PROGRESS) · customer ORG-585450 · the dock-master `entryId` link points at ET-1191291 (Window Checked In since 2026-12-09 15:28:32 PT) but its work TASK-5443624 is CLOSED, so it is not counted as occupancy · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189759) · ANOMALY: live occupancy while dock-master dockStatus reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK59",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1191285 (Window Checked In) · window check-in 2026-12-09 15:26:34 PT · 0 open task(s) · referencing tasks: TASK-5443618=CLOSED (DANIELA GONZALEZ) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189789 (Window Checked In) · window check-in 2026-12-07 16:08:10 PT · 0 open task(s) · referencing tasks: TASK-5441462=CLOSED (DANIELA GONZALEZ) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK61",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443625"],
    duration:
      "1d 17h 59m occupied (entry ET-1191293 window check-in 2026-12-09 15:29:19 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5443625 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-10 21:23:42 · checked in 2026-12-10 21:23:44 · receipt(s): RN-5011851 (IN_PROGRESS) · customer ORG-655875 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190642)",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Occupied",
    assignee: "Fatima ponce (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5444326"],
    duration:
      "22h 17m occupied (entry ET-1191709 window check-in 2026-12-10 11:11:48 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5444326 · Fatima ponce (assigneeUserId 2053885581368619009) · IN_PROGRESS · RECEIVE · start 2026-12-10 11:47:38 · checked in 2026-12-10 11:47:41 · receipt(s): RN-5011841 (IN_PROGRESS) · customer ORG-655875 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1191287)",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1188984 (Window Checked In) · window check-in 2026-12-04 15:22:41 PT · 0 open task(s) · referencing tasks: TASK-5439519=CLOSED · entry ET-1182729 (Window Checked In) · window check-in 2026-11-16 15:51:17 PT · 0 open task(s) · referencing tasks: TASK-5422515=FORCE_CLOSED · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK64",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1191997 (Window Checked In) · window check-in 2026-12-10 17:20:45 PT · 0 open task(s) · referencing tasks: TASK-5444773=CLOSED · entry ET-1189863 (Window Checked In) · window check-in 2026-12-07 19:05:30 PT · 0 open task(s) · referencing tasks: TASK-5441578=CLOSED (DANIELA GONZALEZ) · 2 further ticket(s) on this door: ET-1189778=Window Checked In, ET-1188754=Window Checked In · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK65",
    status: "Occupied",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5429183"],
    duration:
      "16d 23h 52m occupied (entry ET-1185386 window check-in 2026-11-24 09:36:39 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876 (IN_PROGRESS), RN-195671 (IN_PROGRESS) · customer ORG-585450 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190622 · TASK-5442644 FORCE_CLOSED) · the dock-master `entryId` link points at ET-1190622; the ticket behind this occupancy is ET-1185386",
    anomaly: false,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189838 (Window Checked In) · window check-in 2026-12-07 18:03:02 PT · 0 open task(s) · referencing tasks: TASK-5441571=CLOSED (Fatima ponce) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK67",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (no ticket registered to this door) · dock OCCUPIED, space EMPTY · no Window Checked In ticket currently carries dockName DOCK67 and no open task names this door · the dock-master `entryId` link points at ET-1188754, a ticket that is not registered to this door (its own dockName is DOCK64) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1191365 (Window Checked In) · window check-in 2026-12-09 18:53:07 PT · 0 open task(s) · referencing tasks: TASK-5443700=CLOSED (DANIELA GONZALEZ) · entry ET-1191296 (Window Checked In) · window check-in 2026-12-09 15:30:05 PT · 0 open task(s) · referencing tasks: TASK-5443626=CLOSED (JESUS ESPINOZA)",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Occupied",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5381972"],
    duration:
      "71d 23h 41m occupied (entry ET-1162686 window check-in 2026-09-30 10:46:50 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 (IMPORTED) · customer ORG-655875 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190729) · the dock-master `entryId` link points at ET-1190729; the ticket behind this occupancy is ET-1162686",
    anomaly: false,
  },
  {
    door: "DOCK70",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189891 (Window Checked In) · window check-in 2026-12-07 20:44:29 PT · 0 open task(s) · referencing tasks: TASK-5441640=CLOSED · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK71",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (no ticket registered to this door) · dock OCCUPIED, space OCCUPIED · no Window Checked In ticket currently carries dockName DOCK71 and no open task names this door · the dock-master `entryId` link points at ET-1182729, a ticket that is not registered to this door (its own dockName is DOCK63) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1185321 (Window Checked In) · window check-in 2026-11-24 08:31:47 PT · 0 open task(s) · referencing tasks: TASK-5429045=CLOSED · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
];
const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = entry ticket Window Checked In + that ticket's work still open, snapshot 2026-12-11 09:28:48 PT.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: `${occupied}/23`,
    numerator: occupied,
    denominator: 23,
    percentage: 43.5,
  },
  {
    label: "Doors w/ Active Tasks",
    value: `${doorsWithTasks}`,
    numerator: doorsWithTasks,
    denominator: 23,
    percentage: 47.8,
  },
  {
    label: "Doors Available",
    value: `${available}`,
    numerator: available,
    denominator: 23,
    percentage: 52.2,
  },
  {
    label: "Anomalies",
    value: `${anomalyDoors}`,
    numerator: anomalyDoors,
    denominator: 23,
    percentage: 43.5,
  },
];

// 1 door is published with status Reserved: DOCK50, which carries dockStatus RESERVED and
// has no live job. The live-occupied and the reserved readings do not overlap.
export const reservedDoorCount = reserved;

// Cross-check figures for the headline occupancy number - published so the flag-vs-live
// disagreement can be audited rather than taken on trust.
export const dockFlagOccupiedCount = 18; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 1; // `dockStatus` = RESERVED, flag only (DOCK50)
export const dockFlagMatchingLive = 9; // of the OCCUPIED-flagged doors, live-occupied (DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK61, DOCK62, DOCK65, DOCK69)
export const doorsOccupiedLive = 10;
export const doorsTicketOpenWorkClosed = 11;
export const doorsOpenTaskNoTicket = 1;
export const doorsGateCheckedOut = 0;
export const doorsClear = 2;


// BAY 4 ACTIVE TASKS: 11 total = 7 RECEIVE + 4 LOAD on 11 doors
// (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK58, DOCK61, DOCK62, DOCK65, DOCK69).
// GURUNANDA (ORG-655875) scope: 9 tasks; ORG-585450 (KARAKA, LLC): 2.
export const bay4AllCustomerActiveTaskCount = 11;
export const bay4AllCustomerActiveReceiveCount = 7;
export const bay4AllCustomerActiveLoadCount = 4;


// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-11 09:28:48 PT live open tasks (9 GURUNANDA tasks):
//       ARNULFO MUNGUIA (4)
//       DANIELA GONZALEZ (1)
//       daira gonzalez (1)
//       Fatima ponce (1)
//       Gonzalo Rangel (1)
//       Jorge Antonio Franco (1)
// = 9 GURUNANDA tasks. Names are reproduced exactly as WISE returns
// them in assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 4 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "Fatima ponce", taskCount: 1 },
  { name: "Gonzalo Rangel", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 11 tasks (2026-12-11 09:28:48 PT).
//       ARNULFO MUNGUIA (5)
//       DANIELA GONZALEZ (1)
//       daira gonzalez (1)
//       Fatima ponce (1)
//       Gonzalo Rangel (1)
//       Jorge Antonio Franco (1)
//       julian rios (1)
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 5 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "Fatima ponce", taskCount: 1 },
  { name: "Gonzalo Rangel", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "julian rios", taskCount: 1 },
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


// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-11 PT:
// 28 inbound : 110 outbound of 138 appointments that are not CANCEL
// (0 CANCEL-led rows excluded, of 138 rows pulled).
// This is appointment-level and facility-wide by necessity: appointments carry no dock or
// bay field, so no Bay-4-scoped version of this mix exists. Labels stay exactly
// "Outbound"/"Inbound" because OperationalMetrics.tsx keys its colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 110, total: 138 },
  { label: "Inbound", count: 28, total: 138 },
];
export const appointmentMixAvailable = true;

// The same mix for the GURUNANDA (ORG-655875) subset of the day's appointments.
export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 14, total: 19 },
  { label: "Inbound", count: 5, total: 19 },
];

// Surrounding days, re-read by this pull (CANCEL-led rows excluded in both).
export const appointmentDayContext = {
  dayPT: "2026-12-11",
  day: { inbound: 28, outbound: 110, total: 138 },
  carriedForward: {
    "2026-12-10": { inbound: 32, outbound: 126, total: 158 },
    "2026-12-09": { inbound: 39, outbound: 122, total: 161 },
  },
  note: "2026-12-10 (158 of 158 rows, 0 CANCEL excluded) and 2026-12-09 (161 of 164 rows, 2 CANCEL-led appointments excluded, 1 row with no appointment action) were re-read by this pull, not carried forward.",
} as const;

// Mix of the 11 ACTIVE Bay-4 tasks (door-scoped, physical):
// 4 LOAD (outbound) + 7 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 4, total: 11 },
  { label: "Inbound", count: 7, total: 11 },
];


// --- Schedule Data (facility-wide, 2026-12-11 PT) ---
// Denominators are the day's appointment counts (CANCEL-led appointments excluded), because
// the door cannot be joined to an appointment any other way.
//
// RECEIPT STATUS VOCABULARY, checked in this pull so the inbound rate cannot be misread:
// the WISE receipt statuses actually observed are IMPORTED, OPEN, IN_PROGRESS,
// TASK_COMPLETED, CLOSED, FORCE_CLOSED and EXCEPTION. There is no "RECEIVED" status on the
// payload. "Received" is therefore measured as the receipt having reached its terminal
// CLOSED state. Today's 28 inbound appointments carry receipts at
// IMPORTED 19 / OPEN 4 / IN_PROGRESS 4 / TASK_COMPLETED 1 / CLOSED 0, i.e. zero are closed,
// so the strict rate is genuinely 0.0% at this hour, not a suppressed figure.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 28 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true;       // 110 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 28;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 110;
export const scheduledOutboundLoaded = 10;
export const pctScheduledInboundReceived = 0.0;
export const pctScheduledOutboundLoaded = 9.1;
// Receipt in IN_PROGRESS counted as reached (kept as a separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 4;
export const pctScheduledInboundReceivedIncludingInProgress = 14.3;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 5;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 14;
export const gurunandaScheduledOutboundLoaded = 0;
export const pctGurunandaScheduledOutboundLoaded = 0.0;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last operating day reference (2026-12-10 PT) - re-read by this pull.
// Kept as its own object so it can never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-10",
  inboundOrders: 32,
  inboundReceived: 0,
  pctInboundReceived: 0.0,
  inboundStatusBreakdown: {"NOT_CONFIRMED": 10, "CHECKED_IN": 19, "NEW": 2, "PENDING_DISPATCH": 1},
  outboundOrders: 126,
  outboundLoaded: 107,
  pctOutboundLoaded: 84.9,
  note: "re-read on 2026-12-11 09:28:48 PT - inbound 0 of 32 = 0.0% strict (12 of 32 = 37.5% including IN_PROGRESS), outbound 107 of 126 = 84.9%",
} as const;
export const lastBookedDayScheduleRederived = true;

// Guard for any consumer of the outbound rate: no longer zero-denominator at this snapshot,
// kept so the component contract does not change.
export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 110 scheduled OUTBOUND appointments give a non-zero denominator and 10 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull. NOT refreshed here.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};


// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 28 inbound appointments' receipts: IMPORTED 19, OPEN 4,
// IN_PROGRESS 4, TASK_COMPLETED 1.
// Load status mix across the 110 outbound appointments' loads: NEW 86, WINDOW_CHECKIN_DONE 7,
// LOADED 8, LOADING 6, SHIPPED 2, CANCELLED 1.
export const facilityWideReceiptsCreated = 28; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts at terminal CLOSED status
export const facilityWideLoadsCreated = 110; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 2; // load objects at status SHIPPED
export const facilityWideContextRederived = true;
export const facilityWideReceiptStatusMix = {
  IMPORTED: 19,
  OPEN: 4,
  IN_PROGRESS: 4,
  TASK_COMPLETED: 1,
  CLOSED: 0,
} as const;
export const facilityWideLoadStatusMix = {
  NEW: 86,
  WINDOW_CHECKIN_DONE: 7,
  LOADED: 8,
  LOADING: 6,
  SHIPPED: 2,
  CANCELLED: 1,
} as const;

// Appointment-level cross-check for the day (facility-wide). This is the source of the two
// appointment denominators above, not a substitute for them.
export const appointmentCrossCheck = {
  window: ["2026-12-11T00:00:00", "2026-12-11T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 138, inbound: 28, outbound: 110, cancelLed: 0 },
  statusBreakdown: {
    inbound: {"NEW": 7, "CHECKED_IN": 7, "NOT_CONFIRMED": 9, "WAITING_FOR_DRIVER": 1, "PENDING_DISPATCH": 2, "PRE_CHECK_IN_COMPLETE": 2},
    outbound: {"NEW": 43, "NOT_CONFIRMED": 55, "CHECKED_IN": 10, "WAITING_FOR_DRIVER": 2},
  },
  gurunanda: { appointments: 19, inbound: 5, outbound: 14 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};


// Door-scoped completion: LOAD tasks that STARTED today at Bay-4 docks.
// startTimeFrom/startTimeTo DO work on this surface; endTimePeriod does not, and pageNum is a
// no-op, so "closed today" is read from the newest reachable window instead of a date filter.
const loadStartedToday = 0;
const loadStartedTodayClosed = 0;
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: false,
  load: {
    startedToday: loadStartedToday,
    closed: loadStartedTodayClosed,
    inProgress: loadStartedToday - loadStartedTodayClosed,
    pctClosed: loadStartedToday ? Math.round((loadStartedTodayClosed / loadStartedToday) * 1000) / 10 : null,
  },
  receive: { published: false, reason: "no receive task started on the snapshot day at these doors yet (pull ran at 2026-12-11 09:28:48, before the day's work began), so no completion rate is published" },
  reason: "small sample: only the load tasks whose recorded start date is the snapshot day at these 23 doors; zero today, so the rate is withheld rather than shown as 0%",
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
  liveOut: 4,
  liveIn: 0,
  liveOutTaskIds: [ "TASK-5445095", "TASK-5444738", "TASK-5444649", "TASK-5443080" ],
  liveInTaskIds: [],
  // Closed today (endTime on the snapshot day, PT)
  closedToday: 0,
  closedTodayOut: 0,
  closedTodayIn: 0,
  closedTodayTaskIds: [],
  transactionsToday: 4,
  // All of Arnulfo's live Bay-4 holdings, including other customers
  arnulfoLiveBay4Tasks: 5,
  arnulfoLiveBay4Gurunanda: 4,
  arnulfoLiveBay4OtherCustomers: 1,
  // Every GURUNANDA live task at Bay 4, any assignee (context for the named filter)
  gurunandaLiveBay4Load: 4,
  gurunandaLiveBay4Receive: 5,
  gurunandaLiveBay4Total: 9,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's other live Bay-4 task (TASK-5438792 DOCK58) belongs to KARAKA, LLC and is therefore outside the GURUNANDA scope of the named filter. No load or receive task assigned to Arnulfo closed on 2026-12-11 PT before this 2026-12-11 09:28:48 PT snapshot (7 receive task(s) closed facility-wide and 2 load task(s) closed facility-wide; 0 of them at a Bay-4 door).",
};


// Door occupancy duration: available for every live-occupied door that carries a checked-in
// entry ticket (10 of 10 at this snapshot, 2026-12-11 09:28:48 PT).
// Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 11 active Bay-4 task records (DOCK50-DOCK72), read 2026-12-11 09:28:48 PT.
// 4 LOAD + 7 RECEIVE (9 GURUNANDA + 2 other customer).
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
    taskId: "TASK-5445095",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5445095 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · LOAD · start no startTime · checked in not checked in at dock · load(s): LOAD-5046661 (WINDOW_CHECKIN_DONE) · customer ORG-655875 · door DOCK51",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK51",
  },
  {
    taskId: "TASK-5444738",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5444738 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-10 16:04:01 · checked in 2026-12-10 16:18:38 · load(s): LOAD-5046751 (LOADED), LOAD-5046575 (LOADED), LOAD-5046574 (LOADED) · customer ORG-655875 · door DOCK52",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK52",
  },
  {
    taskId: "TASK-5444649",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5444649 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-10 15:04:32 · checked in 2026-12-10 15:05:12 · load(s): LOAD-5046545 (LOADED), LOAD-5046641 (LOADED) · customer ORG-655875 · door DOCK53",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5443080",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443080 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 12:22:58 · checked in 2026-12-09 12:26:26 · load(s): LOAD-5046358 (LOADED), LOAD-5046483 (LOADED), LOAD-5046680 (LOADED), LOAD-5046210 (LOADED) · customer ORG-655875 · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5445092",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5445092 · Gonzalo Rangel (assigneeUserId 2000828853478170980) · IN_PROGRESS · RECEIVE · start 2026-12-11 09:26:31 · checked in 2026-12-11 09:26:32 · receipt(s): RN-5012078 (IN_PROGRESS) · customer ORG-655875 · door DOCK55",
    assignee: "Gonzalo Rangel",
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
    taskId: "TASK-5443625",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443625 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-10 21:23:42 · checked in 2026-12-10 21:23:44 · receipt(s): RN-5011851 (IN_PROGRESS) · customer ORG-655875 · door DOCK61",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK61",
  },
  {
    taskId: "TASK-5444326",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5444326 · Fatima ponce (assigneeUserId 2053885581368619009) · IN_PROGRESS · RECEIVE · start 2026-12-10 11:47:38 · checked in 2026-12-10 11:47:41 · receipt(s): RN-5011841 (IN_PROGRESS) · customer ORG-655875 · door DOCK62",
    assignee: "Fatima ponce",
    door: "DOCK62",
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
];
