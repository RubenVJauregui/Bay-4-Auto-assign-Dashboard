/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-11 13:23:15 PT (2026-12-11T21:23:15.000Z).
 *   Live read-only WISE/WMS pull. No WMS or WISE record was created, changed or deleted.
 *   Payloads behind this file: /wms/wms-location/search-by-paging (all 23 Bay-4 DOCK
 *   locations, one `name` query per door), /wms-bam/entry-ticket/search-by-paging
 *   (status "Window Checked In", paged to exhaustion - 46,597 tickets facility-wide,
 *   3,020 registered to a Bay-4 door), /wms-bam/inbound/receive-task/search-by-paging
 *   and /wms-bam/outbound/load-task/search-by-paging (status NEW / IN_PROGRESS /
 *   EXCEPTION facility-wide, then filtered to the 23 DOCK names, then resolved per
 *   ticket by `entryIds` / `receiptIds` / `loadIds`), and
 *   /wms-bam/appointment/search-by-paging for appointment days 2026-12-11 PT, plus
 *   2026-12-10 and 2026-12-09 for context.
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
 *     referencing task is closed, or whose open task has since been docked at a different
 *     door, is reported as "ticket open / work closed" or "work relocated", NOT as
 *     occupancy. The dock-master `dockStatus` flag is NOT used for the KPI because it is
 *     stale; flag-vs-live disagreements are flagged as anomalies and the flag count is
 *     published separately as dockFlagOccupiedCount. Both readings are published below and
 *     neither is silently substituted for the other.
 *     AT THIS SNAPSHOT: 7 of 23 doors occupied - DOCK51, DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK69.
 *     The dock-master flag reads OCCUPIED on 17 doors, only
 *     6 of which (DOCK51, DOCK54, DOCK55, DOCK61, DOCK65, DOCK69) carry live activity; a
 *     further 1 live-occupied door(s) (DOCK58 AVAILABLE) are not flagged OCCUPIED at all.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = the live rule above
 *     Reserved  = dockStatus RESERVED and not live-occupied (1 door(s) at this
 *                 snapshot: DOCK53)
 *     Available = everything else, INCLUDING doors whose dock-master flag still reads
 *                 OCCUPIED while no job is live on them. Those mismatches are flagged with
 *                 anomaly = true rather than being reported as occupied.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *     10 active = 7 RECEIVE + 3 LOAD on 8 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, with the GURUNANDA (ORG-655875) subset also
 *     published. Appointments carry NO dock or bay field, so a Bay-4-scoped appointment
 *     rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the ticket's window check-in time -> snapshot time.
 * ============================== VERIFIED LIVE ================================
 *   - Total doors occupied (live rule): 7 of 23 = 30.4%.
 *   - Total doors occupied (dock-master flag rule): 17 of 23 (1 door(s) at RESERVED).
 *   - Active Bay-4 tasks: 10 = 7 RECEIVE + 3 LOAD, on 8 doors
 *     (DOCK50, DOCK51, DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK69).
 *   - Assignments by assignee (all customers): 10 = ARNULFO MUNGUIA 4 · DANIEL BELTRAN 1 · DANIELA GONZALEZ 1 · Fatima ponce 1 · Jorge Antonio Franco 1 · daira gonzalez 1 · julian rios 1.
 *   - GURUNANDA-only subset (ORG-655875): 7 = ARNULFO MUNGUIA 2 · DANIEL BELTRAN 1 · DANIELA GONZALEZ 1 · Fatima ponce 1 · Jorge Antonio Franco 1 · daira gonzalez 1.
 *   - Appointments on the 2026-12-11 PT day (facility-wide): 142 rows = 30 INBOUND + 112 OUTBOUND
 *     + 0 CANCEL-led rows (excluded) -> 142 rate-eligible.
 *     GURUNANDA subset: 21 = 7 INBOUND + 14 OUTBOUND.
 *   - % scheduled inbounds received (facility-wide): 0 of 30 = 0.0%
 *     (IN_PROGRESS receipts included: 6 of 30 = 20.0%).
 *   - % scheduled outbounds loaded (facility-wide): 52 of 112 = 46.4%
 *     (appointment counts as loaded when at least one of its loads is SHIPPED or LOADED).
 *   - GURUNANDA: inbounds 0 of 7; outbounds loaded 6 of 14 = 42.9%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried by this pull): 151.
 *   - PULL TIMING, please read before comparing with earlier snapshots: this pull ran at
 *     2026-12-11 13:23:15 PT. Facility-wide on 2026-12-11 PT 34 load task(s) had closed and
 *     26 receive task(s) had closed. 2026-12-10 PT - the last completed operating day - is
 *     published in full below as lastBookedDaySchedule for comparison.
 * ============================ NOT COMPUTABLE HERE ============================
 *   Reported rather than substituted:
 *     - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *     - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt in this pull; the prior
 *       reconciliation-pull figures are carried forward and labelled rederived: false.
 *     - Door-scoped load completion: reads only the load tasks whose recorded start date is
 *       the snapshot day at these 23 doors.
 *     - `startTimeFrom` / `startTimeTo` are a server-side no-op on the receive-task surface
 *       and `endTimePeriod` is a no-op on the load-task surface; each surface is therefore
 *       read with the filter that actually works and the other is not used.
 * ============================ RE-CHECKED IN THIS PULL ========================
 *   - The named task "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name
 *     (no WMS field carries YMS task names). It remains resolved as a documented OPERATIONAL
 *     filter - customer = GURUNANDA (ORG-655875), assignee = ARNULFO MUNGUIA (userId 89),
 *     task type = LOAD (live out) / RECEIVE (live in) at DOCK50-DOCK72 - and every count
 *     produced by that filter is listed individually in namedTaskResolution.
 *   - All 23 dock locations were re-read one by one; 1 carries dockStatus RESERVED.
 *   - The dock-master `entryId` link is stale on several doors (it lags the ticket that is
 *     actually on the door, and on a few doors it points at another door's ticket); each door
 *     row records both readings.
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count (16 doors flagged: DOCK50, DOCK53, DOCK57, DOCK58, DOCK59, DOCK60, DOCK63, DOCK64, DOCK65, DOCK66, DOCK67, DOCK68, DOCK69, DOCK70, DOCK71, DOCK72):
 *     - DOCK50 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK50 open task with no checked-in ticket: TASK-5090739 (IN_PROGRESS, daira gonzalez).
 *     - DOCK53 dock-master dockStatus RESERVED with no live job.
 *     - DOCK57 ticket ET-1130427 is Window Checked In and its own task TASK-5330408 is NEW but docked at DOCK40 - not counted as DOCK57 occupancy.
 *     - DOCK58 live occupancy while dock-master dockStatus reads AVAILABLE.
 *     - DOCK58 the dock-master `entryId` link points at ET-1192442; the ticket behind this occupancy is ET-1188647.
 *     - DOCK59 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK60 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK63 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK64 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK65 the dock-master `entryId` link points at ET-1190622; the ticket behind this occupancy is ET-1185386.
 *     - DOCK66 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK67 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK68 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK69 the dock-master `entryId` link points at ET-1190729; the ticket behind this occupancy is ET-1162686.
 *     - DOCK70 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK71 dockStatus flag reads OCCUPIED with no live job.
 *     - DOCK72 dockStatus flag reads OCCUPIED with no live job.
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
  utc: "2026-12-11T21:23:15.000Z",
  localPT: "2026-12-11 13:23:15 PT",
  dayPT: "2026-12-11",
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
// status PLANNED. Re-queried by this pull: 151 as of 2026-12-11 13:23:15 PT.
export const plannedGurunandaOrderCount = 151;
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
// Occupied 7 · Reserved 1 · Available 15
// (re-read live at 2026-12-11 13:23:15 PT)
// Durations come from each occupied door's ticket window check-in time, measured to the
// snapshot above. Doors without live occupancy carry no duration.
// =====================================================================
export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: ["TASK-5090739"],
    duration:
      "No live occupancy duration (open task, no checked-in ticket) · dock OCCUPIED, space OCCUPIED · entry ET-1191312 (Window Checked In) · window check-in 2026-12-09 16:07:32 · 0 open task(s) at this door · referencing tasks: TASK-5443643=CLOSED (ARNULFO MUNGUIA) · entry ET-1191170 (Window Checked In) · window check-in 2026-12-09 13:07:06 · 0 open task(s) at this door · referencing tasks: TASK-5443454=FORCE_CLOSED (Fatima ponce) · 172 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190331, ET-1190158, ET-1189837, …) · open task with no checked-in ticket on this door: TASK-5090739 (IN_PROGRESS, daira gonzalez) · ANOMALY: dockStatus flag reads OCCUPIED with no live job; open task with no checked-in ticket: TASK-5090739 (IN_PROGRESS, daira gonzalez)",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5445095"],
    duration:
      "4h 10m occupied (entry ET-1192251 window check-in 2026-12-11 09:12:39) · dock OCCUPIED, space EMPTY · entry ET-1192251 (Window Checked In) · window check-in 2026-12-11 09:12:39 · 1 open task(s) · TASK-5445095 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · LOAD · start no startTime · checked in not checked in at dock · load(s): LOAD-5046661 (WINDOW_CHECKIN_DONE) · customer ORG-655875 · door DOCK51 · entry ET-1191799 (Window Checked In) · window check-in 2026-12-10 12:36:23 · 0 open task(s) at this door · referencing tasks: TASK-5444448=CLOSED (ARNULFO MUNGUIA) · entry ET-1191020 (Window Checked In) · window check-in 2026-12-09 10:14:25 · 0 open task(s) at this door · referencing tasks: TASK-5443269=CLOSED (ARNULFO MUNGUIA) · 168 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190673, ET-1190504, ET-1188147, …)",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1191965 (Window Checked In) · window check-in 2026-12-10 16:00:47 · 0 open task(s) at this door · referencing tasks: TASK-5444738=CLOSED (ARNULFO MUNGUIA) · entry ET-1191308 (Window Checked In) · window check-in 2026-12-09 15:51:39 · 0 open task(s) at this door · referencing tasks: TASK-5443632=CLOSED (ARNULFO MUNGUIA) · 213 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190675, ET-1189927, ET-1187810, …)",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Reserved",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock RESERVED, space OCCUPIED · entry ET-1191891 (Window Checked In) · window check-in 2026-12-10 14:58:46 · 0 open task(s) at this door · referencing tasks: TASK-5444649=CLOSED (ARNULFO MUNGUIA) · entry ET-1189924 (Window Checked In) · window check-in 2026-12-07 23:11:55 · 0 open task(s) at this door · referencing tasks: TASK-5441675=CLOSED (ARNULFO MUNGUIA) · 208 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189034, ET-1188781, ET-1188253, …) · ANOMALY: dock-master dockStatus RESERVED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5445265"],
    duration:
      "2h 28m occupied (entry ET-1192349 window check-in 2026-12-11 10:55:04) · dock OCCUPIED, space OCCUPIED · entry ET-1192349 (Window Checked In) · window check-in 2026-12-11 10:55:04 · 1 open task(s) · TASK-5445265 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · LOAD · start no startTime · checked in not checked in at dock · load(s): LOAD-5046758 (WINDOW_CHECKIN_DONE), LOAD-5046757 (WINDOW_CHECKIN_DONE), LOAD-5046756 (WINDOW_CHECKIN_DONE), LOAD-5046755 (WINDOW_CHECKIN_DONE), LOAD-5046666 (WINDOW_CHECKIN_DONE), LOAD-5046663 (WINDOW_CHECKIN_DONE) · customer ORG-655875 · door DOCK54 · entry ET-1190932 (Window Checked In) · window check-in 2026-12-09 08:50:23 · 0 open task(s) at this door · referencing tasks: TASK-5443080=CLOSED (ARNULFO MUNGUIA) · entry ET-1189928 (Window Checked In) · window check-in 2026-12-07 23:14:54 · 0 open task(s) at this door · referencing tasks: TASK-5441678=CLOSED (ARNULFO MUNGUIA) · 235 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189558, ET-1187910, ET-1187425, …)",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: "DANIEL BELTRAN (LOAD IN_PROGRESS) + ARNULFO MUNGUIA (RECEIVE IN_PROGRESS) + Fatima ponce (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875, ORG-585450",
    taskIds: ["TASK-5445092", "TASK-5445114", "TASK-5445423"],
    duration:
      "4h 15m occupied (entry ET-1192246 window check-in 2026-12-11 09:08:04) · dock OCCUPIED, space EMPTY · entry ET-1192448 (Window Checked In) · window check-in 2026-12-11 12:39:00 · 1 open task(s) · TASK-5445423 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · LOAD · start 2026-12-11 13:14:12 · checked in 2026-12-11 13:14:17 · load(s): LOAD-5046628 (LOADED), LOAD-5046629 (LOADED) · customer ORG-655875 · door DOCK55 · entry ET-1192267 (Window Checked In) · window check-in 2026-12-11 09:24:47 · 1 open task(s) · TASK-5445114 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-11 09:36:19 · checked in 2026-12-11 09:36:29 · receipt(s): RN-196806 (IN_PROGRESS) · customer ORG-585450 · door DOCK55 · entry ET-1192246 (Window Checked In) · window check-in 2026-12-11 09:08:04 · 1 open task(s) · TASK-5445092 · Fatima ponce (assigneeUserId 2053885581368619009) · IN_PROGRESS · RECEIVE · start 2026-12-11 09:26:31 · checked in 2026-12-11 09:26:32 · receipt(s): RN-5012078 (IN_PROGRESS) · customer ORG-655875 · door DOCK55 · entry ET-1192386 (Window Checked In) · window check-in 2026-12-11 11:40:56 · 0 open task(s) at this door · referencing tasks: TASK-5445341=CLOSED (ENRIQUE HIGAREDA) · entry ET-1191577 (Window Checked In) · window check-in 2026-12-10 08:43:46 · 0 open task(s) at this door · referencing tasks: TASK-5444058=CLOSED (ARNULFO MUNGUIA) · 235 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1191245, ET-1190277, ET-1189132, …)",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1191837 (Window Checked In) · window check-in 2026-12-10 13:23:34 · 0 open task(s) at this door · referencing tasks: TASK-5444517=CLOSED (DANIEL BELTRAN) · entry ET-1191353 (Window Checked In) · window check-in 2026-12-09 18:07:55 · 0 open task(s) at this door · referencing tasks: TASK-5443693=CLOSED (JESUS ESPINOZA) · 216 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1191274, ET-1190944, ET-1190449, …)",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1190954 (Window Checked In) · window check-in 2026-12-09 09:15:25 · 0 open task(s) at this door · referencing tasks: TASK-5443138=CLOSED (DANIEL BELTRAN) · entry ET-1190665 (Window Checked In) · window check-in 2026-12-08 17:21:00 · 0 open task(s) at this door · referencing tasks: TASK-5442693=FORCE_CLOSED (DANIELA GONZALEZ) · 184 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1190305, ET-1190255, ET-1188944, …) · ANOMALY: ticket ET-1130427 is Window Checked In and its own task TASK-5330408 is NEW but docked at DOCK40 - not counted as DOCK57 occupancy",
    anomaly: true,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5438792"],
    duration:
      "7d 4h 38m occupied (entry ET-1188647 window check-in 2026-12-04 08:45:06) · dock AVAILABLE, space OCCUPIED · entry ET-1188647 (Window Checked In) · window check-in 2026-12-04 08:45:06 · 1 open task(s) · TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 (IN_PROGRESS) · customer ORG-585450 · door DOCK58 · entry ET-1191291 (Window Checked In) · window check-in 2026-12-09 15:28:32 · 0 open task(s) at this door · referencing tasks: TASK-5443624=CLOSED (DANIELA GONZALEZ) · entry ET-1189759 (Window Checked In) · window check-in 2026-12-07 15:13:40 · 0 open task(s) at this door · referencing tasks: TASK-5441354=CLOSED (DANIEL BELTRAN) · 139 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189055, ET-1188377, ET-1185395, …) · the dock-master `entryId` link points at ET-1192442; the ticket behind this occupancy is ET-1188647 · ANOMALY: live occupancy while dock-master dockStatus reads AVAILABLE; the dock-master `entryId` link points at ET-1192442; the ticket behind this occupancy is ET-1188647",
    anomaly: true,
  },
  {
    door: "DOCK59",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1191285 (Window Checked In) · window check-in 2026-12-09 15:26:34 · 0 open task(s) at this door · referencing tasks: TASK-5443618=CLOSED (DANIELA GONZALEZ) · entry ET-1183752 (Window Checked In) · window check-in 2026-11-18 16:58:23 · 0 open task(s) at this door · referencing tasks: TASK-5424859=CLOSED (Fatima ponce) · 96 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1181760, ET-1181362, ET-1181229, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189789 (Window Checked In) · window check-in 2026-12-07 16:08:10 · 0 open task(s) at this door · referencing tasks: TASK-5441462=CLOSED (DANIELA GONZALEZ) · entry ET-1188409 (Window Checked In) · window check-in 2026-12-03 18:22:56 · 0 open task(s) at this door · referencing tasks: TASK-5438459=CLOSED (DANIELA GONZALEZ) · 121 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1187678, ET-1187671, ET-1187030, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK61",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5443625"],
    duration:
      "1d 21h 53m occupied (entry ET-1191293 window check-in 2026-12-09 15:29:19) · dock OCCUPIED, space EMPTY · entry ET-1191293 (Window Checked In) · window check-in 2026-12-09 15:29:19 · 1 open task(s) · TASK-5443625 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-10 21:23:42 · checked in 2026-12-10 21:23:44 · receipt(s): RN-5011851 (IN_PROGRESS) · customer ORG-655875 · door DOCK61 · entry ET-1190642 (Window Checked In) · window check-in 2026-12-08 16:35:47 · 0 open task(s) at this door · referencing tasks: TASK-5442676=CLOSED (DANIELA GONZALEZ) · entry ET-1187188 (Window Checked In) · window check-in 2026-12-01 11:40:12 · 0 open task(s) at this door · referencing tasks: TASK-5435363=CLOSED (Fatima ponce) · 87 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1186833, ET-1186112, ET-1185155, …)",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1191709 (Window Checked In) · window check-in 2026-12-10 11:11:48 · 0 open task(s) at this door · referencing tasks: TASK-5444326=CLOSED (Fatima ponce) · entry ET-1191287 (Window Checked In) · window check-in 2026-12-09 15:27:39 · 0 open task(s) at this door · referencing tasks: TASK-5443620=CLOSED (Fatima ponce) · 97 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189056, ET-1188986, ET-1188341, …)",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1188984 (Window Checked In) · window check-in 2026-12-04 15:22:41 · 0 open task(s) at this door · referencing tasks: TASK-5439519=CLOSED (CANDY MENDEZ) · entry ET-1188319 (Window Checked In) · window check-in 2026-12-03 15:32:08 · 0 open task(s) at this door · referencing tasks: TASK-5438308=FORCE_CLOSED (Fatima ponce) · 96 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1184657, ET-1184174, ET-1182804, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK64",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1191997 (Window Checked In) · window check-in 2026-12-10 17:20:45 · 0 open task(s) at this door · referencing tasks: TASK-5444773=CLOSED (DANIELA GONZALEZ) · entry ET-1189863 (Window Checked In) · window check-in 2026-12-07 19:05:30 · 0 open task(s) at this door · referencing tasks: TASK-5441578=CLOSED (DANIELA GONZALEZ) · 101 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1189778, ET-1188982, ET-1188754, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK65",
    status: "Occupied",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5429183"],
    duration:
      "17d 3h 46m occupied (entry ET-1185386 window check-in 2026-11-24 09:36:39) · dock OCCUPIED, space EMPTY · entry ET-1185386 (Window Checked In) · window check-in 2026-11-24 09:36:39 · 1 open task(s) · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876 (IN_PROGRESS), RN-195671 (IN_PROGRESS) · customer ORG-585450 · door DOCK65 · entry ET-1190622 (Window Checked In) · window check-in 2026-12-08 16:02:29 · 0 open task(s) at this door · referencing tasks: TASK-5442644=FORCE_CLOSED (DANIELA GONZALEZ) · entry ET-1187032 (Window Checked In) · window check-in 2026-12-01 07:35:37 · 0 open task(s) at this door · referencing tasks: TASK-5434895=CLOSED (Fatima ponce) · 117 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1179941, ET-1179688, ET-1176517, …) · the dock-master `entryId` link points at ET-1190622; the ticket behind this occupancy is ET-1185386 · ANOMALY: the dock-master `entryId` link points at ET-1190622; the ticket behind this occupancy is ET-1185386",
    anomaly: true,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189838 (Window Checked In) · window check-in 2026-12-07 18:03:02 · 0 open task(s) at this door · referencing tasks: TASK-5441571=CLOSED (Fatima ponce) · entry ET-1184169 (Window Checked In) · window check-in 2026-11-19 15:32:37 · 0 open task(s) at this door · referencing tasks: TASK-5425867=FORCE_CLOSED (CANDY MENDEZ) · 98 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1183746, ET-1182734, ET-1168349, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK67",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1185393 (Window Checked In) · window check-in 2026-11-24 09:49:03 · 0 open task(s) at this door · referencing tasks: TASK-5429207=CLOSED (Fatima ponce) · entry ET-1185159 (Window Checked In) · window check-in 2026-11-23 15:16:58 · 0 open task(s) at this door · referencing tasks: TASK-5428417=CLOSED (DANIELA GONZALEZ) · 102 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1184314, ET-1183214, ET-1182617, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1191365 (Window Checked In) · window check-in 2026-12-09 18:53:07 · 0 open task(s) at this door · referencing tasks: TASK-5443700=CLOSED (DANIELA GONZALEZ) · entry ET-1191296 (Window Checked In) · window check-in 2026-12-09 15:30:05 · 0 open task(s) at this door · referencing tasks: TASK-5443626=CLOSED (JESUS ESPINOZA) · 81 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1177841, ET-1174584, ET-1174119, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK69",
    status: "Occupied",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5381972"],
    duration:
      "72d 2h 36m occupied (entry ET-1162686 window check-in 2026-09-30 10:46:50) · dock OCCUPIED, space EMPTY · entry ET-1162686 (Window Checked In) · window check-in 2026-09-30 10:46:50 · 1 open task(s) · TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 (IMPORTED) · customer ORG-655875 · door DOCK69 · entry ET-1190729 (Window Checked In) · window check-in 2026-12-08 20:44:58 · 0 open task(s) at this door · referencing tasks: TASK-5442718=CLOSED (Fatima ponce) · entry ET-1188457 (Window Checked In) · window check-in 2026-12-03 21:17:46 · 0 open task(s) at this door · referencing tasks: TASK-5438488=CLOSED (DANIELA GONZALEZ) · 67 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1185525, ET-1183276, ET-1172095, …) · the dock-master `entryId` link points at ET-1190729; the ticket behind this occupancy is ET-1162686 · ANOMALY: the dock-master `entryId` link points at ET-1190729; the ticket behind this occupancy is ET-1162686",
    anomaly: true,
  },
  {
    door: "DOCK70",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1189891 (Window Checked In) · window check-in 2026-12-07 20:44:29 · 0 open task(s) at this door · referencing tasks: TASK-5441640=CLOSED (CANDY MENDEZ) · entry ET-1172826 (Window Checked In) · window check-in 2026-10-20 19:19:44 · 0 open task(s) at this door · referencing tasks: TASK-5399423=CLOSED (Fatima ponce) · 61 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1169094, ET-1166597, ET-1161175, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK71",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space OCCUPIED · entry ET-1176765 (Window Checked In) · window check-in 2026-10-28 20:10:02 · 0 open task(s) at this door · referencing tasks: TASK-5406898=CLOSED (DANIELA GONZALEZ) · entry ET-1176689 (Window Checked In) · window check-in 2026-10-28 16:33:43 · 0 open task(s) at this door · referencing tasks: TASK-5406844=FORCE_CLOSED (DANIELA GONZALEZ) · 42 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1176139, ET-1176040, ET-1157779, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration:
      "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1185321 (Window Checked In) · window check-in 2026-11-24 08:31:47 · 0 open task(s) at this door · referencing tasks: TASK-5429045=CLOSED (CANDY MENDEZ) · entry ET-1176051 (Window Checked In) · window check-in 2026-10-27 17:58:47 · 0 open task(s) at this door · referencing tasks: TASK-5405554=CLOSED (DANIELA GONZALEZ) · 29 further ticket(s) registered to this door are still Window Checked In but their work is closed (ET-1173435, ET-1157613, ET-1152898, …) · ANOMALY: dockStatus flag reads OCCUPIED with no live job",
    anomaly: true,
  },
];
const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = entry ticket Window Checked In + that ticket's work still open, snapshot 2026-12-11 13:23:15 PT.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: `${occupied}/23`,
    numerator: occupied,
    denominator: 23,
    percentage: 30.4,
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
    percentage: 65.2,
  },
  {
    label: "Anomalies",
    value: `${anomalyDoors}`,
    numerator: anomalyDoors,
    denominator: 23,
    percentage: 69.6,
  },
];

// 1 door(s) are published with status Reserved.
export const reservedDoorCount = reserved;

// Cross-check figures for the headline occupancy number.
export const dockFlagOccupiedCount = 17; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 1; // `dockStatus` = RESERVED, flag only
export const dockFlagMatchingLive = 6; // of the OCCUPIED-flagged doors, live-occupied (DOCK51, DOCK54, DOCK55, DOCK61, DOCK65, DOCK69)
export const doorsOccupiedLive = 7;
export const doorsTicketOpenWorkClosed = 14;
export const doorsOpenTaskNoTicket = 1;
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;


// BAY 4 ACTIVE TASKS: 10 total = 7 RECEIVE + 3 LOAD on 8 doors
// (DOCK50, DOCK51, DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK69).
// GURUNANDA (ORG-655875) scope: 7 tasks; ORG-585450 (KARAKA, LLC): 3.
export const bay4AllCustomerActiveTaskCount = 10;
export const bay4AllCustomerActiveReceiveCount = 7;
export const bay4AllCustomerActiveLoadCount = 3;


// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-11 13:23:15 PT live open tasks (7 GURUNANDA tasks):
//       ARNULFO MUNGUIA (2)
//       DANIEL BELTRAN (1)
//       DANIELA GONZALEZ (1)
//       Fatima ponce (1)
//       Jorge Antonio Franco (1)
//       daira gonzalez (1)
// = 7 GURUNANDA tasks. Names are reproduced exactly as WISE returns
// them in assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 2 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Fatima ponce", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 10 tasks (2026-12-11 13:23:15 PT).
//       ARNULFO MUNGUIA (4)
//       DANIEL BELTRAN (1)
//       DANIELA GONZALEZ (1)
//       Fatima ponce (1)
//       Jorge Antonio Franco (1)
//       daira gonzalez (1)
//       julian rios (1)
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 4 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Fatima ponce", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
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
// 30 inbound : 112 outbound of 142 appointments that are not CANCEL
// (0 CANCEL-led rows excluded, of 142 rows pulled).
// This is appointment-level and facility-wide by necessity: appointments carry no dock or
// bay field, so no Bay-4-scoped version of this mix exists. Labels stay exactly
// "Outbound"/"Inbound" because OperationalMetrics.tsx keys its colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 112, total: 142 },
  { label: "Inbound", count: 30, total: 142 },
];
export const appointmentMixAvailable = true;

// The same mix for the GURUNANDA (ORG-655875) subset of the day's appointments.
export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 14, total: 21 },
  { label: "Inbound", count: 7, total: 21 },
];

// Surrounding days, re-read by this pull (CANCEL-led rows excluded in both).
export const appointmentDayContext = {
  dayPT: "2026-12-11",
  day: { inbound: 30, outbound: 112, total: 142 },
  carriedForward: {
    "2026-12-10": { inbound: 31, outbound: 126, total: 157 },
    "2026-12-09": { inbound: 39, outbound: 121, total: 160 },
  },
  note: "2026-12-10 (157 of 157 rows, 0 CANCEL excluded) and 2026-12-09 (160 of 163 rows, 3 CANCEL excluded) were re-read by this pull, not carried forward.",
} as const;

// Mix of the 10 ACTIVE Bay-4 tasks (door-scoped, physical):
// 3 LOAD (outbound) + 7 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 3, total: 10 },
  { label: "Inbound", count: 7, total: 10 },
];


// --- Schedule Data (facility-wide, 2026-12-11 PT) ---
// Denominators are the day's appointment counts (CANCEL-led appointments excluded), because
// the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 30 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true;       // 112 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 30;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 112;
export const scheduledOutboundLoaded = 52;
export const pctScheduledInboundReceived = 0.0;
export const pctScheduledOutboundLoaded = 46.4;
// Receipt in IN_PROGRESS counted as reached (kept as a separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 6;
export const pctScheduledInboundReceivedIncludingInProgress = 20.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 7;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 14;
export const gurunandaScheduledOutboundLoaded = 6;
export const pctGurunandaScheduledOutboundLoaded = 42.9;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last operating day reference (2026-12-10 PT) - re-read by this pull.
// Kept as its own object so it can never be mistaken for today's rate.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-10",
  inboundOrders: 31,
  inboundReceived: 0,
  pctInboundReceived: 0.0,
  inboundStatusBreakdown: {"NOT_CONFIRMED": 5, "CHECKED_IN": 23, "NEW": 2, "PENDING_DISPATCH": 1},
  outboundOrders: 126,
  outboundLoaded: 108,
  pctOutboundLoaded: 85.7,
  note: "re-read on 2026-12-11 13:23:15 PT - inbound 0 of 31 = 0.0% strict (11 of 31 = 35.5% including IN_PROGRESS), outbound 108 of 126 = 85.7%",
} as const;
export const lastBookedDayScheduleRederived = true;

// Guard for any consumer of the outbound rate: no longer zero-denominator at this snapshot,
// kept so the component contract does not change.
export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 112 scheduled OUTBOUND appointments give a non-zero denominator and 52 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull. NOT refreshed here.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};


// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 30 inbound appointments' receipts: CLOSED 2, IMPORTED 18, IN_PROGRESS 6, OPEN 3, TASK_COMPLETED 1.
// Load status mix across the 112 outbound appointments' loads: CANCELLED 1, LOADED 15, LOADING 6, NEW 36, SHIPPED 37, WINDOW_CHECKIN_DONE 17.
export const facilityWideReceiptsCreated = 30; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts at status RECEIVED
export const facilityWideLoadsCreated = 112; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 0; // load objects at status SHIPPED
export const facilityWideContextRederived = true;

// Appointment-level cross-check for the day (facility-wide). This is the source of the two
// appointment denominators above, not a substitute for them.
export const appointmentCrossCheck = {
  window: ["2026-12-11T00:00:00", "2026-12-11T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 142, inbound: 30, outbound: 112, cancelLed: 0 },
  statusBreakdown: {
    inbound: {"CHECKED_IN": 13, "NEW": 7, "NOT_CONFIRMED": 7, "PENDING_DISPATCH": 2, "WAITING_FOR_DRIVER": 1},
    outbound: {"CHECKED_IN": 43, "NEW": 40, "NOT_CONFIRMED": 28, "WAITING_FOR_DRIVER": 1},
  },
  gurunanda: { appointments: 21, inbound: 7, outbound: 14 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};


// Door-scoped completion: LOAD tasks that STARTED today at Bay-4 docks.
// startTimeFrom/startTimeTo DO work on the load-task surface but not on the receive-task
// surface, and endTimePeriod works on receive but not on load, so each surface is read with
// the filter that actually filters.
const loadStartedToday = 4;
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
  receive: { published: true, closedToday: 1, reason: "receive tasks whose endTime falls on 2026-12-11 PT at these 23 doors" },
  reason: "load completion is scoped to the 4 load task(s) whose recorded start date is 2026-12-11 PT at these 23 doors",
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
  liveOut: 2,
  liveIn: 0,
  liveOutTaskIds: ["TASK-5445265", "TASK-5445095"],
  liveInTaskIds: [],
  // Closed today (endTime on the snapshot day, PT)
  closedToday: 6,
  closedTodayOut: 6,
  closedTodayIn: 0,
  closedTodayTaskIds: ["TASK-5445158", "TASK-5445142", "TASK-5444738", "TASK-5444649", "TASK-5443080", "TASK-5257000"],
  transactionsToday: 8,
  // All of Arnulfo's live Bay-4 holdings, including other customers
  arnulfoLiveBay4Tasks: 4,
  arnulfoLiveBay4Gurunanda: 2,
  arnulfoLiveBay4OtherCustomers: 2,
  // Every GURUNANDA live task at Bay 4, any assignee (context for the named filter)
  gurunandaLiveBay4Load: 3,
  gurunandaLiveBay4Receive: 4,
  gurunandaLiveBay4Total: 7,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's other live Bay-4 tasks (TASK-5445114 DOCK55, TASK-5438792 DOCK58) belong to KARAKA, LLC and are therefore outside the GURUNANDA scope of the named filter. 6 load task(s) assigned to Arnulfo on GURUNANDA at a Bay-4 door carry an endTime on 2026-12-11 PT and 0 receive task(s) do.",
};


// Door occupancy duration: available for every live-occupied door that carries a
// checked-in entry ticket (7 of 7 at this snapshot, 2026-12-11 13:23:15 PT).
// Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 10 active Bay-4 task records (DOCK50-DOCK72), read 2026-12-11 13:23:15 PT.
// 3 LOAD + 7 RECEIVE (7 GURUNANDA + 3 other customer).
// Anomalies present on these rows are kept in place and flagged, never dropped or reassigned.
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces:
      "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · RECEIVE · start 2025-10-21 13:21:14 · checked in 2025-10-22 10:41:46 · receipt(s): RN-5002143 (CLOSED) · customer ORG-655875 · door DOCK50",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5445092",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces:
      "TASK-5445092 · Fatima ponce (assigneeUserId 2053885581368619009) · IN_PROGRESS · RECEIVE · start 2026-12-11 09:26:31 · checked in 2026-12-11 09:26:32 · receipt(s): RN-5012078 (IN_PROGRESS) · customer ORG-655875 · door DOCK55",
    assignee: "Fatima ponce",
    door: "DOCK55",
  },
  {
    taskId: "TASK-5445114",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces:
      "TASK-5445114 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-11 09:36:19 · checked in 2026-12-11 09:36:29 · receipt(s): RN-196806 (IN_PROGRESS) · customer ORG-585450 · door DOCK55",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK55",
  },
  {
    taskId: "TASK-5438792",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces:
      "TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 (IN_PROGRESS) · customer ORG-585450 · door DOCK58",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK58",
  },
  {
    taskId: "TASK-5443625",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces:
      "TASK-5443625 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-10 21:23:42 · checked in 2026-12-10 21:23:44 · receipt(s): RN-5011851 (IN_PROGRESS) · customer ORG-655875 · door DOCK61",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK61",
  },
  {
    taskId: "TASK-5429183",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces:
      "TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876 (IN_PROGRESS), RN-195671 (IN_PROGRESS) · customer ORG-585450 · door DOCK65",
    assignee: "julian rios",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5381972",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces:
      "TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 (IMPORTED) · customer ORG-655875 · door DOCK69",
    assignee: "Jorge Antonio Franco",
    door: "DOCK69",
  },
  {
    taskId: "TASK-5445095",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces:
      "TASK-5445095 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · LOAD · start no startTime · checked in not checked in at dock · load(s): LOAD-5046661 (WINDOW_CHECKIN_DONE) · customer ORG-655875 · door DOCK51",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK51",
  },
  {
    taskId: "TASK-5445265",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces:
      "TASK-5445265 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · LOAD · start no startTime · checked in not checked in at dock · load(s): LOAD-5046758 (WINDOW_CHECKIN_DONE), LOAD-5046757 (WINDOW_CHECKIN_DONE), LOAD-5046756 (WINDOW_CHECKIN_DONE), LOAD-5046755 (WINDOW_CHECKIN_DONE), LOAD-5046666 (WINDOW_CHECKIN_DONE), LOAD-5046663 (WINDOW_CHECKIN_DONE) · customer ORG-655875 · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5445423",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces:
      "TASK-5445423 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · LOAD · start 2026-12-11 13:14:12 · checked in 2026-12-11 13:14:17 · load(s): LOAD-5046628 (LOADED), LOAD-5046629 (LOADED) · customer ORG-655875 · door DOCK55",
    assignee: "DANIEL BELTRAN",
    door: "DOCK55",
  },
];
