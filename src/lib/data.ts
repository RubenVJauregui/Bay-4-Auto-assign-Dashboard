/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-02 18:54 PST (WMS reconciliation pull; doors DOCK50-DOCK72).
 *   This file REPLACES the values merged in PR #20 (commit a07be75). Several of those
 *   figures were not supportable and are withdrawn here - see "WITHDRAWN" below.
 *   Task-record detail lines were re-read live at 2026-12-02 18:57–18:59 PT and agree exactly with the
 *   2026-12-02 18:54 PST counts: 11 active Bay-4 tasks = 5 LOAD + 6 RECEIVE, the same 9 doors, the same
 *   per-door task counts, and the same assignee distribution.
 *
 * TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with
 *   no offset, and are rendered VERBATIM as PT. Do NOT apply another zone shift.
 *
 * ============================ DEFINITIONS IN FORCE ============================
 *   DOOR OCCUPANCY (the headline "total doors occupied"):
 *     dock-master `dockStatus` = OCCUPIED AND an entry-linked currentEntryId.
 *     At 2026-12-02 18:54 PST: 6 of 23 - DOCK50, DOCK52, DOCK54, DOCK61, DOCK62, DOCK71.
 *     This figure MOVES WITHIN MINUTES. It is a snapshot, not a daily total.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = dockStatus OCCUPIED AND entry-linked currentEntryId present
 *     Reserved  = dockStatus RESERVED                                   (0 at this snapshot)
 *     Available = everything else, INCLUDING doors whose space/location status still reads
 *                 OCCUPIED while the dock reads AVAILABLE. Those mismatches are flagged
 *                 with anomaly = true instead of being silently reclassified as occupied.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *   APPOINTMENT MIX / RATES: facility-wide. Appointments carry NO dock or bay field, so a
 *     Bay-4-scoped appointment rate is NOT COMPUTABLE (see below) and none is displayed.
 * ============================== VERIFIED LIVE ================================
 *   Re-read at 2026-12-02 18:57–18:59 PT against WMS; each item below reproduced the 2026-12-02 18:54 PST figure exactly.
 *     - Active Bay-4 tasks: 11 = 6 RECEIVE + 5 LOAD, on 9 doors
 *       (DOCK50 2, DOCK52 1, DOCK53 1, DOCK54 2, DOCK59 1, DOCK60 1, DOCK64 1, DOCK65 1, DOCK69 1).
 *     - Assignments by assignee (task-record assigneeUserName, one status filter, all customers):
 *       ARNULFO MUNGUIA 6 · DANIELA GONZALEZ 2 · daira gonzalez 1 · julian rios 1 ·
 *       Jorge Antonio Franco 1 = 11.
 *       GURUNANDA-only subset (customerId ORG-655875): ARNULFO MUNGUIA 5 · DANIELA GONZALEZ 2 ·
 *       daira gonzalez 1 · Jorge Antonio Franco 1 = 9.
 *     - Appointments on the 2026-12-02 PT day (facility-wide): 139 = 29 INBOUND + 110 OUTBOUND.
 *       Inbound vs outbound mix = 29 inbound (20.9%) : 110 outbound (79.1%).
 *       Status breakdown: NOT_CONFIRMED 49, NEW 38, CHECKED_IN 49, WAITING_FOR_DRIVER 2,
 *       PENDING_DISPATCH 1.
 *     - % scheduled inbounds received (facility-wide): 5 of 29 = 17.2% STRICT
 *       (inbound appointment whose linked receipt is CLOSED or FORCE_CLOSED).
 *       Including IN_PROGRESS receipts: 12 of 29 = 41.4% (kept as a separate export).
 *     - % scheduled outbounds loaded (facility-wide): 81 of 110 = 73.6%.
 *       Definition: outbound appointment on the day with at least one linked load at
 *       loadStatus SHIPPED (the same answer comes back from the linked orderViews at
 *       orderStatus SHIPPED). See "DISCLOSED CONFLICTS" for the alternative figure.
 *     - The one defensible DOOR-SCOPED completion rate: of the 15 LOAD tasks that STARTED
 *       today at Bay-4 docks, 12 are CLOSED and 3 are IN_PROGRESS = 80.0%.
 *     - Planned GURUNANDA orders: 293 at the 2026-12-02 18:54 PST reconciliation (drifting: 294 at 06:44 PT,
 *       292 at 18:57 PT). The stamped 293 is used.
 *     - Facility context on the same day: 35 receipts scheduled (14 with a receivedStartTime);
 *       2,247 orders scheduled, 295 at status SHIPPED.
 *
 * ============================ SUPPLIED BY THE ================================
 * ============================ RECONCILIATION PULL ============================
 *   Recorded here verbatim because this credential surface cannot re-derive them:
 *     - Per-door status rows (dockStatus / spaceStatus / currentEntryId / active task count)
 *       exactly as returned at 2026-12-02 18:54 PST. Reproduced verbatim in the doors array; the rows are
 *       NOT re-derived, because door state moves minute-to-minute (a re-read at 18:57 PT already
 *       showed different dockStatus values on several doors).
 *     - Occupied duration per occupied door, from entry "Dock Checkin" events:
 *       DOCK50 10m · DOCK52 39m · DOCK54 8m · DOCK61 8.5h · DOCK62 6.8d · DOCK71 2.1d.
 *     - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: 3,219 LOAD + 739 RECEIVE.
 *       (Consistent as a subset of the facility-wide all-time closed totals measured here:
 *       GURUNANDA 22,406 LOAD / 3,182 RECEIVE.)
 *     - DOCK62 / DOCK71 entry-ticket cross-door condition and DOCK62's Reject ticket status.
 *
 * =========================== DISCLOSED CONFLICTS =============================
 *   1. % scheduled outbounds loaded. The reconciliation pull reports 22 of 110 = 20.0% via a
 *      gate-check-out proxy, on the stated premise that "load objects return status=null".
 *      That premise does NOT hold on this credential surface: load objects on all 110 outbound
 *      appointments return a loadStatus, and 81 of them read SHIPPED (LOADING 2, LOADED 3,
 *      NEW 24), with orderViews independently reading SHIPPED 119 / LOADED 5 / PICKED 23 /
 *      PACKED 7 / PARTIAL_SHIPPED 3. The gate/entry endpoints that would produce a check-out
 *      count (/wms-bam/entry/*, /wms-bam/yard/entry/*) answer 404 here.
 *      RENDERED VALUE = 73.6% (81/110), the definition stated above.
 *      The 20.0% gate-proxy reading is preserved in `reconciliationOutboundGateProxy` so no
 *      figure is lost, but it is NOT shown as the dashboard rate, because it cannot be
 *      reproduced from this surface.
 *   2. preCheckNo → entry ticket → dock resolution: measured 6 of 139 appointments in a re-read
 *      (the reconciliation pull measured 11 of 139). Either way the resolution rate is far too
 *      low to support a Bay-4-scoped appointment percentage, which is why none is shown.
 *   3. "Inbound equivalent 0 of 1" is NOT published. It could not be reproduced: a startTime
 *      query for 2026-12-02 returns 199 receive tasks started today at Bay-4 docks
 *      (145 CLOSED, 41 FORCE_CLOSED, 4 IN_PROGRESS, 9 CANCELLED). No smaller "0 of 1" subset
 *      could be reconstructed, so nothing is asserted rather than asserting an unverifiable
 *      ratio. The verified LOAD rate (12 of 15) is published; the inbound side is not.
 *
 * ================================ WITHDRAWN ==================================
 *   - "156 CLOSED GURUNANDA load transactions / 138 at Bay-4 doors" for the task named
 *     "Guru live out / in assign to Arnulfo" is withdrawn. No WMS field stores YMS task names
 *     and the general-task `keyword` filter is a server-side no-op (identical totalCount
 *     22,406 with the real task name, an empty keyword and a nonsense string), so that stream
 *     was never resolvable to a named task. Records returned for the name: 0.
 *   - "Planned orders 294" → 293.
 *   - "22 doors in scope" → DOCK50-DOCK72 inclusive is 23 doors (TOTAL_DOORS = 23).
 *
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count:
 *     - DOCK50 TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 1:21:14p PT and is
 *       STILL IN_PROGRESS, with an endTime of 2025-10-22 10:42:01a PT. It stays in the 11-task
 *       count and the 6-receive count, and is flagged on its door row.
 *     - DOCK53 TASK-5436871 is IN_PROGRESS and already carries endTime 12/2 6:51:47p PT.
 *     - DOCK62 and DOCK71 point at entry tickets whose own dock location is a different door
 *       (207774 is recorded against DOCK61); DOCK62's ticket status reads Reject.
 *     - Six doors read dock AVAILABLE while the space/location status reads OCCUPIED:
 *       DOCK53, DOCK55, DOCK56, DOCK57, DOCK58, DOCK63. Recorded verbatim, flagged, and NOT
 *       counted as occupied.
 *     - currentEntryId is reported as null on 9 doors and as the empty string on 8 doors;
 *       both mean no entry is currently linked. Recorded verbatim per door.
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

// --- Section 1 - In-Yard FULL Equipment (TRAILER-only display) ---
// Outside the scope of this refresh: that KPI renders live from the WMS loader
// (loadInYardFullEquipment in src/lib/wms-loader.ts), so the static array stays
// empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

// Planned Orders context: WMS outbound orders for GURUNANDA (ORG-655875) at
// status PLANNED. 2026-12-02 18:54 PST reconciliation: 293.
export const plannedGurunandaOrderCount = 293;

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

// =====================================================================
// DOOR UTILIZATION - DOCK50-DOCK72 (23 doors), snapshot 2026-12-02 18:54 PST
//
// Rows are written VERBATIM from the reconciliation pull (dockStatus /
// spaceStatus / currentEntryId / active task count) - they are not
// re-derived, because dock state changes minute to minute.
// Occupancy rule: dockStatus OCCUPIED + entry-linked currentEntryId.
//   Occupied 6 (DOCK50, DOCK52, DOCK54, DOCK61, DOCK62, DOCK71)
//   Reserved 0
//   Available 17
// 6 of those "Available" doors still read spaceStatus OCCUPIED and are flagged as anomalies:
//   DOCK53, DOCK55, DOCK56, DOCK57, DOCK58, DOCK63.
// Occupied duration comes from entry "Dock Checkin" events for the 6 occupied
// doors with a linked entry: DOCK50 10m, DOCK52 39m, DOCK54 8m, DOCK61 8.5h,
// DOCK62 6.8d, DOCK71 2.1d. Doors without a linked entry expose no occupancy
// start in WMS, so no duration is asserted for them.
// Anomalies flagged in place: 9 doors (DOCK50, DOCK53, DOCK55, DOCK56, DOCK57, DOCK58, DOCK62, DOCK63, DOCK71).
//
// BAY 4 ACTIVE TASKS: 11 total = 6 RECEIVE + 5 LOAD on 9 doors
// (DOCK50, DOCK52, DOCK53, DOCK54, DOCK59, DOCK60, DOCK64, DOCK65, DOCK69).
// GURUNANDA (ORG-655875) scope: 9 tasks; KARAKA, LLC (ORG-585450): 2
// (DOCK60 TASK-5436494, DOCK65 TASK-5429183).
// =====================================================================
export const bay4AllCustomerActiveTaskCount = 11;
export const bay4AllCustomerActiveReceiveCount = 6;
export const bay4AllCustomerActiveLoadCount = 5;

export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD NEW) / daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5437114", "TASK-5090739"],
    duration: "10m occupied (entry ET-1187909 \"Dock Checkin\" event) · dock OCCUPIED, space OCCUPIED, entry ET-1187909, 2 active tasks · TASK-5437114 LOAD NEW not started (no startTime) · TASK-5090739 RECEIVE IN_PROGRESS open since 10/21 1:21:14p PT · ANOMALY: TASK-5090739 RECEIVE is still IN_PROGRESS and has been open since 2025-10-21 (daira gonzalez) - stale task kept in the counts",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5436946"],
    duration: "39m occupied (entry ET-1187810 \"Dock Checkin\" event) · dock OCCUPIED, space OCCUPIED, entry ET-1187810, 1 active task · TASK-5436946 LOAD IN_PROGRESS open since 12/2 6:14:43p PT",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5436871"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry none, 1 active task · TASK-5436871 LOAD IN_PROGRESS open since 12/2 3:27:43p PT · ANOMALY: Rack space reads OCCUPIED while the dock reads AVAILABLE; its LOAD task TASK-5436871 is IN_PROGRESS and already carries endTime 12/2 6:51:47p PT",
    anomaly: true,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS) / ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5437115", "TASK-5435767"],
    duration: "8m occupied (entry ET-1187910 \"Dock Checkin\" event) · dock OCCUPIED, space OCCUPIED, entry ET-1187910, 2 active tasks · TASK-5437115 LOAD IN_PROGRESS open since 12/2 6:52:45p PT · TASK-5435767 LOAD IN_PROGRESS open since 12/1 6:47:32p PT",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry none, 0 active tasks · ANOMALY: Space reads OCCUPIED while the dock reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK56",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry none, 0 active tasks · ANOMALY: Space reads OCCUPIED while the dock reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK57",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry none, 0 active tasks · ANOMALY: Space reads OCCUPIED while the dock reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK58",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry none, 0 active tasks · ANOMALY: Space reads OCCUPIED while the dock reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK59",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5435726"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 1 active task · TASK-5435726 RECEIVE IN_PROGRESS open since 12/2 3:29:28p PT",
    anomaly: false,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450 (KARAKA, LLC)",
    taskIds: ["TASK-5436494"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 1 active task · TASK-5436494 RECEIVE IN_PROGRESS open since 12/2 11:23:35a PT",
    anomaly: false,
  },
  {
    door: "DOCK61",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "8.5h occupied (entry ET-1187188 \"Dock Checkin\" event) · dock OCCUPIED, space EMPTY, entry ET-1187188, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "6.8d occupied (entry ET-1186144 \"Dock Checkin\" event) · dock OCCUPIED, space EMPTY, entry ET-1186144, 0 active tasks · ANOMALY: Entry ticket on this door belongs to another door (207774 is recorded against DOCK61) and that ticket status reads Reject",
    anomaly: true,
  },
  {
    door: "DOCK63",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry none, 0 active tasks · ANOMALY: Space reads OCCUPIED while the dock reads AVAILABLE",
    anomaly: true,
  },
  {
    door: "DOCK64",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5431033"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 1 active task · TASK-5431033 RECEIVE IN_PROGRESS open since 11/25 5:52:58p PT",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Available",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450 (KARAKA, LLC)",
    taskIds: ["TASK-5429183"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 1 active task · TASK-5429183 RECEIVE IN_PROGRESS open since 11/25 6:20:56a PT",
    anomaly: false,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK67",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Available",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5381972"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 1 active task · TASK-5381972 RECEIVE NEW not started (no startTime)",
    anomaly: false,
  },
  {
    door: "DOCK70",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK71",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "2.1d occupied (entry ET-1186833 \"Dock Checkin\" event) · dock OCCUPIED, space EMPTY, entry ET-1186833, 0 active tasks · ANOMALY: Entry ticket on this door belongs to another door (207774 is recorded against DOCK61)",
    anomaly: true,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry none, 0 active tasks",
    anomaly: false,
  },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = dockStatus OCCUPIED + entry-linked currentEntryId, snapshot 2026-12-02 18:54 PST.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: "6/23",
    numerator: 6,
    denominator: 23,
    percentage: 26,
  },
  {
    label: "Doors w/ Active Tasks",
    value: "9",
    numerator: 9,
    denominator: 23,
    percentage: 39,
  },
  {
    label: "Doors Available",
    value: "17",
    numerator: 17,
    denominator: 23,
    percentage: 74,
  },
  {
    label: "Anomalies",
    value: "9",
    numerator: 9,
    denominator: 23,
    percentage: 39,
  },
];

// No door carried dockStatus RESERVED at this snapshot.
export const reservedDoorCount = reserved;

// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-02 18:54 PST / re-read 2026-12-02 18:57–18:59 PT:
//       ARNULFO MUNGUIA (5)
//       DANIELA GONZALEZ (2)
//       Jorge Antonio Franco (1)
//       daira gonzalez (1)
// = 9 GURUNANDA tasks. Names are reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 5 },
  { name: "DANIELA GONZALEZ", taskCount: 2 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 11 tasks (adds julian rios's
// KARAKA receive task on DOCK65 and one KARAKA receive task on DOCK60 for ARNULFO MUNGUIA,
// which is why ARNULFO reads 6 here and 5 in the GURUNANDA scope above).
//       ARNULFO MUNGUIA (6)
//       DANIELA GONZALEZ (2)
//       julian rios (1)
//       Jorge Antonio Franco (1)
//       daira gonzalez (1)
// = 11.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 6 },
  { name: "DANIELA GONZALEZ", taskCount: 2 },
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
  { name: "Rufino Munguia", taskCount: 1 },
];

// Inbound vs outbound mix - FACILITY-WIDE, 2026-12-02 18:54 PST (2026-12-02 PT day):
// 29 inbound (20.9%) : 110 outbound (79.1%) of 139 appointments.
// This is appointment-level and facility-wide by necessity: appointments carry no dock or
// bay field, so no Bay-4-scoped version of this mix exists. Labels stay exactly
// "Outbound"/"Inbound" because OperationalMetrics.tsx keys its colours and percentages off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 110, total: 139 },
  { label: "Inbound", count: 29, total: 139 },
];

// Mix of the 11 ACTIVE Bay-4 tasks (door-scoped, physical):
// 5 LOAD (outbound) + 6 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 5, total: 11 },
  { label: "Inbound", count: 6, total: 11 },
];

// --- Schedule Data (facility-wide, 2026-12-02 PT) ---
// Denominators are the day's APPOINTMENT counts, because the door cannot be joined to an
// appointment any other way (preCheckNo → entry → dock resolves only a handful of 139 rows).
//   % scheduled inbounds received: 5 of 29 = 17.2% STRICT - inbound appointment whose linked
//     receipt is CLOSED or FORCE_CLOSED. Including IN_PROGRESS receipts it is 12 of 29 = 41.4%
//     (separate export below, not the headline).
//   % scheduled outbounds loaded: 81 of 110 = 73.6% - outbound appointment with a linked load
//     at loadStatus SHIPPED (orderViews agree at orderStatus SHIPPED). See DISCLOSED CONFLICTS
//     in the file header for the 20.0% gate-check-out alternative that could not be reproduced.
//   BAY-4-SCOPED RATES ARE NOT COMPUTABLE and are not displayed - see the exports below.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 29 inbound appointments - denominator non-zero
export const outboundScheduleAvailable = true;       // 110 outbound appointments - denominator non-zero
export const scheduledInboundOrders = 29;            // facility-wide INBOUND appointments on the 2026-12-02 PT day
export const scheduledInboundReceived = 5;           // ...whose linked receipt is CLOSED or FORCE_CLOSED
export const scheduledOutboundOrders = 110;          // facility-wide OUTBOUND appointments on the 2026-12-02 PT day
export const scheduledOutboundLoaded = 81;           // ...with a linked load at loadStatus SHIPPED
export const pctScheduledInboundReceived = 17.2;     // 5 of 29, strict
export const pctScheduledOutboundLoaded = 73.6;      // 81 of 110, SHIPPED proxy
export const scheduledInboundReceivedIncludingInProgress = 12;   // 5 closed + 7 IN_PROGRESS
export const pctScheduledInboundReceivedIncludingInProgress = 41.4; // 12 of 29
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo → entry ticket → dockId resolves only a handful of the 139 appointments (6 of 139 measured, 11 of 139 in the reconciliation pull). No Bay-4 percentage is asserted.";

// The reconciliation pull's gate-check-out reading of the same day, kept so the figure is not
// lost. NOT rendered as the dashboard rate: its stated premise (load objects return status=null)
// does not hold on this credential surface, and the gate/entry endpoints answer 404 here.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; could not be reproduced here",
};

// Facility context for the same 2026-12-02 PT day (all customers, same endpoints):
// 35 receipts scheduled, 14 carrying a receivedStartTime; 2,247 orders scheduled, 295 SHIPPED.
export const facilityWideReceiptsCreated = 35;
export const facilityWideReceiptsReceived = 14;
export const facilityWideLoadsCreated = 2247;
export const facilityWideLoadsShipped = 295;

// Appointment-level cross-check for the same day (facility-wide; ISO "T" appointmentTimePeriod
// form - the space-separated form returns 0 rows and /wms-bam/appointment/search is 405 on POST).
// This is the source of the two appointment denominators above, not a substitute for them.
export const appointmentCrossCheck = {
  window: ["2026-12-02 00:00:00", "2026-12-02 23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 139, inbound: 29, outbound: 110 },
  statusBreakdown: {
    NOT_CONFIRMED: 49,
    NEW: 38,
    CHECKED_IN: 49,
    WAITING_FOR_DRIVER: 2,
    PENDING_DISPATCH: 1,
  },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// The one defensible DOOR-SCOPED completion rate: LOAD tasks that STARTED today at Bay-4 docks.
// 15 started; 12 CLOSED, 3 IN_PROGRESS -> 80.0%.
// No inbound counterpart is published: a startTime query returns 199 receive tasks started today
// at Bay-4 docks (145 CLOSED, 41 FORCE_CLOSED, 4 IN_PROGRESS, 9 CANCELLED), so the reconciliation
// pull's "0 of 1" inbound figure could not be reconstructed and is not asserted.
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  load: { startedToday: 15, closed: 12, inProgress: 3, pctClosed: 80.0 },
  receive: { published: false, reason: "no reproducible closed/total pair for the day" },
};

// Closed GURUNANDA tasks at Bay-4 docks, ALL TIME (reconciliation pull):
// 3,219 LOAD + 739 RECEIVE. Consistent as a subset of the facility-wide all-time closed
// totals measured here (GURUNANDA 22,406 LOAD / 3,182 RECEIVE).
export const closedGurunandaAtBay4AllTime = { load: 3219, receive: 739 };

// Named task "Guru live out / in assign to Arnulfo": UNRESOLVED - 0 records.
// No WMS field stores YMS task names and the general-task keyword filter is a server-side
// no-op (identical totalCount 22,406 for the real name, an empty keyword and a nonsense
// string). The stream is NOT mapped onto another task group and no transaction count is shown.
export const namedTaskResolution = {
  taskName: "Guru live out / in assign to Arnulfo",
  resolved: false,
  records: 0,
  bay4Transactions: 0,
  reason: "no WMS field stores YMS task names; the general-task keyword filter is a no-op",
};

// Door occupancy duration: available only where an occupied door has an entry-linked
// "Dock Checkin" event (6 doors at this snapshot). Doors without a linked entry expose
// no occupancy start in WMS, so no duration is asserted for them.
export const doorDurationsAvailable = true;

// All 11 active Bay-4 task records (DOCK50-DOCK72), re-read 2026-12-02 18:57–18:59 PT
// and consistent with the 2026-12-02 18:54 PST counts. 5 LOAD + 6 RECEIVE
// (9 GURUNANDA + 2 KARAKA, LLC). 1 stale anomaly kept in place
// (TASK-5090739, open since 2025-10-21).
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5437115",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5437115 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/2 6:47:41p PT · started 12/2 6:52:45p PT · checked in 12/2 6:52:48p PT · updated 12/2 6:52:48p PT · 3 load(s): LOAD-5045764 (50103076, 50103075) at status LOADING; LOAD-5045729 (50103001, 50103000) at status LOADING; LOAD-5045199 (50102196, DN-3478677) at status LOADING · seal none · entry ET-1187910 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5437114",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5437114 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · PRE_LOAD · task created 12/2 6:42:47p PT · started no startTime · checked in not checked in at dock · updated 12/2 6:42:47p PT · 2 load(s): LOAD-5045731 (50103005, 50103004) at status WINDOW_CHECKIN_DONE; LOAD-5045730 (50103003, 50103002) at status WINDOW_CHECKIN_DONE · seal none · entry ET-1187909 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5436946",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5436946 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/2 2:18:59p PT · started 12/2 6:14:43p PT · checked in 12/2 6:14:50p PT · updated 12/2 6:28:16p PT · 1 load(s): LOAD-5045568 (50103068, DN-3496886) at status LOADING · seal none · entry ET-1187810 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK52",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK52",
  },
  {
    taskId: "TASK-5436871",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5436871 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/2 2:11:05p PT · started 12/2 3:27:43p PT · checked in 12/2 3:27:51p PT · updated 12/2 6:51:51p PT · 1 load(s): LOAD-5045705 (50102877, 50102983) at status LOADED · seal 25010968 · entry ET-1187808 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53 · endTime 12/2 6:51:47p PT while status IN_PROGRESS",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5435767",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435767 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 6:46:30p PT · started 12/1 6:47:32p PT · checked in 12/1 6:47:34p PT · updated 12/1 7:26:29p PT · 1 load(s): LOAD-5045703 (50102879, 50102980) at status LOADED · seal 25010944 · entry ET-1187425 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5436494",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5436494 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · DOCK · task created 12/2 10:55:42a PT · started 12/2 11:23:35a PT · checked in 12/2 11:23:37a PT · updated 12/2 11:24:38a PT · 1 receipt(s): RN-195311 at status IN_PROGRESS · PO POKRK3110 · container CAAU8698113 · reference Diana_LCL_KRUS24 · appointment 12/2 11:00:00a PT · receivedStart 12/2 11:23:35a PT · entry ET-1187671 · customer ORG-585450 (KARAKA, LLC) · door DOCK60",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK60",
  },
  {
    taskId: "TASK-5435726",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435726 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 12/1 4:53:43p PT · started 12/2 3:29:28p PT · checked in not checked in at dock · updated 12/2 3:30:40p PT · 1 receipt(s): RN-5011842 at status IN_PROGRESS · PO FFAU4617204 · container FFAU4617204 · reference S00813147 · appointment 12/1 5:00:00p PT · receivedStart 12/2 3:29:28p PT · entry ET-1187360 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK59",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK59",
  },
  {
    taskId: "TASK-5431033",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 11/25 4:03:22p PT · started 11/25 5:52:58p PT · checked in 11/25 7:21:12p PT · updated 11/25 7:21:12p PT · 1 receipt(s): RN-5011741 at status IN_PROGRESS · PO OOCU5361162 · container OOCU5361162 · reference B00420376 · appointment 11/25 4:00:00p PT · receivedStart 11/25 5:52:58p PT · entry ET-1186078 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5429183",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · DOCK · task created 11/24 9:36:39a PT · started 11/25 6:20:56a PT · checked in 11/25 8:29:41a PT · updated 11/25 11:28:21p PT · 2 receipt(s): RN-195876 at status IN_PROGRESS · PO POBOK0559.unis · container UNKNOWN - LCL · reference 24761549 · appointment 11/23 8:00:00a PT · receivedStart 11/25 6:20:56a PT; RN-195671 at status IN_PROGRESS · PO POBOK0347_unis2 · container UNKNOWN - LCL · reference SPR44841575 · appointment 11/24 10:00:00a PT · receivedStart 11/25 6:20:56a PT · entry ET-1185386 · customer ORG-585450 (KARAKA, LLC) · door DOCK65",
    assignee: "julian rios",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5381972",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · DOCK · task created 9/30 10:46:50a PT · started no startTime · checked in not checked in at dock · updated 9/30 10:48:35a PT · 1 receipt(s): RN-5010583 at status IMPORTED · PO PO9139-2 · container Jpack09242026 · reference none · appointment none · receivedStart none · entry ET-1162686 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK69",
    assignee: "Jorge Antonio Franco",
    door: "DOCK69",
  },
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20 10:38:05p PT · started 10/21 1:21:14p PT · checked in 10/22 10:41:46a PT · updated 10/22 3:25:42p PT · 1 receipt(s): RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · endTime 10/22 10:42:01a PT while status IN_PROGRESS",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
];
