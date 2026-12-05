/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-05 14:37 PT (2026-12-05T22:37:35.055Z).
 *   Live read-only WISE/WMS pull. No WMS or WISE record was created, changed or deleted.
 *
 * TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with
 *   no offset, and are rendered VERBATIM as PT. Do NOT apply another zone shift.
 *
 * ============================ DEFINITIONS IN FORCE ============================
 *   (Unchanged from the prior snapshot so the refreshed numbers stay comparable.)
 *   DOOR OCCUPANCY (the headline "total doors occupied"):
 *     dock-master `dockStatus` = OCCUPIED AND an entry-linked `entryId` present.
 *     At 2026-12-05 14:37 PT: 15 of 23 - DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK56, DOCK62, DOCK63, DOCK64, DOCK65, DOCK67, DOCK68, DOCK70, DOCK71, DOCK72.
 *     This figure MOVES WITHIN MINUTES. It is a snapshot, not a daily total.
 *     IMPORTANT - what this number is NOT: it is the dock's own status flag, not proof a
 *     trailer is physically at the door. 8 occupied doors still carry
 *     an entry whose last "Dock Checkin" is over 24h old and which never received a "Dock
 *     Checkout" (DOCK51, DOCK52, DOCK54, DOCK65, DOCK68, DOCK70, DOCK71, DOCK72). A stricter
 *     "trailer confirmed at door within 24h" count would be 7 - that stricter rule is NOT the
 *     published definition and is not substituted here.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = dockStatus OCCUPIED AND entry-linked entryId present
 *     Reserved  = dockStatus RESERVED                                   (1 at this snapshot)
 *     Available = everything else, INCLUDING doors whose space status still reads
 *                 OCCUPIED while the dock reads AVAILABLE. Those mismatches are flagged
 *                 with anomaly = true instead of being silently reclassified as occupied
 *                 (DOCK50, DOCK57, DOCK58 at this snapshot).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *     16 active = 9 RECEIVE + 7 LOAD on 12 doors.
 *   APPOINTMENT MIX / RATES: facility-wide. Appointments carry NO dock or bay field, so a
 *     Bay-4-scoped appointment rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the entry's "Dock Checkin" timeline action -> snapshot time.
 * ============================== VERIFIED LIVE ================================
 *   All values below were read at 2026-12-05 14:37 PT from the live WMS endpoints: dock master
 *   (wms-location/search), YMS entry tickets + timeline, outbound load-task and inbound
 *   receive-task search-by-paging, and appointment search-by-paging. Each figure is reproducible
 *   from those endpoints with the definitions stated above.
 *     - Total doors occupied: 15 of 23.
 *     - Active Bay-4 tasks: 16 = 9 RECEIVE + 7 LOAD, on 12 doors.
 *     - Assignments by assignee (all customers): ARNULFO MUNGUIA 6 · DANIELA GONZALEZ 5 · GABINO CARRASCO 2 · daira gonzalez 1 · Jorge Antonio Franco 1 · julian rios 1 = 16.
 *     - GURUNANDA-only subset (ORG-655875 (GURUNANDA, LLC)): ARNULFO MUNGUIA 5 · DANIELA GONZALEZ 5 · GABINO CARRASCO 2 · daira gonzalez 1 · Jorge Antonio Franco 1 = 14.
 *     - Appointments on the 2026-12-05 PT day (facility-wide): 3 = 3 INBOUND + 0 OUTBOUND.
 *       Status breakdown: CHECKED_IN 1, NEW 2.
 *     - % scheduled inbounds received: 0 of 3 = 0.0% (a REAL zero - all 3 inbound
 *       appointments are booked 23:30/23:30/23:30 PT, still ahead of the snapshot, and their linked
 *       receipts read RN-5011735=IMPORTED, RN-5011736=OPEN, RN-5011733=IMPORTED).
 *     - % scheduled outbounds loaded: NOT PUBLISHED - zero scheduled outbound appointments on
 *       the day means a zero denominator. See outboundScheduleAvailable below.
 *     - Planned GURUNANDA orders: 241 at this pull.
 * ============================ NOT COMPUTABLE HERE ============================
 *   Reported rather than substituted:
 *     - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *     - Door-scoped LOAD completion ("tasks started today at Bay-4 docks"): the load-task
 *       `startTimePeriod` filter is a server-side no-op - it returns every one of the 23,480
 *       all-time load tasks regardless of the window, so "started today" cannot be isolated.
 *       The prior snapshot's 12 of 15 figure is NOT carried forward and NOT republished.
 *     - Facility-wide "receipts scheduled / orders shipped today": the receipt
 *       `createdTimePeriod`/`receivedTimePeriod` and order date filters are likewise no-ops
 *       (identical totals 23,279 / 23,279 and 2,468 / 1,682 for any window), so no daily
 *       facility figure is asserted.
 *     - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: the `dockNames`/`dockIds` filters are
 *       no-ops on these endpoints, so a Bay-4 subset cannot be re-derived. The previous
 *       reconciliation-pull figures are marked rederived: false where they survive.
 * ================================ WITHDRAWN ==================================
 *   - "156 / 138 CLOSED GURUNANDA load transactions" for the task named
 *     "Guru live out / in assign to Arnulfo" remains withdrawn: no WMS field stores YMS task
 *     names and the `keyword` filter is a server-side no-op (see namedTaskResolution).
 *   - "Planned orders 293" -> 241.
 *
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count:
 *     - DOCK50 TASK-5439683 (LOAD) is IN_PROGRESS yet already carries endTime 2026-12-04 23:44:15 PT.
 *     - DOCK56 TASK-5437623 (LOAD) is IN_PROGRESS yet already carries endTime 2026-12-04 11:04:50 PT.
 *     - DOCK50 TASK-5090739 (RECEIVE) is IN_PROGRESS yet already carries endTime 2025-10-22 10:42:01 PT.
 *     - DOCK50 TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 13:21:14 PT and is STILL
 *       IN_PROGRESS with an endTime of 2025-10-22 10:42:01 PT. It stays in the counts and is flagged on its door row.
 *     - 3 doors read dock AVAILABLE while the space/rack reads OCCUPIED
 *       (DOCK50, DOCK57, DOCK58). Recorded verbatim, flagged, NOT counted as occupied.
 *     - 8 occupied doors carry an entry with no "Dock Checkout" for over a day
 *       (DOCK51, DOCK52, DOCK54, DOCK65, DOCK68, DOCK70, DOCK71, DOCK72) - stale dock status, reported as-is.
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
  utc: "2026-12-05T22:37:35.055Z",
  localPT: "2026-12-05 14:37 PT",
  dayPT: "2026-12-05",
  source: "live read-only WISE/WMS pull",
} as const;

// The occupancy rule the headline number uses, stated once so it cannot drift.
export const doorOccupancyRule =
  "dockStatus = OCCUPIED AND an entry-linked entryId present; reported as-is and NOT cross-checked against trailer check-in age. Reserved = dockStatus RESERVED. Everything else = Available (space-vs-dock mismatches flagged, not reclassified).";

// --- Section 1 - In-Yard FULL Equipment (TRAILER-only display) ---
// Outside the scope of this refresh: that KPI renders live from the WMS loader
// (loadInYardFullEquipment in src/lib/wms-loader.ts), so the static array stays
// empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

// Planned Orders context: WMS outbound orders for GURUNANDA (ORG-655875) at
// status PLANNED. 2026-12-05 14:37 PT live pull: 241.
export const plannedGurunandaOrderCount = 241;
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
// Occupied 15 · Reserved 1 · Available 7 · Anomalies 3
// Durations come from each occupied door's entry "Dock Checkin" timeline action, measured to
// the 14:37 PT snapshot. Doors reading not-OCCUPIED carry no occupancy duration.
// =====================================================================
export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS) / daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439683", "TASK-5090739"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry ET-1189131, 2 active tasks · TASK-5439683 LOAD IN_PROGRESS · started 2026-12-04 23:02:46 PT · endTime 2026-12-04 23:44:15 PT · TASK-5090739 RECEIVE IN_PROGRESS · started 2025-10-21 13:21:14 PT · endTime 2025-10-22 10:42:01 PT · ANOMALY: dock reads AVAILABLE while the space/rack reads OCCUPIED; not counted as occupied, recorded verbatim",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5438076"],
    duration: "2.0d occupied (entry ET-1188147 \"Dock Checkin\" event 2026-12-03 13:28:39 PT) · dock OCCUPIED, space OCCUPIED, entry ET-1188147, 1 active task · TASK-5438076 LOAD IN_PROGRESS · started 2026-12-03 13:28:24 PT · STALE ENTRY: the linked entry has shown no \"Dock Checkout\" action for 2.0d, so the dock still reads OCCUPIED - the trailer may have departed; dockStatus is reported as-is and not inferred",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "2.3d occupied (entry ET-1188017 \"Dock Checkin\" event 2026-12-03 08:19:01 PT) · dock OCCUPIED, space EMPTY, entry ET-1188017, 0 active tasks · STALE ENTRY: the linked entry has shown no \"Dock Checkout\" action for 2.3d, so the dock still reads OCCUPIED - the trailer may have departed; dockStatus is reported as-is and not inferred",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "GABINO CARRASCO (LOAD IN_PROGRESS) / ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439653", "TASK-5438161"],
    duration: "15h 55m occupied (entry ET-1189034 \"Dock Checkin\" event 2026-12-04 22:42:27 PT) · dock OCCUPIED, space OCCUPIED, entry ET-1189034, 2 active tasks · TASK-5439653 LOAD IN_PROGRESS · started 2026-12-04 22:42:19 PT · TASK-5438161 LOAD IN_PROGRESS · started 2026-12-03 18:07:27 PT",
    anomaly: false,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "2.2d occupied (entry ET-1188080 \"Dock Checkin\" event 2026-12-03 10:04:18 PT) · dock OCCUPIED, space OCCUPIED, entry ET-1188080, 0 active tasks · STALE ENTRY: the linked entry has shown no \"Dock Checkout\" action for 2.2d, so the dock still reads OCCUPIED - the trailer may have departed; dockStatus is reported as-is and not inferred",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: "GABINO CARRASCO (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439685"],
    duration: "14h 54m occupied (entry ET-1189132 \"Dock Checkin\" event 2026-12-04 23:43:27 PT) · dock OCCUPIED, space OCCUPIED, entry ET-1189132, 1 active task · TASK-5439685 LOAD IN_PROGRESS · started 2026-12-04 23:43:05 PT",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS) / ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439687", "TASK-5437623"],
    duration: "14h 52m occupied (entry ET-1189133 \"Dock Checkin\" event 2026-12-04 23:44:40 PT) · dock OCCUPIED, space OCCUPIED, entry ET-1189133, 2 active tasks · TASK-5439687 LOAD IN_PROGRESS · started 2026-12-04 23:44:34 PT · TASK-5437623 LOAD IN_PROGRESS · started 2026-12-03 09:42:58 PT · endTime 2026-12-04 11:04:50 PT",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry ET-1188944, 0 active tasks · ANOMALY: dock reads AVAILABLE while the space/rack reads OCCUPIED; not counted as occupied, recorded verbatim",
    anomaly: true,
  },
  {
    door: "DOCK58",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (RECEIVE NEW)",
    customer: "ORG-585450",
    taskIds: ["TASK-5438792"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space OCCUPIED, entry ET-1189055, 1 active task · TASK-5438792 RECEIVE NEW · no startTime · ANOMALY: dock reads AVAILABLE while the space/rack reads OCCUPIED; not counted as occupied, recorded verbatim",
    anomaly: true,
  },
  {
    door: "DOCK59",
    status: "Reserved",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads RESERVED) · dock RESERVED, space EMPTY, entry ET-1188742, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry ET-1188409, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK61",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry ET-1187188, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439665"],
    duration: "19h 41m occupied (entry ET-1189056 \"Dock Checkin\" event 2026-12-04 18:56:33 PT) · dock OCCUPIED, space EMPTY, entry ET-1189056, 1 active task · TASK-5439665 RECEIVE IN_PROGRESS · started 2026-12-04 18:56:31 PT",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439519"],
    duration: "19h 39m occupied (entry ET-1188984 \"Dock Checkin\" event 2026-12-04 18:58:22 PT) · dock OCCUPIED, space OCCUPIED, entry ET-1188984, 1 active task · TASK-5439519 RECEIVE IN_PROGRESS · started 2026-12-04 18:58:20 PT",
    anomaly: false,
  },
  {
    door: "DOCK64",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS) / DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439517", "TASK-5431033"],
    duration: "16h 7m occupied (entry ET-1188982 \"Dock Checkin\" event 2026-12-04 22:29:59 PT) · dock OCCUPIED, space EMPTY, entry ET-1188982, 2 active tasks · TASK-5439517 RECEIVE IN_PROGRESS · started 2026-12-04 22:29:58 PT · TASK-5431033 RECEIVE IN_PROGRESS · started 2026-11-25 17:52:58 PT",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Occupied",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450",
    taskIds: ["TASK-5429183"],
    duration: "4.1d occupied (entry ET-1187032 \"Dock Checkin\" event 2026-12-01 12:03:38 PT) · dock OCCUPIED, space EMPTY, entry ET-1187032, 1 active task · TASK-5429183 RECEIVE IN_PROGRESS · started 2026-11-25 06:20:56 PT · STALE ENTRY: the linked entry has shown no \"Dock Checkout\" action for 4.1d, so the dock still reads OCCUPIED - the trailer may have departed; dockStatus is reported as-is and not inferred",
    anomaly: false,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry ET-1184169, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK67",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875",
    taskIds: ["TASK-5439102"],
    duration: "22h 24m occupied (entry ET-1188754 \"Dock Checkin\" event 2026-12-04 16:12:51 PT) · dock OCCUPIED, space EMPTY, entry ET-1188754, 1 active task · TASK-5439102 RECEIVE IN_PROGRESS · started 2026-12-04 16:12:16 PT",
    anomaly: false,
  },
  {
    door: "DOCK68",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "15.1d occupied (entry ET-1184494 \"Dock Checkin\" event 2026-11-20 12:07:46 PT) · dock OCCUPIED, space EMPTY, entry ET-1184494, 0 active tasks · STALE ENTRY: the linked entry has shown no \"Dock Checkout\" action for 15.1d, so the dock still reads OCCUPIED - the trailer may have departed; dockStatus is reported as-is and not inferred",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Available",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875",
    taskIds: ["TASK-5381972"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, space EMPTY, entry ET-1188457, 1 active task · TASK-5381972 RECEIVE NEW · no startTime",
    anomaly: false,
  },
  {
    door: "DOCK70",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "45.8d occupied (entry ET-1172826 \"Dock Checkin\" event 2026-10-20 19:20:17 PT) · dock OCCUPIED, space EMPTY, entry ET-1172826, 0 active tasks · STALE ENTRY: the linked entry has shown no \"Dock Checkout\" action for 45.8d, so the dock still reads OCCUPIED - the trailer may have departed; dockStatus is reported as-is and not inferred",
    anomaly: false,
  },
  {
    door: "DOCK71",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "18.9d occupied (entry ET-1182729 \"Dock Checkin\" event 2026-11-16 16:36:13 PT) · dock OCCUPIED, space EMPTY, entry ET-1182729, 0 active tasks · STALE ENTRY: the linked entry has shown no \"Dock Checkout\" action for 18.9d, so the dock still reads OCCUPIED - the trailer may have departed; dockStatus is reported as-is and not inferred",
    anomaly: false,
  },
  {
    door: "DOCK72",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "11.1d occupied (entry ET-1185321 \"Dock Checkin\" event 2026-11-24 10:53:16 PT) · dock OCCUPIED, space EMPTY, entry ET-1185321, 0 active tasks · STALE ENTRY: the linked entry has shown no \"Dock Checkout\" action for 11.1d, so the dock still reads OCCUPIED - the trailer may have departed; dockStatus is reported as-is and not inferred",
    anomaly: false,
  },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = dockStatus OCCUPIED + entry-linked entryId, snapshot 2026-12-05 14:37 PT.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: "15/23",
    numerator: 15,
    denominator: 23,
    percentage: 65,
  },
  {
    label: "Doors w/ Active Tasks",
    value: "12",
    numerator: 12,
    denominator: 23,
    percentage: 52,
  },
  {
    label: "Doors Available",
    value: "7",
    numerator: 7,
    denominator: 23,
    percentage: 30,
  },
  {
    label: "Anomalies",
    value: "3",
    numerator: 3,
    denominator: 23,
    percentage: 13,
  },
];

// 1 door carried dockStatus RESERVED at this snapshot.
export const reservedDoorCount = reserved;

// BAY 4 ACTIVE TASKS: 16 total = 9 RECEIVE + 7 LOAD on 12 doors
// (DOCK50, DOCK51, DOCK53, DOCK55, DOCK56, DOCK58, DOCK62, DOCK63, DOCK64, DOCK65, DOCK67, DOCK69).
// GURUNANDA (ORG-655875) scope: 14 tasks; ORG-585450 (2).
export const bay4AllCustomerActiveTaskCount = 16;
export const bay4AllCustomerActiveReceiveCount = 9;
export const bay4AllCustomerActiveLoadCount = 7;

// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-05 14:37 PT:
//       ARNULFO MUNGUIA (5)
//       DANIELA GONZALEZ (5)
//       GABINO CARRASCO (2)
//       daira gonzalez (1)
//       Jorge Antonio Franco (1)
// = 14 GURUNANDA tasks. Names are reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 5 },
  { name: "DANIELA GONZALEZ", taskCount: 5 },
  { name: "GABINO CARRASCO", taskCount: 2 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 16 tasks.
//       ARNULFO MUNGUIA (6)
//       DANIELA GONZALEZ (5)
//       GABINO CARRASCO (2)
//       daira gonzalez (1)
//       Jorge Antonio Franco (1)
//       julian rios (1)
// = 16.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 6 },
  { name: "DANIELA GONZALEZ", taskCount: 5 },
  { name: "GABINO CARRASCO", taskCount: 2 },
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
  { name: "Rufino Munguia", taskCount: 1 },
];

// Inbound vs outbound mix - FACILITY-WIDE, 2026-12-05 PT:
// 3 inbound (100.0%) : 0 outbound (0.0%) of 3 appointments.
// This is appointment-level and facility-wide by necessity: appointments carry no dock or
// bay field, so no Bay-4-scoped version of this mix exists. Labels stay exactly
// "Outbound"/"Inbound" because OperationalMetrics.tsx keys its colours and percentages off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 0, total: 3 },
  { label: "Inbound", count: 3, total: 3 },
];

// Mix of the 16 ACTIVE Bay-4 tasks (door-scoped, physical):
// 7 LOAD (outbound) + 9 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 7, total: 16 },
  { label: "Inbound", count: 9, total: 16 },
];

// --- Schedule Data (facility-wide, 2026-12-05 PT) ---
// Denominators are the day's APPOINTMENT counts, because the door cannot be joined to an
// appointment any other way (appointments carry no dock field).
//   % scheduled inbounds received: 0 of 3 = 0.0% STRICT - inbound appointment whose linked
//     receipt is CLOSED or FORCE_CLOSED. Including IN_PROGRESS it is 0 of 3 = 0.0%
//     (separate export below, not the headline).
//   % scheduled outbounds loaded: NOT PUBLISHED. There are 0 scheduled OUTBOUND appointments on
//     2026-12-05 PT, so the denominator is ZERO and no rate exists. It is deliberately NOT shown
//     as 0.0%. outboundScheduleAvailable = false.
//   BAY-4-SCOPED RATES ARE NOT COMPUTABLE and are not displayed - see the exports below.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 3 inbound appointments - denominator non-zero
export const outboundScheduleAvailable = false;       // 0 outbound appointments - denominator ZERO
export const scheduledInboundOrders = 3;            // facility-wide INBOUND appointments on the 2026-12-05 PT day
export const scheduledInboundReceived = 0;           // ...whose linked receipt is CLOSED or FORCE_CLOSED
export const scheduledOutboundOrders = 0;          // facility-wide OUTBOUND appointments on the 2026-12-05 PT day
export const scheduledOutboundLoaded = 0;           // no rate published - see outboundScheduleAvailable
export const pctScheduledInboundReceived = 0;     // 0 of 3, strict
export const pctScheduledOutboundLoaded = 0;      // ZERO DENOMINATOR - this 0 is a placeholder gated by outboundScheduleAvailable, not a measured rate
export const scheduledInboundReceivedIncludingInProgress = 0;   // 0 closed + 0 IN_PROGRESS
export const pctScheduledInboundReceivedIncludingInProgress = 0; // 0 of 3
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Guard for any consumer of the outbound rate: when the denominator is zero the rate does
// not exist. OperationalMetrics.tsx currently gates BOTH schedule cards on the single
// `scheduleAvailable` prop, so it must be taught to read outboundScheduleAvailable before
// these cards are ever mounted again.
export const outboundScheduleNotComputableReason =
  "0 scheduled OUTBOUND appointments on 2026-12-05 PT means a zero denominator; no rate is published and 0.0% would be a fabrication.";

// The reconciliation pull's gate-check-out reading of an earlier day, kept so the figure is not
// lost. NOT rendered as the dashboard rate and NOT refreshed by this pull.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; could not be reproduced then and is not refreshed here",
};

// Facility context: NOT REPUBLISHED for 2026-12-05 PT. The receipt createdTimePeriod/receivedTimePeriod
// and order createdTimePeriod/updatedTimePeriod filters are server-side no-ops on this surface
// (identical totals for any window: receipts 23,279 / 23,279; orders 2,468 / 1,682), so no daily
// facility figure is asserted. Set to 0 with rederived: false rather than carrying a stale value.
export const facilityWideReceiptsCreated = 0;
export const facilityWideReceiptsReceived = 0;
export const facilityWideLoadsCreated = 0;
export const facilityWideLoadsShipped = 0;
export const facilityWideContextRederived = false;

// Appointment-level cross-check for the day (facility-wide; ISO "T" appointmentTimePeriod
// form - the space-separated form returns 0 rows).
// This is the source of the two appointment denominators above, not a substitute for them.
export const appointmentCrossCheck = {
  window: ["2026-12-05 00:00:00", "2026-12-05 23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 3, inbound: 3, outbound: 0 },
  statusBreakdown: {
    CHECKED_IN: 1,
    NEW: 2,
  },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion is NOT PUBLISHED for this snapshot. The definition used previously
// ("LOAD tasks that STARTED today at Bay-4 docks") cannot be reproduced: the load-task
// startTimePeriod filter is a server-side no-op and returns all 23,480 all-time rows
// (0 rows with a 2026-12-05 startTime), so "started today" cannot be isolated. The previous
// 12 of 15 figure is not carried forward.
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: false,
  load: { startedToday: null, closed: null, inProgress: null, pctClosed: null },
  receive: { published: false, reason: "no reproducible closed/total pair for the day" },
  reason: "load-task startTimePeriod filter is a server-side no-op (returns all 23,480 all-time rows); tasks started on a given day cannot be isolated",
};

// Closed GURUNANDA tasks at Bay-4 docks, ALL TIME. NOT re-derived by this pull: the
// dockNames/dockIds filters are no-ops on these endpoints, so a Bay-4 subset cannot be
// isolated. Values are the prior reconciliation-pull figures, labelled as such.
export const closedGurunandaAtBay4AllTime = { load: 3219, receive: 739 };
export const closedGurunandaAtBay4Rederived = false;

// Named task "Guru live out / in assign to Arnulfo": UNRESOLVED - 0 records.
// No WMS field stores YMS task names and the keyword filter is a server-side no-op.
// Re-tested at 2026-12-05 14:37 PT: load-task keyword returned the identical totalCount 23480
// for the real name, an empty string and "zzzzqqqqxxxxnonsense"; receive-task keyword returned
// 18981 for both the real name and the nonsense string. The stream is NOT mapped onto another
// task group and no transaction count is shown.
// The nearest REAL, countable thing is reported separately on that door's own evidence:
// Arnulfo's live Bay-4 task holdings = 6 (5 GURUNANDA LOAD + 1 other-customer RECEIVE).
export const namedTaskResolution = {
  taskName: "Guru live out / in assign to Arnulfo",
  resolved: false,
  records: 0,
  bay4Transactions: 0,
  reason: "no WMS field stores YMS task names; the keyword filter is a no-op (identical totals for the real name, an empty string and a nonsense string)",
  keywordProbeAt: "2026-12-05 14:37",
  arnulfoLiveBay4Tasks: 6,
  arnulfoLiveBay4Gurunanda: 5,
};

// Door occupancy duration: available for every door that has an entry-linked
// "Dock Checkin" event (23 of 23 at this snapshot).
export const doorDurationsAvailable = true;

// All 16 active Bay-4 task records (DOCK50-DOCK72), read 2026-12-05 14:37 PT.
// 7 LOAD + 9 RECEIVE (14 GURUNANDA + 2 other customer).
// 3 stale anomalies kept in place (IN_PROGRESS/NEW but already carrying an endTime).
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · RECEIVE · task started 2025-10-21 13:21:14 · endTime 2025-10-22 10:42:01 · checked in 2025-10-22 10:41:46 · updated 2025-10-22 15:25:42 · 1 receipt(s): RN-5002143 · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · ANOMALY: IN_PROGRESS while endTime is already set",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5439683",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439683 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task started 2026-12-04 23:02:46 · endTime 2026-12-04 23:44:15 · checked in 2026-12-04 23:02:47 · updated 2026-12-04 23:44:19 · 1 load(s): LOAD-5046118 · entry ET-1189131 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · ANOMALY: IN_PROGRESS while endTime is already set",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5438076",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5438076 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task started 2026-12-03 13:28:24 · checked in 2026-12-03 13:28:39 · updated 2026-12-03 14:58:22 · 1 load(s): LOAD-5045859 · entry ET-1188147 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK51",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK51",
  },
  {
    taskId: "TASK-5438161",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5438161 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task started 2026-12-03 18:07:27 · not checked in at dock · updated 2026-12-03 18:45:33 · 1 load(s): LOAD-5045650 · entry ET-1188195 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5439653",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439653 · GABINO CARRASCO (assigneeUserId 3849) · IN_PROGRESS · PRE_LOAD · task started 2026-12-04 22:42:19 · checked in 2026-12-04 22:42:27 · updated 2026-12-04 22:42:27 · 6 load(s): LOAD-5046212, LOAD-5046152, LOAD-5046151, LOAD-5046150, LOAD-5046068, LOAD-5046026 · entry ET-1189034 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53",
    assignee: "GABINO CARRASCO",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5439685",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439685 · GABINO CARRASCO (assigneeUserId 3849) · IN_PROGRESS · PRE_LOAD · task started 2026-12-04 23:43:05 · checked in 2026-12-04 23:43:27 · updated 2026-12-05 00:10:35 · 1 load(s): LOAD-5045767 · entry ET-1189132 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK55",
    assignee: "GABINO CARRASCO",
    door: "DOCK55",
  },
  {
    taskId: "TASK-5437623",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5437623 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task started 2026-12-03 09:42:58 · endTime 2026-12-04 11:04:50 · checked in 2026-12-03 09:43:01 · updated 2026-12-05 02:12:30 · 1 load(s): LOAD-5045858 · entry ET-1188014 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK56 · ANOMALY: IN_PROGRESS while endTime is already set",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK56",
  },
  {
    taskId: "TASK-5439687",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439687 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task started 2026-12-04 23:44:34 · checked in 2026-12-04 23:44:40 · updated 2026-12-04 23:44:40 · 1 load(s): LOAD-5046117 · entry ET-1189133 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK56",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK56",
  },
  {
    taskId: "TASK-5438792",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · RECEIVE · task started no startTime · not checked in at dock · updated 2026-12-04 08:53:31 · 1 receipt(s): RN-194357 · entry ET-1188647 · customer ORG-585450 (KARAKA, LLC) · door DOCK58",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK58",
  },
  {
    taskId: "TASK-5439665",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439665 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · task started 2026-12-04 18:56:31 · checked in 2026-12-04 18:56:33 · updated 2026-12-04 18:56:33 · 1 receipt(s): RN-5011883 · entry ET-1189056 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK62",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK62",
  },
  {
    taskId: "TASK-5439519",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439519 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · task started 2026-12-04 18:58:20 · checked in 2026-12-04 18:58:22 · updated 2026-12-04 18:58:22 · 1 receipt(s): RN-5011829 · entry ET-1188984 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK63",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK63",
  },
  {
    taskId: "TASK-5431033",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · task started 2026-11-25 17:52:58 · checked in 2026-11-25 19:21:12 · updated 2026-11-25 19:21:12 · 1 receipt(s): RN-5011741 · entry ET-1186078 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5439517",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439517 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · task started 2026-12-04 22:29:58 · checked in 2026-12-04 22:29:59 · updated 2026-12-04 22:29:59 · 1 receipt(s): RN-5011847 · entry ET-1188982 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5429183",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · RECEIVE · task started 2026-11-25 06:20:56 · checked in 2026-11-25 08:29:41 · updated 2026-11-25 23:28:21 · 2 receipt(s): RN-195876, RN-195671 · entry ET-1185386 · customer ORG-585450 (KARAKA, LLC) · door DOCK65",
    assignee: "julian rios",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5439102",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439102 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · RECEIVE · task started 2026-12-04 16:12:16 · checked in 2026-12-04 16:12:51 · updated 2026-12-04 16:12:51 · 1 receipt(s): RN-5011885 · entry ET-1188754 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK67",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK67",
  },
  {
    taskId: "TASK-5381972",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · RECEIVE · task started no startTime · not checked in at dock · updated 2026-09-30 10:48:35 · 1 receipt(s): RN-5010583 · entry ET-1162686 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK69",
    assignee: "Jorge Antonio Franco",
    door: "DOCK69",
  },
];
