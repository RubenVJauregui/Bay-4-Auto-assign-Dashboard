/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-07 12:50 PT (2026-12-07T20:50:00Z).
 *   Live read-only WISE/WMS pull. No WMS or WISE record was created, changed or deleted.
 *   Payloads behind this file: /wms/wms-location/search-by-paging (all 23 Bay-4 DOCK
 *   locations), /wms-bam/inbound/receive-task/search-by-paging and
 *   /wms-bam/outbound/load-task/search-by-paging (all statuses, per door),
 *   /wms-bam/entry-ticket/search-by-paging, /wms-bam/appointment/search-by-paging
 *   (appointment day 2026-12-07 PT), and /mdm/organization + /wms-bam/user for names.
 *
 * TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with
 *   no offset. The payloads behind this file mix both forms, so every timestamp below was
 *   normalised explicitly and is printed as PT. Do NOT apply another zone shift.
 *
 * ============================ DEFINITIONS IN FORCE ============================
 *   DOOR OCCUPANCY (the headline "total doors occupied") - DEFINITION CHANGED AT THIS
 *   SNAPSHOT, stated in full so the number cannot be misread:
 *     OLD rule (through the 2026-12-06 snapshot): dock-master `dockStatus` = OCCUPIED AND an
 *     entry-linked `entryId` present. That rule reported 18/23 at 2026-12-06 09:58 PT.
 *     NEW rule (this snapshot): a door is OCCUPIED when its entry ticket is still in status
 *     "Window Checked In" (a truck is checked in against the door) AND the task behind that
 *     ticket is still open (NEW / IN_PROGRESS / EXCEPTION). The ticket's own task is used, not
 *     just any open task on the door, so a door whose truck left but whose ticket was never
 *     checked out cannot hold the KPI open.
 *     WHY THE RULE CHANGED: at this snapshot the dock-master flag is stale on nearly every
 *     door - `dockStatus` reads OCCUPIED on 8 of 23 doors but only
 *     1 of those 8 carries live activity, and
 *     2 live-occupied doors carry `dockStatus` = AVAILABLE. Publishing the flag would
 *     report a door as occupied for weeks after the trailer left (the previous snapshot
 *     carried doors at 19.7d / 46.6d "occupied" with no checkout event). Both readings are
 *     published below - the live figure as the KPI, the flag figure as the cross-check -
 *     and neither is silently substituted for the other.
 *     AT THIS SNAPSHOT: 3 of 23 doors occupied - DOCK53, DOCK54, DOCK55.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = entry ticket "Window Checked In" AND the task behind that ticket still open
 *     Reserved  = dockStatus RESERVED (0 doors at this snapshot)
 *     Available = everything else, INCLUDING doors whose dock-master flag still reads
 *                 OCCUPIED while no job is live on them. Those mismatches are flagged with
 *                 anomaly = true rather than being reported as occupied.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *     11 active = 8 RECEIVE + 3 LOAD on 10 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, with the GURUNANDA (ORG-655875) subset also
 *     published. Appointments carry NO dock or bay field, so a Bay-4-scoped appointment
 *     rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the entry's "Window Checked In" time -> snapshot time.
 * ============================== VERIFIED LIVE ================================
 *   - Total doors occupied (live rule): 3 of 23 = 13.0%.
 *   - Total doors occupied (dock-master flag rule, the previous definition): 8 of 23.
 *   - Active Bay-4 tasks: 11 = 8 RECEIVE + 3 LOAD, on 10 doors
 *     (DOCK50, DOCK53, DOCK54, DOCK55, DOCK58, DOCK62, DOCK64, DOCK65, DOCK67, DOCK69).
 *   - Assignments by assignee (all customers): 11 = ARNULFO MUNGUIA 3 · DANIELA GONZALEZ 3 · daira gonzalez 1 · DANIEL BELTRAN 1 · Fatima ponce 1 · julian rios 1 · Jorge Antonio Franco 1.
 *   - GURUNANDA-only subset (ORG-655875): 9 = DANIELA GONZALEZ 3 · ARNULFO MUNGUIA 2 · daira gonzalez 1 · DANIEL BELTRAN 1 · Fatima ponce 1 · Jorge Antonio Franco 1.
 *   - Appointments on the 2026-12-07 PT day (facility-wide): 162 = 34 INBOUND + 128 OUTBOUND
 *     (CANCEL-led appointments excluded: 2 outbound rows). GURUNANDA subset: 27 = 2 INBOUND + 25 OUTBOUND.
 *   - % scheduled inbounds received (facility-wide): 0 of 34 = 0.0%
 *     (IN_PROGRESS receipts included: 7 of 34 = 20.6%).
 *   - % scheduled outbounds loaded (facility-wide): 48 of 128 = 37.5%
 *     (appointment counts as loaded when at least one of its loads is SHIPPED or LOADED).
 *   - GURUNANDA: inbounds 0 of 2; outbounds loaded 5 of 25 = 20.0%.
 * ============================ NOT COMPUTABLE HERE ============================
 *   Reported rather than substituted:
 *     - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *     - Planned GURUNANDA outbound order count: NOT re-queried by this pull, so the prior
 *       value is carried forward and labelled. The rendered KPI comes from the live
 *       loader (loadPlannedOrders) and only falls back to the constant below.
 *     - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt in this pull; the prior
 *       reconciliation-pull figures are carried forward and labelled rederived: false.
 * ============================ RE-CHECKED IN THIS PULL ========================
 *   - The named task "Guru live out / in assign to Arnulfo" is NOT a stored WISE task name
 *     (no WMS field carries YMS task names). It is now resolved as a documented OPERATIONAL
 *     filter - customer = GURUNANDA (ORG-655875), assignee = ARNULFO MUNGUIA (userId 89),
 *     task type = LOAD (live out) / RECEIVE (live in) at DOCK50-DOCK72 - and every count
 *     produced by that filter is listed individually in namedTaskResolution.
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count:
 *     - DOCK50 TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 13:21:14 PT and is
 *       STILL IN_PROGRESS with an endTime of 2025-10-22 10:42:01 PT - over a year stale.
 *     - DOCK67 has an open RECEIVE task (TASK-5439102) but no entry ticket at the door.
 *     - DOCK53 and DOCK55 are live-occupied while `dockStatus` still reads AVAILABLE.
 *     - DOCK52, DOCK60, DOCK65, DOCK66, DOCK67, DOCK69, DOCK71 still read
 *       `dockStatus` = OCCUPIED with no live job on the door.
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
  utc: "2026-12-07T20:50:00Z",
  localPT: "2026-12-07 12:50 PT",
  dayPT: "2026-12-07",
  source: "live read-only WISE/WMS pull",
} as const;

// The occupancy rule the headline number uses, stated once so it cannot drift.
export const doorOccupancyRule =
  "OCCUPIED = the entry ticket is still in status \"Window Checked In\" AND the task behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION). The dock-master `dockStatus` flag alone is NOT used for the KPI because it is stale (it reads OCCUPIED on more doors than carry live activity); flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// --- Section 1 - In-Yard FULL Equipment (TRAILER-only display) ---
// Outside the scope of this refresh: that KPI renders live from the WMS loader
// (loadInYardFullEquipment in src/lib/wms-loader.ts), so the static array stays
// empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

// Planned Orders context: WMS outbound orders for GURUNANDA (ORG-655875) at
// status PLANNED. NOT re-queried by this pull - the 2026-12-06 09:58 PT value is
// carried forward unchanged (the rendered KPI comes from the live loader).
export const plannedGurunandaOrderCount = 241;
export const plannedGurunandaOrderCountRederived = false;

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
// Occupied 3 · Ticket open / work closed 13 · Open task / no ticket 1 · Clear 6
// (re-read live at 2026-12-07 12:50 PT)
// Durations come from each occupied door's entry "Window Checked In" time, measured to the
// snapshot above. Doors without live occupancy carry no duration.
// =====================================================================
export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Available",
    assignee: "daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5090739"],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1189131 (Window Checked In) · window check-in 2026-12-04 22:51:14 PT · 1 open task(s) · TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · RECEIVE · start 2025-10-21 13:21:14 · checked in 2025-10-22 10:41:46 · endTime 2025-10-22 10:42:01 · receipt(s): RN-5002143 · customer ORG-655875 · NOTE: the ticket on this door (ET-1189131) is still checked in while its own task TASK-5439683 reads CLOSED - job finished, ticket never checked out (1 other task(s) on this door are still open and are listed above, but they are not the task behind the checked-in ticket)",
    anomaly: false,
  },
  {
    door: "DOCK51",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1188147 (Window Checked In) · window check-in 2026-12-03 12:21:24 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1188147) is still checked in while its own task TASK-5438076 reads CLOSED - job finished, ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1187810 (Window Checked In) · window check-in 2026-12-02 14:18:59 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1187810) is still checked in while its own task TASK-5436946 reads CLOSED - job finished, ticket never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439653"],
    duration: "2d 19h 30m occupied (entry ET-1189034 \"Dock Checkin\" event 2026-12-04 17:20:17 PT) · dock AVAILABLE, space OCCUPIED · entry ET-1189034 (Window Checked In) · window check-in 2026-12-04 17:20:17 PT · 1 open task(s) · TASK-5439653 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-04 22:42:19 · checked in 2026-12-04 22:42:27 · load(s): LOAD-5046212, LOAD-5046152, LOAD-5046151, LOAD-5046150, LOAD-5046068, LOAD-5046026 · customer ORG-655875 · ANOMALY: live occupancy while dock-master `dockStatus` still reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5441124"],
    duration: "1h 19m occupied (entry ET-1189558 \"Dock Checkin\" event 2026-12-07 11:31:03 PT) · dock OCCUPIED, space OCCUPIED · entry ET-1189558 (Window Checked In) · window check-in 2026-12-07 11:31:03 PT · 1 open task(s) · TASK-5441124 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-07 11:46:40 · checked in 2026-12-07 11:46:51 · load(s): LOAD-5045305 · customer ORG-655875",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: "DANIEL BELTRAN (LOAD NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5441164"],
    duration: "44m occupied (entry ET-1189595 \"Dock Checkin\" event 2026-12-07 12:06:19 PT) · dock AVAILABLE, space OCCUPIED · entry ET-1189595 (Window Checked In) · window check-in 2026-12-07 12:06:19 PT · 1 open task(s) · TASK-5441164 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · NEW · LOAD · start no startTime · checked in not checked in at dock · load(s): LOAD-5045984 · customer ORG-655875 · ANOMALY: live occupancy while dock-master `dockStatus` still reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK56",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1189347 (Window Checked In) · window check-in 2026-12-07 07:05:39 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1189347) is still checked in while its own task TASK-5440692 reads CLOSED - job finished, ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1188944 (Window Checked In) · window check-in 2026-12-04 14:33:55 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1188944) is still checked in while its own task TASK-5439416 reads CLOSED - job finished, ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK58",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5438792"],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1189055 (Window Checked In) · window check-in 2026-12-04 18:44:33 PT · 1 open task(s) · TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 · customer ORG-585450 · NOTE: the ticket on this door (ET-1189055) is still checked in but no task is linked to it, so nothing behind it is open - ticket never checked out (1 other task(s) on this door are still open and are listed above, but they are not the task behind the checked-in ticket)",
    anomaly: false,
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
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1188409 (Window Checked In) · window check-in 2026-12-03 18:22:56 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1188409) is still checked in but no task is linked to it, so nothing behind it is open - ticket never checked out · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK61",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1187188 (Window Checked In) · window check-in 2026-12-01 11:40:12 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1187188) is still checked in but no task is linked to it, so nothing behind it is open - ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439665"],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1189056 (Window Checked In) · window check-in 2026-12-04 18:48:54 PT · 1 open task(s) · TASK-5439665 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-04 18:56:31 · checked in 2026-12-04 18:56:33 · receipt(s): RN-5011883 · customer ORG-655875 · NOTE: the ticket on this door (ET-1189056) is still checked in but no task is linked to it, so nothing behind it is open - ticket never checked out (1 other task(s) on this door are still open and are listed above, but they are not the task behind the checked-in ticket)",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space OCCUPIED · entry ET-1188984 (Window Checked In) · window check-in 2026-12-04 15:22:41 PT · 0 open task(s) · NOTE: the ticket on this door (ET-1188984) is still checked in but no task is linked to it, so nothing behind it is open - ticket never checked out",
    anomaly: false,
  },
  {
    door: "DOCK64",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS) / Fatima ponce (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5431033", "TASK-5439517"],
    duration: "No live occupancy duration (ticket open work closed) · dock AVAILABLE, space EMPTY · entry ET-1188982 (Window Checked In) · window check-in 2026-12-04 15:21:00 PT · 2 open task(s) · TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-11-25 17:52:58 · checked in 2026-11-25 19:21:12 · receipt(s): RN-5011741 · customer ORG-655875 · TASK-5439517 · Fatima ponce (assigneeUserId 2053885581368619009) · IN_PROGRESS · RECEIVE · start 2026-12-04 22:29:58 · checked in 2026-12-04 22:29:59 · receipt(s): RN-5011847 · customer ORG-655875 · NOTE: the ticket on this door (ET-1188982) is still checked in but no task is linked to it, so nothing behind it is open - ticket never checked out (2 other task(s) on this door are still open and are listed above, but they are not the task behind the checked-in ticket)",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Available",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5429183"],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1187032 (Window Checked In) · window check-in 2026-12-01 07:35:37 PT · 1 open task(s) · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876, RN-195671 · customer ORG-585450 · NOTE: the ticket on this door (ET-1187032) is still checked in but no task is linked to it, so nothing behind it is open - ticket never checked out (1 other task(s) on this door are still open and are listed above, but they are not the task behind the checked-in ticket) · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (clear) · dock OCCUPIED, space EMPTY · no entry ticket on the door · 0 open task(s) · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK67",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439102"],
    duration: "No live occupancy duration (open task no ticket) · dock OCCUPIED, space EMPTY · no entry ticket on the door · 1 open task(s) · TASK-5439102 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-04 16:12:16 · checked in 2026-12-04 16:12:51 · receipt(s): RN-5011885 · customer ORG-655875 · NOTE: an open task sits on this door but no entry ticket is checked in against it · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (clear) · dock AVAILABLE, space EMPTY · no entry ticket on the door · 0 open task(s)",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Available",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5381972"],
    duration: "No live occupancy duration (ticket open work closed) · dock OCCUPIED, space EMPTY · entry ET-1188457 (Window Checked In) · window check-in 2026-12-03 21:17:46 PT · 1 open task(s) · TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 · customer ORG-655875 · NOTE: the ticket on this door (ET-1188457) is still checked in but no task is linked to it, so nothing behind it is open - ticket never checked out (1 other task(s) on this door are still open and are listed above, but they are not the task behind the checked-in ticket) · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK70",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (clear) · dock AVAILABLE, space EMPTY · no entry ticket on the door · 0 open task(s)",
    anomaly: false,
  },
  {
    door: "DOCK71",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (clear) · dock OCCUPIED, space EMPTY · no entry ticket on the door · 0 open task(s) · ANOMALY: dock-master `dockStatus` still reads OCCUPIED although no job is live on the door",
    anomaly: true,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No live occupancy duration (clear) · dock AVAILABLE, space EMPTY · no entry ticket on the door · 0 open task(s)",
    anomaly: false,
  },
];
const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = entry ticket "Window Checked In" + that ticket's task still open, snapshot 2026-12-07 12:50 PT.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: "3/23",
    numerator: 3,
    denominator: 23,
    percentage: 13,
  },
  {
    label: "Doors w/ Active Tasks",
    value: "10",
    numerator: 10,
    denominator: 23,
    percentage: 43,
  },
  {
    label: "Doors Available",
    value: "20",
    numerator: 20,
    denominator: 23,
    percentage: 87,
  },
  {
    label: "Anomalies",
    value: "9",
    numerator: 9,
    denominator: 23,
    percentage: 39,
  },
];

// 0 doors carried dockStatus RESERVED at this snapshot.
export const reservedDoorCount = reserved;

// Cross-check figures for the headline occupancy number - published so the definition
// change can be audited rather than taken on trust.
export const dockFlagOccupiedCount = 8; // `dockStatus` = OCCUPIED, flag only
export const dockFlagMatchingLive = 1; // of those, live-occupied
export const doorsOccupiedLive = 3;
export const doorsTicketOpenWorkClosed = 13;
export const doorsOpenTaskNoTicket = 1;
export const doorsClear = 6;

// BAY 4 ACTIVE TASKS: 11 total = 8 RECEIVE + 3 LOAD on 10 doors
// (DOCK50, DOCK53, DOCK54, DOCK55, DOCK58, DOCK62, DOCK64, DOCK65, DOCK67, DOCK69).
// GURUNANDA (ORG-655875) scope: 9 tasks; ORG-585450 (KARAKA, LLC): 2.
export const bay4AllCustomerActiveTaskCount = 11;
export const bay4AllCustomerActiveReceiveCount = 8;
export const bay4AllCustomerActiveLoadCount = 3;

// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-07 12:50 PT live open tasks:
//       DANIELA GONZALEZ (3)
//       ARNULFO MUNGUIA (2)
//       daira gonzalez (1)
//       DANIEL BELTRAN (1)
//       Fatima ponce (1)
//       Jorge Antonio Franco (1)
// = 9 GURUNANDA tasks. Names are reproduced exactly as WISE returns
// them in assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "DANIELA GONZALEZ", taskCount: 3 },
  { name: "ARNULFO MUNGUIA", taskCount: 2 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "Fatima ponce", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 11 tasks (2026-12-07 12:50 PT).
//       ARNULFO MUNGUIA (3)
//       DANIELA GONZALEZ (3)
//       daira gonzalez (1)
//       DANIEL BELTRAN (1)
//       Fatima ponce (1)
//       julian rios (1)
//       Jorge Antonio Franco (1)
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "DANIELA GONZALEZ", taskCount: 3 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "Fatima ponce", taskCount: 1 },
  { name: "julian rios", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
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
// 34 inbound : 128 outbound of 162 appointments that are not CANCEL-led.
// This is appointment-level and facility-wide by necessity: appointments carry no dock or
// bay field, so no Bay-4-scoped version of this mix exists. Labels stay exactly
// "Outbound"/"Inbound" because OperationalMetrics.tsx keys its colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 128, total: 162 },
  { label: "Inbound", count: 34, total: 162 },
];
export const appointmentMixAvailable = true;

// The same mix for the GURUNANDA (ORG-655875) subset of the day's appointments.
export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 25, total: 27 },
  { label: "Inbound", count: 2, total: 27 },
];

// Surrounding days. The prior days were measured by earlier pulls and are NOT re-read here.
export const appointmentDayContext = {
  dayPT: "2026-12-07",
  day: { inbound: 34, outbound: 128, total: 162 },
  carriedForward: {
    "2026-12-06": { inbound: 0, outbound: 0, total: 0 },
    "2026-12-05": { inbound: 3, outbound: 0, total: 3 },
  },
  note: "2026-12-06 (Sunday) carried no appointment records in WMS at all; 2026-12-05 held 3 inbound only. Both are carried forward from the respective pulls and were not re-read here.",
} as const;

// Mix of the 11 ACTIVE Bay-4 tasks (door-scoped, physical):
// 3 LOAD (outbound) + 8 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 3, total: 11 },
  { label: "Inbound", count: 8, total: 11 },
];

// --- Schedule Data (facility-wide, 2026-12-07 PT) ---
// Denominators are the day's appointment counts (CANCEL-led appointments excluded), because
// the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 34 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is non-zero.";
export const outboundScheduleAvailable = true;       // 128 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 34;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 128;
export const scheduledOutboundLoaded = 48;
export const pctScheduledInboundReceived = 0.0;
export const pctScheduledOutboundLoaded = 37.5;
// Receipt in IN_PROGRESS counted as reached (kept as a separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 7;
export const pctScheduledInboundReceivedIncludingInProgress = 20.6;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 2;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 25;
export const gurunandaScheduledOutboundLoaded = 5;
export const pctGurunandaScheduledOutboundLoaded = 20.0;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last booked day reference (2026-12-05 PT) - carried forward, NOT re-read in this pull.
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
  note: "carried forward from the 2026-12-06 pull - inbound 0 of 3 = 0.0%, outbound had no denominator",
} as const;

// Guard for any consumer of the outbound rate: no longer zero-denominator at this snapshot,
// kept so the component contract does not change.
export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 128 scheduled OUTBOUND appointments give a non-zero denominator and 48 of them carried a SHIPPED or LOADED load.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull. NOT refreshed here.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 34 inbound appointments' receipts: EXCEPTION 1, IMPORTED 19, IN_PROGRESS 7, OPEN 7.
// Load status mix across the 128 outbound appointments' loads: CANCELLED 1, LOADED 10, LOADING 8, NEW 62, SHIPPED 38, WINDOW_CHECKIN_DONE 9.
export const facilityWideReceiptsCreated = 34; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts at status RECEIVED
export const facilityWideLoadsCreated = 128; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 38; // load objects at status SHIPPED
export const facilityWideContextRederived = true;

// Appointment-level cross-check for the day (facility-wide). This is the source of the two
// appointment denominators above, not a substitute for them.
export const appointmentCrossCheck = {
  window: ["2026-12-07T00:00:00", "2026-12-07T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 162, inbound: 34, outbound: 128 },
  statusBreakdown: {
    inbound: { "CHECKED_IN": 11, "NEW": 4, "NOT_CONFIRMED": 14, "PENDING_DISPATCH": 3, "WAITING_FOR_DRIVER": 2 },
    outbound: { "CHECKED_IN": 49, "NEW": 30, "NOT_CONFIRMED": 48, "PRE_CHECK_IN_COMPLETE": 1 },
  },
  gurunanda: { appointments: 27, inbound: 2, outbound: 25 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: LOAD tasks that STARTED today at Bay-4 docks.
// startTimeFrom/startTimeTo DO filter on this surface; the pair below is derived from the
// per-door load-task payloads, so it is a small but real sample.
const loadStartedToday = 2;
const loadStartedTodayClosed = 1;
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: true,
  load: {
    startedToday: loadStartedToday,
    closed: loadStartedTodayClosed,
    inProgress: loadStartedToday - loadStartedTodayClosed,
    pctClosed: loadStartedToday ? Math.round((loadStartedTodayClosed / loadStartedToday) * 1000) / 10 : null,
  },
  receive: { published: false, reason: "the receive-task rows behind today's start are too few to publish a completion rate" },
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
  liveOut: 2,
  liveIn: 0,
  liveOutTaskIds: ["TASK-5439653", "TASK-5441124"],
  liveInTaskIds: [],
  // Closed today (endTime on the snapshot day, PT)
  closedToday: 6,
  closedTodayOut: 6,
  closedTodayIn: 0,
  closedTodayTaskIds: ["TASK-5439683", "TASK-5438076", "TASK-5438161", "TASK-5439685", "TASK-5439687", "TASK-5437623"],
  transactionsToday: 8,
  // All of Arnulfo's live Bay-4 holdings, including other customers
  arnulfoLiveBay4Tasks: 3,
  arnulfoLiveBay4Gurunanda: 2,
  arnulfoLiveBay4OtherCustomers: 1,
  // Every GURUNANDA live task at Bay 4, any assignee (context for the named filter)
  gurunandaLiveBay4Load: 3,
  gurunandaLiveBay4Receive: 6,
  gurunandaLiveBay4Total: 9,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's third live Bay-4 task (TASK-5438792, DOCK58, RECEIVE) belongs to KARAKA, LLC and is therefore outside the GURUNANDA scope of the named filter.",
};

// Door occupancy duration: available for every live-occupied door that carries a checked-in
// entry ticket (3 of 3 at this snapshot, 2026-12-07 12:50 PT).
// Ticket-open/work-closed, open-task/no-ticket and clear doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 11 active Bay-4 task records (DOCK50-DOCK72), read 2026-12-07 12:50 PT.
// 3 LOAD + 8 RECEIVE (9 GURUNANDA + 2 other customer).
// Anomalies present on these rows are kept in place and flagged, never dropped or reassigned.
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · RECEIVE · start 2025-10-21 13:21:14 · checked in 2025-10-22 10:41:46 · endTime 2025-10-22 10:42:01 · receipt(s): RN-5002143 · customer ORG-655875 · door DOCK50",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5439653",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439653 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-04 22:42:19 · checked in 2026-12-04 22:42:27 · load(s): LOAD-5046212, LOAD-5046152, LOAD-5046151, LOAD-5046150, LOAD-5046068, LOAD-5046026 · customer ORG-655875 · door DOCK53",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5441124",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5441124 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · LOAD · start 2026-12-07 11:46:40 · checked in 2026-12-07 11:46:51 · load(s): LOAD-5045305 · customer ORG-655875 · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5441164",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5441164 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · NEW · LOAD · start no startTime · checked in not checked in at dock · load(s): LOAD-5045984 · customer ORG-655875 · door DOCK55",
    assignee: "DANIEL BELTRAN",
    door: "DOCK55",
  },
  {
    taskId: "TASK-5438792",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · RECEIVE · start 2026-12-07 10:27:04 · checked in 2026-12-07 10:27:11 · receipt(s): RN-194357 · customer ORG-585450 · door DOCK58",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK58",
  },
  {
    taskId: "TASK-5439665",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439665 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-04 18:56:31 · checked in 2026-12-04 18:56:33 · receipt(s): RN-5011883 · customer ORG-655875 · door DOCK62",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK62",
  },
  {
    taskId: "TASK-5431033",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-11-25 17:52:58 · checked in 2026-11-25 19:21:12 · receipt(s): RN-5011741 · customer ORG-655875 · door DOCK64",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5439517",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439517 · Fatima ponce (assigneeUserId 2053885581368619009) · IN_PROGRESS · RECEIVE · start 2026-12-04 22:29:58 · checked in 2026-12-04 22:29:59 · receipt(s): RN-5011847 · customer ORG-655875 · door DOCK64",
    assignee: "Fatima ponce",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5429183",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · start 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · receipt(s): RN-195876, RN-195671 · customer ORG-585450 · door DOCK65",
    assignee: "julian rios",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5439102",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439102 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · start 2026-12-04 16:12:16 · checked in 2026-12-04 16:12:51 · receipt(s): RN-5011885 · customer ORG-655875 · door DOCK67",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK67",
  },
  {
    taskId: "TASK-5381972",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · start no startTime · checked in not checked in at dock · receipt(s): RN-5010583 · customer ORG-655875 · door DOCK69",
    assignee: "Jorge Antonio Franco",
    door: "DOCK69",
  },
];
