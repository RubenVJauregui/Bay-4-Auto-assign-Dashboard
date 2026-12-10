/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-10 06:42:42 PT (2026-12-10T14:42:42.255Z).
 *   Live read-only WISE/WMS pull. No WMS or WISE record was created, changed or deleted.
 *   Payloads behind this file: /wms/wms-location/search-by-paging (all 23 Bay-4 DOCK
 *   locations, one `name` query per door), /wms-bam/entry-ticket/search-by-paging (status
 *   "Window Checked In", then filtered by each ticket's own dock reference) plus
 *   /wms-bam/entry-ticket/search-by-paging?entryId= per candidate ticket,
 *   /wms-bam/inbound/receive-task/search-by-paging and
 *   /wms-bam/outbound/load-task/search-by-paging (status NEW / IN_PROGRESS / EXCEPTION
 *   facility-wide, then filtered to the 23 DOCK names, and again by `entryId` per ticket),
 *   /wms-bam/inbound/receipt and load status carried on each appointment action, and
 *   /wms-bam/appointment/search-by-paging (appointment days 2026-12-10 PT, plus
 *   2026-12-09 and 2026-12-08 for context).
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
 *     AT THIS SNAPSHOT: 11 of 23 doors occupied - DOCK50, DOCK52, DOCK54, DOCK56, DOCK57, DOCK58, DOCK59, DOCK61, DOCK62, DOCK65, DOCK69.
 *     The dock-master flag reads OCCUPIED on 21 doors, only
 *     10 of which (DOCK50, DOCK52, DOCK54, DOCK56, DOCK57, DOCK58, DOCK59, DOCK62, DOCK65, DOCK69) carry live activity; a
 *     further 1 live-occupied door(s) (DOCK61 AVAILABLE) are not flagged OCCUPIED at all.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = the live rule above
 *     Reserved  = dockStatus RESERVED and not live-occupied (0 doors at this snapshot: no
 *                 Bay-4 door carries dockStatus RESERVED)
 *     Available = everything else, INCLUDING doors whose dock-master flag still reads
 *                 OCCUPIED while no job is live on them. Those mismatches are flagged with
 *                 anomaly = true rather than being reported as occupied.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *     13 active = 10 RECEIVE + 3 LOAD on 11 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, with the GURUNANDA (ORG-655875) subset also
 *     published. Appointments carry NO dock or bay field, so a Bay-4-scoped appointment
 *     rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the ticket's window check-in time -> snapshot time.
 * ============================== VERIFIED LIVE ================================
 *   - Total doors occupied (live rule): 11 of 23 = 47.8%.
 *   - Total doors occupied (dock-master flag rule): 21 of 23 (0 doors at RESERVED).
 *   - Active Bay-4 tasks: 13 = 10 RECEIVE + 3 LOAD, on 11 doors
 *     (DOCK50, DOCK52, DOCK54, DOCK56, DOCK57, DOCK58, DOCK59, DOCK61, DOCK62, DOCK65, DOCK69).
 *   - Assignments by assignee (all customers): 13 = ARNULFO MUNGUIA 6 · DANIELA GONZALEZ 4 · daira gonzalez 1 · Jorge Antonio Franco 1 · julian rios 1.
 *   - GURUNANDA-only subset (ORG-655875): 9 = DANIELA GONZALEZ 4 · ARNULFO MUNGUIA 3 · daira gonzalez 1 · Jorge Antonio Franco 1.
 *   - Appointments on the 2026-12-10 PT day (facility-wide): 151 rows = 29 INBOUND + 122 OUTBOUND
 *     + 0 CANCEL-led rows (excluded) -> 151 rate-eligible.
 *     GURUNANDA subset: 48 = 5 INBOUND + 43 OUTBOUND.
 *   - % scheduled inbounds received (facility-wide): 0 of 29 = 0.0%
 *     (IN_PROGRESS receipts included: 0 of 29 = 0.0%).
 *   - % scheduled outbounds loaded (facility-wide): 1 of 122 = 0.8%
 *     (appointment counts as loaded when at least one of its loads is SHIPPED or LOADED).
 *   - GURUNANDA: inbounds 0 of 5; outbounds loaded 0 of 43 = 0.0%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried by this pull): 175.
 *   - PULL TIMING, please read before comparing with earlier snapshots: this pull ran at
 *     2026-12-10 06:42:42 PT, i.e. at the start of the operating day. Facility-wide on 2026-12-10 PT only
 *     3 receive task(s) had closed and 0 load task(s) had started (the newest
 *     closed load task in the newest reachable window ended 2026-12-09 18:01:17 PT), and 0 of those closes
 *     were at a Bay-4 door. The two schedule rates above are therefore genuinely near-zero at
 *     this hour rather than suppressed or missing. 2026-12-09 PT - the last operating day - is
 *     published in full below as lastBookedDaySchedule for comparison.
 * ============================ NOT COMPUTABLE HERE ============================
 *   Reported rather than substituted:
 *     - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *     - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt in this pull; the prior
 *       reconciliation-pull figures are carried forward and labelled rederived: false.
 *     - Door-scoped load completion: 0 load tasks started on 2026-12-10 PT at these doors, so the
 *       rate has a zero denominator and is not published as a percentage.
 *     - Entry-ticket pagination is a server-side no-op (pageNum returns page 1 again) and its
 *       date filters are no-ops too, so the Window-Checked-In set reachable in one request is
 *       the newest 500 tickets (back to 2026-12-04 11:57:08 PT). Doors whose live
 *       ticket predates that window are still covered because each door's dock-master
 *       `entryId` ticket and every ticket named by an active task were resolved individually
 *       by `entryId`. The same no-op applies to load-task paging and to its endTimePeriod
 *       filter; that is why closed-today counts for load tasks are taken from the newest
 *       reachable window plus the working startTimeFrom / startTimeTo filter.
 * ============================ RE-CHECKED IN THIS PULL ========================
 *   - The named task "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name
 *     (no WMS field carries YMS task names). It remains resolved as a documented OPERATIONAL
 *     filter - customer = GURUNANDA (ORG-655875), assignee = ARNULFO MUNGUIA (userId 89),
 *     task type = LOAD (live out) / RECEIVE (live in) at DOCK50-DOCK72 - and every count
 *     produced by that filter is listed individually in namedTaskResolution.
 *   - All 23 dock locations were re-read one by one; 0 carry dockStatus RESERVED.
 *   - The dock-master `entryId` link is stale on several doors (it lags the ticket that is
 *     actually on the door, and on a few doors it points at another door's ticket); each door
 *     row records both readings.
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count (12 doors flagged: DOCK51, DOCK53, DOCK60, DOCK61, DOCK63, DOCK64, DOCK66, DOCK67, DOCK68, DOCK70, DOCK71, DOCK72):
 *     - DOCK50 TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 13:21:14 PT and is
 *       STILL IN_PROGRESS though its receipt RN-5002143 already reads CLOSED - over a year
 *       stale, and its entry ET-1027622 is Dock Checked In, not Window Checked In, so the door
 *       is occupied by a different, live job (TASK-5443643) and this task is listed as an
 *       open task with no checked-in ticket.
 *     - DOCK69's live ticket ET-1162686 has been Window Checked In since
 *       2026-09-30 10:46:48 PT (70d 19h 56m) behind TASK-5381972
 *       (RECEIVE NEW, receipt RN-5010583 IMPORTED). The door is counted occupied by the
 *       stated rule; the age of the ticket is a data-hygiene anomaly.
 *     - DOCK65's live work sits behind a ticket checked in 2026-11-24 09:33:58 PT
 *       (15d 21h 9m); the dock-master ticket ET-1190622 on the same door has work that
 *       was FORCE_CLOSED, so it is not counted as occupancy.
 *     - DOCK58 carries two live tickets (ET-1191291 RECEIVE NEW and ET-1188647 RECEIVE
 *       IN_PROGRESS); the published duration uses the older, still-open one.
 *     - DOCK57 carries two checked-in tickets; only ET-1190255 still has open work.
 *     - Live-occupied while the dock-master flag is not OCCUPIED: DOCK61 (AVAILABLE).
 *     - Flag OCCUPIED with no live job on the door (11): DOCK51, DOCK53, DOCK60, DOCK63, DOCK64, DOCK66, DOCK67, DOCK68, DOCK70, DOCK71, DOCK72.
 *     - The dock-master `entryId` on DOCK53, DOCK59, DOCK67 and DOCK71 points at a ticket that
 *       belongs to another door; those four doors were re-read from their own tickets.
 *     - 47 tickets across 10 non-occupied doors are still in status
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
  utc: "2026-12-10T14:42:42.255Z",
  localPT: "2026-12-10 06:42:42 PT",
  dayPT: "2026-12-10",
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
// status PLANNED. Re-queried by this pull: 175 as of 2026-12-10 06:42:42 PT.
export const plannedGurunandaOrderCount = 175;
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
// Occupied 11 · Reserved 0 · Ticket open / work closed 10 · Open task / no ticket 0 · Clear 2
// (re-read live at 2026-12-10 06:42:42 PT)
// Durations come from each occupied door's ticket window check-in time, measured to the
// snapshot above. Doors without live occupancy carry no duration.
// =====================================================================
export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443643"],
    duration:
      "14h 49m occupied (entry ET-1191312 window check-in 2026-12-09 15:53:31 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5443643 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 18:13:11 · checked in 2026-12-09 18:13:34 · load(s): LOAD-5046546 (LOADED), LOAD-5046640 (LOADED) · customer ORG-655875 · 5 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1191170, ET-1190331, ET-1190158, ET-1189837, ET-1189131) · open task with no checked-in ticket on this door: TASK-5090739 (IN_PROGRESS, entry ET-1027622)",
    anomaly: false,
  },
  {
    door: "DOCK51",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1191020 (Window Checked In) · window check-in 2026-12-09 10:13:05 PT · 0 open task(s) · referencing tasks: TASK-5443269=CLOSED (ARNULFO MUNGUIA) · entry ET-1190673 (Window Checked In) · window check-in 2026-12-08 18:01:18 PT · 0 open task(s) · referencing tasks: TASK-5442695=CLOSED (ARNULFO MUNGUIA) · 1 further ticket(s) on this door: ET-1190504=Window Checked In · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK52",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443632"],
    duration:
      "14h 54m occupied (entry ET-1191308 window check-in 2026-12-09 15:48:23 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5443632 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 17:27:19 · checked in 2026-12-09 17:27:41 · load(s): LOAD-5046554 (LOADED), LOAD-5046553 (LOADED), LOAD-5046552 (LOADED), LOAD-5046551 (LOADED), LOAD-5046549 (LOADED), LOAD-5046548 (LOADED), LOAD-5046374 (LOADING) · customer ORG-655875 · 2 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190675, ET-1189927)",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1189924 (Window Checked In) · window check-in 2026-12-07 23:10:17 PT · 0 open task(s) · referencing tasks: TASK-5441675=CLOSED (ARNULFO MUNGUIA) · entry ET-1189034 (Window Checked In) · window check-in 2026-12-04 17:16:27 PT · 0 open task(s) · referencing tasks: TASK-5439653=CLOSED (ARNULFO MUNGUIA) · the dock-master `entryId` link points at ET-1190449, a ticket that is not registered to this door · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443080"],
    duration:
      "21h 54m occupied (entry ET-1190932 window check-in 2026-12-09 08:48:56 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5443080 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 12:22:58 · checked in 2026-12-09 12:26:26 · load(s): LOAD-5046358 (LOADED), LOAD-5046483 (LOADED), LOAD-5046210 (LOADED) · customer ORG-655875 · 2 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189928, ET-1189558)",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1191245 (Window Checked In) · window check-in 2026-12-09 14:33:47 PT · 0 open task(s) · referencing tasks: TASK-5443571=CLOSED (DANIEL BELTRAN) · entry ET-1190277 (Window Checked In) · window check-in 2026-12-08 10:44:36 PT · 0 open task(s) · referencing tasks: TASK-5442218=CLOSED (DANIEL BELTRAN) · 2 further ticket(s) on this door: ET-1189132=Window Checked In, ET-1188983=Window Checked In",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5443120"],
    duration:
      "21h 40m occupied (entry ET-1190944 window check-in 2026-12-09 09:03:10 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5443120 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-09 09:58:17 · checked in 2026-12-09 09:58:19 · receipt(s): RN-196805 (IN_PROGRESS) · customer ORG-585450 · 5 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1191353, ET-1191274, ET-1190449, ET-1189347, ET-1189133) · the dock-master `entryId` link points at ET-1191353 (Window Checked In); the ticket behind this occupancy is ET-1190944",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5442189"],
    duration:
      "1d 20h 28m occupied (entry ET-1190255 window check-in 2026-12-08 10:14:50 PT) · dock OCCUPIED, space OCCUPIED · 1 open task(s) · TASK-5442189 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-09 16:02:37 · checked in 2026-12-09 16:02:39 · receipt(s): RN-195124 (IN_PROGRESS), RN-195123 (IN_PROGRESS) · customer ORG-585450 · 5 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190954, ET-1190665, ET-1190305, ET-1188944, ET-1188823) · the dock-master `entryId` link points at ET-1190305 (Window Checked In); the ticket behind this occupancy is ET-1190255",
    anomaly: false,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE NEW) + ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875, ORG-585450",
    taskIds: ["TASK-5443624", "TASK-5438792"],
    duration:
      "5d 21h 58m occupied (entry ET-1188647 window check-in 2026-12-04 08:44:21 PT) · dock OCCUPIED, space OCCUPIED · 2 open task(s) · TASK-5443624 · DANIELA GONZALEZ (assigneeUserId 11769) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5011846 (IMPORTED) · customer ORG-655875 · TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 (IN_PROGRESS) · customer ORG-585450 · a second checked-in ticket (ET-1191291, window check-in 2026-12-09 15:28:08 PT) is also registered to this door and still carries open work · 2 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189759, ET-1189055) · the dock-master `entryId` link points at ET-1190268 (Gate Checked Out); the ticket behind this occupancy is ET-1188647",
    anomaly: false,
  },
  {
    door: "DOCK59",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443618"],
    duration:
      "15h 17m occupied (entry ET-1191285 window check-in 2026-12-09 15:26:07 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5443618 · DANIELA GONZALEZ (assigneeUserId 11769) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5011832 (IMPORTED) · customer ORG-655875 · the dock-master `entryId` link points at ET-1188742; the ticket behind this occupancy is ET-1191285",
    anomaly: false,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189789 (Window Checked In) · window check-in 2026-12-07 16:07:46 PT · 0 open task(s) · referencing tasks: TASK-5441462=CLOSED (DANIELA GONZALEZ) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK61",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443625"],
    duration:
      "15h 14m occupied (entry ET-1191293 window check-in 2026-12-09 15:28:56 PT) · dock AVAILABLE, space EMPTY · 1 open task(s) · TASK-5443625 · DANIELA GONZALEZ (assigneeUserId 11769) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5011851 (IMPORTED) · customer ORG-655875 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190642) · the dock-master `entryId` link points at ET-1190642 (Window Checked In); the ticket behind this occupancy is ET-1191293 · ANOMALY: live occupancy while dock-master dockStatus reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK62",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443620"],
    duration:
      "15h 15m occupied (entry ET-1191287 window check-in 2026-12-09 15:27:15 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5443620 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-09 15:32:24 · checked in 2026-12-09 15:32:25 · receipt(s): RN-5011838 (IN_PROGRESS) · customer ORG-655875 · 2 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189056, ET-1188986)",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1188984 (Window Checked In) · window check-in 2026-12-04 15:21:50 PT · 0 open task(s) · referencing tasks: TASK-5439519=CLOSED (CANDY MENDEZ) · entry ET-1182729 (Window Checked In) · window check-in 2026-11-16 15:50:56 PT · 0 open task(s) · referencing tasks: TASK-5422515=FORCE_CLOSED (CANDY MENDEZ) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK64",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189863 (Window Checked In) · window check-in 2026-12-07 19:04:34 PT · 0 open task(s) · referencing tasks: TASK-5441578=CLOSED (DANIELA GONZALEZ) · entry ET-1189778 (Window Checked In) · window check-in 2026-12-07 15:36:37 PT · 0 open task(s) · referencing tasks: TASK-5441368=CLOSED (DANIELA GONZALEZ) · 2 further ticket(s) on this door: ET-1188982=Window Checked In, ET-1188754=Window Checked In · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK65",
    status: "Occupied",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5429183"],
    duration:
      "15d 21h 9m occupied (entry ET-1185386 window check-in 2026-11-24 09:33:58 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876 (IN_PROGRESS), RN-195671 (IN_PROGRESS) · customer ORG-585450 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190622) · the dock-master `entryId` link points at ET-1190622 (Window Checked In); the ticket behind this occupancy is ET-1185386",
    anomaly: false,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189838 (Window Checked In) · window check-in 2026-12-07 18:02:38 PT · 0 open task(s) · referencing tasks: TASK-5441571=CLOSED (Fatima ponce) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK67",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (no ticket registered to this door) · dock OCCUPIED, space EMPTY · the dock-master `entryId` link points at ET-1188754, a ticket that is not registered to this door · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1191365 (Window Checked In) · window check-in 2026-12-09 18:52:33 PT · 0 open task(s) · referencing tasks: TASK-5443700=CLOSED (DANIELA GONZALEZ) · entry ET-1191296 (Window Checked In) · window check-in 2026-12-09 15:29:42 PT · 0 open task(s) · referencing tasks: TASK-5443626=CLOSED (JESUS ESPINOZA) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK69",
    status: "Occupied",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5381972"],
    duration:
      "70d 19h 56m occupied (entry ET-1162686 window check-in 2026-09-30 10:46:48 PT) · dock OCCUPIED, space EMPTY · 1 open task(s) · TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 (IMPORTED) · customer ORG-655875 · 1 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190729) · the dock-master `entryId` link points at ET-1190729 (Window Checked In); the ticket behind this occupancy is ET-1162686",
    anomaly: false,
  },
  {
    door: "DOCK70",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189891 (Window Checked In) · window check-in 2026-12-07 20:43:29 PT · 0 open task(s) · referencing tasks: TASK-5441640=CLOSED (CANDY MENDEZ) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK71",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (no ticket registered to this door) · dock OCCUPIED, space OCCUPIED · the dock-master `entryId` link points at ET-1182729, a ticket that is not registered to this door · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1185321 (Window Checked In) · window check-in 2026-11-24 08:30:16 PT · 0 open task(s) · referencing tasks: TASK-5429045=CLOSED (CANDY MENDEZ) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
];
const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = entry ticket Window Checked In + that ticket's work still open, snapshot 2026-12-10 06:42:42 PT.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: `${occupied}/23`,
    numerator: occupied,
    denominator: 23,
    percentage: 47.8,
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
    percentage: 52.2,
  },
];

// 0 door(s) are published with status Reserved. No Bay-4 door carries dockStatus
// RESERVED at this snapshot, so the live-occupied and the reserved readings do not overlap.
export const reservedDoorCount = reserved;

// Cross-check figures for the headline occupancy number - published so the flag-vs-live
// disagreement can be audited rather than taken on trust.
export const dockFlagOccupiedCount = 21; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 0; // `dockStatus` = RESERVED, flag only
export const dockFlagMatchingLive = 10; // of the OCCUPIED-flagged doors, live-occupied (DOCK50, DOCK52, DOCK54, DOCK56, DOCK57, DOCK58, DOCK59, DOCK62, DOCK65, DOCK69)
export const doorsOccupiedLive = 11;
export const doorsTicketOpenWorkClosed = 10;
export const doorsOpenTaskNoTicket = 0;
export const doorsGateCheckedOut = 0;
export const doorsClear = 2;


// BAY 4 ACTIVE TASKS: 13 total = 10 RECEIVE + 3 LOAD on 11 doors
// (DOCK50, DOCK52, DOCK54, DOCK56, DOCK57, DOCK58, DOCK59, DOCK61, DOCK62, DOCK65, DOCK69).
// GURUNANDA (ORG-655875) scope: 9 tasks; ORG-585450 (KARAKA, LLC): 4.
export const bay4AllCustomerActiveTaskCount = 13;
export const bay4AllCustomerActiveReceiveCount = 10;
export const bay4AllCustomerActiveLoadCount = 3;


// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-10 06:42:42 PT live open tasks (9 GURUNANDA tasks):
//       DANIELA GONZALEZ (4)
//       ARNULFO MUNGUIA (3)
//       daira gonzalez (1)
//       Jorge Antonio Franco (1)
// = 9 GURUNANDA tasks. Names are reproduced exactly as WISE returns
// them in assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "DANIELA GONZALEZ", taskCount: 4 },
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 13 tasks (2026-12-10 06:42:42 PT).
//       ARNULFO MUNGUIA (6)
//       DANIELA GONZALEZ (4)
//       daira gonzalez (1)
//       Jorge Antonio Franco (1)
//       julian rios (1)
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 6 },
  { name: "DANIELA GONZALEZ", taskCount: 4 },
  { name: "daira gonzalez", taskCount: 1 },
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


// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-10 PT:
// 29 inbound : 122 outbound of 151 appointments that are not CANCEL
// (0 CANCEL-led rows excluded, of 151 rows pulled).
// This is appointment-level and facility-wide by necessity: appointments carry no dock or
// bay field, so no Bay-4-scoped version of this mix exists. Labels stay exactly
// "Outbound"/"Inbound" because OperationalMetrics.tsx keys its colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 122, total: 151 },
  { label: "Inbound", count: 29, total: 151 },
];
export const appointmentMixAvailable = true;

// The same mix for the GURUNANDA (ORG-655875) subset of the day's appointments.
export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 43, total: 48 },
  { label: "Inbound", count: 5, total: 48 },
];

// Surrounding days, re-read by this pull (CANCEL-led rows excluded in both).
export const appointmentDayContext = {
  dayPT: "2026-12-10",
  day: { inbound: 29, outbound: 122, total: 151 },
  carriedForward: {
    "2026-12-09": { inbound: 43, outbound: 126, total: 169 },
    "2026-12-08": { inbound: 33, outbound: 121, total: 154 },
  },
  note: "2026-12-09 (169 of 171 rows, 2 CANCEL excluded) and 2026-12-08 (154 of 159 rows, 5 CANCEL excluded) were re-read by this pull, not carried forward.",
} as const;

// Mix of the 13 ACTIVE Bay-4 tasks (door-scoped, physical):
// 3 LOAD (outbound) + 10 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 3, total: 13 },
  { label: "Inbound", count: 10, total: 13 },
];


// --- Schedule Data (facility-wide, 2026-12-10 PT) ---
// Denominators are the day's appointment counts (CANCEL-led appointments excluded), because
// the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 29 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true;       // 122 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 29;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 122;
export const scheduledOutboundLoaded = 1;
export const pctScheduledInboundReceived = 0.0;
export const pctScheduledOutboundLoaded = 0.8;
// Receipt in IN_PROGRESS counted as reached (kept as a separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 0;
export const pctScheduledInboundReceivedIncludingInProgress = 0.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 5;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 43;
export const gurunandaScheduledOutboundLoaded = 0;
export const pctGurunandaScheduledOutboundLoaded = 0.0;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last operating day reference (2026-12-09 PT) - re-read by this pull.
// Kept as its own object so it can never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-09",
  inboundOrders: 43,
  inboundReceived: 0,
  pctInboundReceived: 0.0,
  inboundStatusBreakdown: {"NEW": 4, "CHECKED_IN": 26, "NOT_CONFIRMED": 12, "PRE_CHECK_IN_COMPLETE": 1},
  outboundOrders: 126,
  outboundLoaded: 108,
  pctOutboundLoaded: 85.7,
  note: "re-read on 2026-12-10 06:42:42 PT - inbound 0 of 43 = 0.0% strict (24 of 43 = 55.8% including IN_PROGRESS), outbound 108 of 126 = 85.7%",
} as const;
export const lastBookedDayScheduleRederived = true;

// Guard for any consumer of the outbound rate: no longer zero-denominator at this snapshot,
// kept so the component contract does not change.
export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 122 scheduled OUTBOUND appointments give a non-zero denominator and 1 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull. NOT refreshed here.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};


// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 29 inbound appointments' receipts: OPEN 13, IMPORTED 16.
// Load status mix across the 122 outbound appointments' loads: NEW 120, LOADED 1, LOADING 1.
export const facilityWideReceiptsCreated = 29; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts at status RECEIVED
export const facilityWideLoadsCreated = 122; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 0; // load objects at status SHIPPED
export const facilityWideContextRederived = true;

// Appointment-level cross-check for the day (facility-wide). This is the source of the two
// appointment denominators above, not a substitute for them.
export const appointmentCrossCheck = {
  window: ["2026-12-10T00:00:00", "2026-12-10T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 151, inbound: 29, outbound: 122, cancelLed: 0 },
  statusBreakdown: {
    inbound: {"NOT_CONFIRMED": 20, "NEW": 4, "WAITING_FOR_DRIVER": 1, "PRE_CHECK_IN_COMPLETE": 1, "PENDING_DISPATCH": 3},
    outbound: {"NEW": 31, "NOT_CONFIRMED": 89, "PENDING_DISPATCH": 1, "CHECKED_IN": 1},
  },
  gurunanda: { appointments: 48, inbound: 5, outbound: 43 },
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
  receive: { published: false, reason: "no receive task started on the snapshot day at these doors yet (pull ran at 2026-12-10 06:42:42, before the day's work began), so no completion rate is published" },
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
  liveOut: 3,
  liveIn: 0,
  liveOutTaskIds: [ "TASK-5443643", "TASK-5443632", "TASK-5443080" ],
  liveInTaskIds: [],
  // Closed today (endTime on the snapshot day, PT)
  closedToday: 0,
  closedTodayOut: 0,
  closedTodayIn: 0,
  closedTodayTaskIds: [],
  transactionsToday: 3,
  // All of Arnulfo's live Bay-4 holdings, including other customers
  arnulfoLiveBay4Tasks: 6,
  arnulfoLiveBay4Gurunanda: 3,
  arnulfoLiveBay4OtherCustomers: 3,
  // Every GURUNANDA live task at Bay 4, any assignee (context for the named filter)
  gurunandaLiveBay4Load: 3,
  gurunandaLiveBay4Receive: 6,
  gurunandaLiveBay4Total: 9,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's other live Bay-4 tasks (TASK-5443120 DOCK56, TASK-5442189 DOCK57, TASK-5438792 DOCK58) belong to KARAKA, LLC and are therefore outside the GURUNANDA scope of the named filter. No load or receive task assigned to Arnulfo closed on 2026-12-10 PT before this 2026-12-10 06:42:42 PT snapshot (3 receive task(s) closed facility-wide and 0 of them at a Bay-4 door; the newest closed load task in the newest reachable window ended 2026-12-09 18:01:17 PT).",
};


// Door occupancy duration: available for every live-occupied door that carries a checked-in
// entry ticket (11 of 11 at this snapshot, 2026-12-10 06:42:42 PT).
// Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 13 active Bay-4 task records (DOCK50-DOCK72), read 2026-12-10 06:42:42 PT.
// 3 LOAD + 10 RECEIVE (9 GURUNANDA + 4 other customer).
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
    taskId: "TASK-5443643",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443643 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 18:13:11 · checked in 2026-12-09 18:13:34 · load(s): LOAD-5046546 (LOADED), LOAD-5046640 (LOADED) · customer ORG-655875 · door DOCK50",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5443632",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443632 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 17:27:19 · checked in 2026-12-09 17:27:41 · load(s): LOAD-5046554 (LOADED), LOAD-5046553 (LOADED), LOAD-5046552 (LOADED), LOAD-5046551 (LOADED), LOAD-5046549 (LOADED), LOAD-5046548 (LOADED), LOAD-5046374 (LOADING) · customer ORG-655875 · door DOCK52",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK52",
  },
  {
    taskId: "TASK-5443080",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443080 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-09 12:22:58 · checked in 2026-12-09 12:26:26 · load(s): LOAD-5046358 (LOADED), LOAD-5046483 (LOADED), LOAD-5046210 (LOADED) · customer ORG-655875 · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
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
    taskId: "TASK-5442189",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5442189 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-09 16:02:37 · checked in 2026-12-09 16:02:39 · receipt(s): RN-195124 (IN_PROGRESS), RN-195123 (IN_PROGRESS) · customer ORG-585450 · door DOCK57",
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
    taskId: "TASK-5443624",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443624 · DANIELA GONZALEZ (assigneeUserId 11769) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5011846 (IMPORTED) · customer ORG-655875 · door DOCK58",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK58",
  },
  {
    taskId: "TASK-5443618",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443618 · DANIELA GONZALEZ (assigneeUserId 11769) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5011832 (IMPORTED) · customer ORG-655875 · door DOCK59",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK59",
  },
  {
    taskId: "TASK-5443625",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443625 · DANIELA GONZALEZ (assigneeUserId 11769) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5011851 (IMPORTED) · customer ORG-655875 · door DOCK61",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK61",
  },
  {
    taskId: "TASK-5443620",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5443620 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-09 15:32:24 · checked in 2026-12-09 15:32:25 · receipt(s): RN-5011838 (IN_PROGRESS) · customer ORG-655875 · door DOCK62",
    assignee: "DANIELA GONZALEZ",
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
