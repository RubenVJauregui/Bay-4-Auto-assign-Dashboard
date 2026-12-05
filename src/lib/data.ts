/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-05 08:32 PST (live WISE/WMS pull; doors DOCK50-DOCK72).
 *   Every figure below was read live from the WMS API on this pull and is reproducible from it.
 *   Nothing here is estimated, extrapolated, or carried over unlabelled. Where this surface cannot
 *   produce a number, the export says so instead of showing a figure - see "NOT COMPUTABLE" and
 *   "WITHDRAWN" below. Today (Saturday) is a near-idle facility day, which is why several rates
 *   are empty: that is a real property of the day, not a data gap. Verified against the two prior
 *   Saturdays and the following Sunday - Sat 2026-11-21 = 0 appointments, Sat 2026-11-28 = 1,
 *   Sun 2026-12-06 = 0 - so a 3-appointment Saturday is the normal pattern.
 *
 * TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with
 *   no offset, and are rendered VERBATIM as PT. Do NOT apply another zone shift.
 *   Occupied durations below are (PT snapshot) - (entry-linked dock check-in), both naive PT.
 *
 * ============================ DEFINITIONS IN FORCE ============================
 *   DOOR OCCUPANCY (the headline "total doors occupied"):
 *     dock-master `dockStatus` = OCCUPIED AND an entry-linked currentEntryId (an `ET-` id).
 *     At 2026-12-05 08:32 PST: 4 of 23 - DOCK53, DOCK55, DOCK56, DOCK64.
 *     This figure MOVES WITHIN MINUTES. It is a snapshot, not a daily total.
 *   DOOR STATUS enum (kept so the existing DoorGrid/KpiCard components need no change):
 *     Occupied  = dockStatus OCCUPIED AND entry-linked currentEntryId present
 *     Reserved  = dockStatus RESERVED                                   (0 at this snapshot)
 *     Available = everything else.
 *     NOTE: `spaceStatus` is returned as null on every row by wms-bam/location/dock/search on
 *     this credential surface, so the space/location-vs-dock mismatch condition that earlier
 *     refreshes flagged is NOT assessable here. No space status is asserted in either direction.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dockName.
 *   APPOINTMENT MIX / RATES: facility-wide. Appointments carry NO dock or bay field, so a
 *     Bay-4-scoped appointment rate is NOT COMPUTABLE (see below) and none is displayed.
 * ============================== VERIFIED LIVE ================================
 *   Read live at 2026-12-05 08:32 PST against WMS:
 *     - Active Bay-4 tasks: 16 = 9 RECEIVE + 7 LOAD, on 12 doors
 *       (DOCK50 2, DOCK51 1, DOCK53 2, DOCK55 1, DOCK56 2, DOCK58 1, DOCK62 1, DOCK63 1, DOCK64 2, DOCK65 1, DOCK67 1, DOCK69 1).
 *     - Customers in scope: GURUNANDA, LLC (ORG-655875) 14 · KARAKA, LLC (ORG-585450) 2 = 16.
 *     - Assignments by assignee (task-record assigneeUserName, one status filter, all customers):
 *       ARNULFO MUNGUIA 6 · DANIELA GONZALEZ 5 · GABINO CARRASCO 2 · Jorge Antonio Franco 1 · daira gonzalez 1 · julian rios 1 = 16.
 *       GURUNANDA-only subset (customerId ORG-655875): ARNULFO MUNGUIA 5 · DANIELA GONZALEZ 5 · GABINO CARRASCO 2 · Jorge Antonio Franco 1 · daira gonzalez 1 = 14.
 *       Names are reproduced exactly as WISE returns them in assigneeUserName; no two are merged.
 *     - Appointments on the 2026-12-05 PT day (facility-wide): 3 = 3 INBOUND + 0 OUTBOUND.
 *       Inbound vs outbound mix = 3 inbound (100.0%) : 0 outbound (0.0%).
 *       Status breakdown: CHECKED_IN 1, NEW 2.
 *     - Planned GURUNANDA orders: 241 at this snapshot.
 *     - In-yard FULL trailers for GURUNANDA: 0 (10 FULL equipment rows facility-wide, none GURUNANDA).
 *
 * ============================ NOT COMPUTABLE =================================
 *  1. % scheduled inbounds received = 0 of 3 = 0.0% STRICT, and it is a real zero, not missing data:
 *     all 3 inbound appointments are booked at 23:30 PT tonight, i.e. still in the future at
 *     snapshot time, and their linked receipts read RN-5011735 IMPORTED, RN-5011736 OPEN, RN-5011733 IMPORTED.
 *     Including IN_PROGRESS receipts: 0 of 3 = 0.0%.
 *  2. % scheduled outbounds loaded: ZERO DENOMINATOR. There are 0 OUTBOUND appointments on
 *     2026-12-05 (facility-wide), so no loaded/scheduled ratio exists. `outboundScheduleAvailable`
 *     is false and no percentage is published. It is NOT reported as 0.0%.
 *  3. Bay-4-scoped appointment rates: not computable - appointments carry no dock/bay field.
 *  4. Door-scoped LOAD completion rate: not computable today - 0 LOAD tasks started on 2026-12-05
 *     facility-wide, so closed/started has no denominator. No inbound counterpart exists either:
 *     the receive-task endpoint ignores every date filter supplied (startTimeFrom / startTimeTo /
 *     startTimePeriod / endTimeFrom / endTimePeriod all return the unfiltered 18,979 total), so
 *     "receive tasks started today" cannot be derived on this surface at all.
 *
 * ================================ WITHDRAWN ==================================
 *   - Assigned Activity transactions for the task named "Guru live out / in assign to Arnulfo":
 *     0 records, still unresolved. Re-tested on this pull: no WMS field stores YMS task names, and
 *     the `keyword` filter is a server-side no-op - the all-time closed GURUNANDA LOAD total is
 *     identically 22,501 for the real task name, for an empty string, and for the nonsense string
 *     "zzzzqqqqxxxxnonsense". The stream is NOT mapped onto another task group and no transaction
 *     count is shown. See `namedTaskResolution`.
 *   - Bay-4-scoped all-time closed task counts could not be re-derived: `dockNames` and `dockIds`
 *     are also no-ops on load-task/search-by-paging (22,501 regardless of filter). The 3,219 / 739
 *     pair is therefore still reconciliation-pull-supplied, is labelled as such, and was NOT
 *     re-verified on this surface. See `closedGurunandaAtBay4AllTime`.
 *   - "22 doors in scope" -> DOCK50-DOCK72 inclusive is 23 doors (TOTAL_DOORS = 23).
 *
 * ============================== KNOWN ANOMALIES ==============================
 *   Kept visible, not excluded from any count:
 *     - DOCK50 TASK-5090739 (RECEIVE, daira gonzalez) started 2025-10-21 1:21:14p PT and is
 *       STILL IN_PROGRESS, carrying an endTime of 2025-10-22 10:42:01a PT - open 409 days.
 *       It stays in the 16-task count and the 9-receive count, and is flagged on its door row.
 *     - DOCK50 TASK-5439683 (LOAD) is IN_PROGRESS and already carries endTime 12/4 11:44:15p PT.
 *     - DOCK56 TASK-5437623 (LOAD) is IN_PROGRESS and already carries endTime 12/4 11:04:50a PT.
 *     - currentEntryId is reported as null on 10 doors and as the empty string on 4 doors;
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
// empty rather than duplicating or estimating the live result. Live check at
// 2026-12-05 08:32 PST: 0 GURUNANDA FULL trailers in yard.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

// Planned Orders context: WMS outbound orders for GURUNANDA (ORG-655875) at
// status PLANNED. 2026-12-05 08:32 PST live pull: 241.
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

// =====================================================================
// DOOR UTILIZATION - DOCK50-DOCK72 (23 doors), snapshot 2026-12-05 08:32 PST
//
// Rows are written from the live dock-master read (dockStatus /
// currentEntryId / active task count). Occupancy rule:
// dockStatus OCCUPIED + entry-linked currentEntryId.
//   Occupied 4 (DOCK53, DOCK55, DOCK56, DOCK64)
//   Reserved 0
//   Available 19
// spaceStatus is null on every dock row on this surface, so no space/location
// mismatch is asserted - see the header note.
// Occupied duration comes from the entry-linked task dock check-in for each occupied
// door: DOCK53 9h 49m (TASK-5439653), DOCK55 8h 48m (TASK-5439685), DOCK56 8h 47m (TASK-5439687), DOCK64 10h 02m (TASK-5439517).
// Doors without a linked entry expose no occupancy start in WMS, so no duration is
// asserted for them.
// Anomalies flagged in place: 2 doors (DOCK50, DOCK56).
//
// BAY 4 ACTIVE TASKS: 16 total = 9 RECEIVE + 7 LOAD on 12 doors
// (DOCK50, DOCK51, DOCK53, DOCK55, DOCK56, DOCK58, DOCK62, DOCK63, DOCK64, DOCK65, DOCK67, DOCK69).
// GURUNANDA (ORG-655875) scope: 14 tasks; KARAKA, LLC (ORG-585450): 2.
// =====================================================================
export const bay4AllCustomerActiveTaskCount = 16;
export const bay4AllCustomerActiveReceiveCount = 9;
export const bay4AllCustomerActiveLoadCount = 7;

export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS) / daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5439683", "TASK-5090739"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 2 active tasks · TASK-5439683 LOAD IN_PROGRESS open since 12/4 11:02:46p PT · TASK-5090739 RECEIVE IN_PROGRESS open since 10/21 1:21:14p PT · ANOMALY: TASK-5090739 RECEIVE still IN_PROGRESS with endTime 10/22 10:42:01a PT (open 409d) · ANOMALY: TASK-5439683 LOAD still IN_PROGRESS with endTime 12/4 11:44:15p PT",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5438076"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 1 active task · TASK-5438076 LOAD IN_PROGRESS open since 12/3 1:28:24p PT",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "GABINO CARRASCO (LOAD IN_PROGRESS) / ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5439653", "TASK-5438161"],
    duration: "9h 49m occupied (entry ET-1189034 \"Dock Checkin\" via TASK-5439653) · dock OCCUPIED, entry ET-1189034, 2 active tasks · TASK-5439653 LOAD IN_PROGRESS open since 12/4 10:42:19p PT · TASK-5438161 LOAD IN_PROGRESS open since 12/3 6:07:27p PT",
    anomaly: false,
  },
  {
    door: "DOCK54",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: "GABINO CARRASCO (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5439685"],
    duration: "8h 48m occupied (entry ET-1189132 \"Dock Checkin\" via TASK-5439685) · dock OCCUPIED, entry ET-1189132, 1 active task · TASK-5439685 LOAD IN_PROGRESS open since 12/4 11:43:05p PT",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS) / ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5439687", "TASK-5437623"],
    duration: "8h 47m occupied (entry ET-1189133 \"Dock Checkin\" via TASK-5439687) · dock OCCUPIED, entry ET-1189133, 2 active tasks · TASK-5439687 LOAD IN_PROGRESS open since 12/4 11:44:34p PT · TASK-5437623 LOAD IN_PROGRESS open since 12/3 9:42:58a PT · ANOMALY: TASK-5437623 LOAD still IN_PROGRESS with endTime 12/4 11:04:50a PT",
    anomaly: true,
  },
  {
    door: "DOCK57",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK58",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (RECEIVE NEW)",
    customer: "ORG-585450 (KARAKA, LLC)",
    taskIds: ["TASK-5438792"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 1 active task · TASK-5438792 RECEIVE NEW not started (no startTime)",
    anomaly: false,
  },
  {
    door: "DOCK59",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK61",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5439665"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 1 active task · TASK-5439665 RECEIVE IN_PROGRESS open since 12/4 6:56:31p PT",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5439519"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 1 active task · TASK-5439519 RECEIVE IN_PROGRESS open since 12/4 6:58:20p PT",
    anomaly: false,
  },
  {
    door: "DOCK64",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS) / DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5439517", "TASK-5431033"],
    duration: "10h 02m occupied (entry ET-1188982 \"Dock Checkin\" via TASK-5439517) · dock OCCUPIED, entry ET-1188982, 2 active tasks · TASK-5439517 RECEIVE IN_PROGRESS open since 12/4 10:29:58p PT · TASK-5431033 RECEIVE IN_PROGRESS open since 11/25 5:52:58p PT",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Available",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450 (KARAKA, LLC)",
    taskIds: ["TASK-5429183"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 1 active task · TASK-5429183 RECEIVE IN_PROGRESS open since 11/25 6:20:56a PT",
    anomaly: false,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK67",
    status: "Available",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5439102"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 1 active task · TASK-5439102 RECEIVE IN_PROGRESS open since 12/4 4:12:16p PT",
    anomaly: false,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Available",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5381972"],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 1 active task · TASK-5381972 RECEIVE NEW not started (no startTime)",
    anomaly: false,
  },
  {
    door: "DOCK70",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK71",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No dock occupancy duration (dock reads AVAILABLE) · dock AVAILABLE, entry none, 0 active tasks",
    anomaly: false,
  },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

// Doors Occupied = dockStatus OCCUPIED + entry-linked currentEntryId, snapshot 2026-12-05 08:32 PST.
export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: "4/23",
    numerator: 4,
    denominator: 23,
    percentage: 17.4,
  },
  {
    label: "Doors w/ Active Tasks",
    value: "12",
    numerator: 12,
    denominator: 23,
    percentage: 52.2,
  },
  {
    label: "Doors Available",
    value: "19",
    numerator: 19,
    denominator: 23,
    percentage: 82.6,
  },
  {
    label: "Anomalies",
    value: "2",
    numerator: 2,
    denominator: 23,
    percentage: 8.7,
  },
];

// No door carried dockStatus RESERVED at this snapshot.
export const reservedDoorCount = reserved;

// Assignments by assignee - GURUNANDA scope (customerId ORG-655875), the scope this
// dashboard has always published for its assignee panel.
// 2026-12-05 08:32 PST live pull:
//       ARNULFO MUNGUIA (5)
//       DANIELA GONZALEZ (5)
//       GABINO CARRASCO (2)
//       Jorge Antonio Franco (1)
//       daira gonzalez (1)
// = 14 GURUNANDA tasks. Names are reproduced exactly as WISE
// returns them in assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 5 },
  { name: "DANIELA GONZALEZ", taskCount: 5 },
  { name: "GABINO CARRASCO", taskCount: 2 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 16 tasks (adds the KARAKA, LLC receive tasks, which is why ARNULFO reads
// 6 here and 5 in the GURUNANDA scope above).
//       ARNULFO MUNGUIA (6)
//       DANIELA GONZALEZ (5)
//       GABINO CARRASCO (2)
//       Jorge Antonio Franco (1)
//       daira gonzalez (1)
//       julian rios (1)
// = 16 total.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 6 },
  { name: "DANIELA GONZALEZ", taskCount: 5 },
  { name: "GABINO CARRASCO", taskCount: 2 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "julian rios", taskCount: 1 },
];

// All-time assignment counts - NOT re-pulled in this refresh (out of scope of the request).
// Carried forward unchanged from the prior baseline rather than estimated.
export const allTimeAssigneeSummaries: AssigneeSummary[] = [
  { name: "Arnulfo Munguia (89)", taskCount: 110 },
  { name: "Daniel Beltran", taskCount: 90 },
  { name: "Caren Cubides", taskCount: 3 },
  { name: "Daniela Gonzalez", taskCount: 1 },
  { name: "Fatima Ponce", taskCount: 1 },
  { name: "Nanci Viviana Rosas", taskCount: 1 },
  { name: "Rufino Munguia", taskCount: 1 },
];

// Inbound vs outbound mix - FACILITY-WIDE, 2026-12-05 PT day (2026-12-05 08:32 PST):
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
// appointment any other way (preCheckNo -> entry -> dock resolves only a handful of rows).
//   % scheduled inbounds received: 0 of 3 = 0.0% STRICT - inbound appointment whose linked
//     receipt is CLOSED or FORCE_CLOSED. Including IN_PROGRESS receipts it is
//     0 of 3 = 0.0% (separate export below, not the headline).
//     A real zero: all 3 inbound appointments are booked 23:30 PT tonight and their linked
//     receipts read RN-5011735 IMPORTED, RN-5011736 OPEN, RN-5011733 IMPORTED.
//   % scheduled outbounds loaded: NOT COMPUTABLE - 0 outbound appointments on the day, so there is
//     no loaded/scheduled ratio. `outboundScheduleAvailable` is false. Do NOT render 0.0%.
//   BAY-4-SCOPED RATES ARE NOT COMPUTABLE and are not displayed - see the exports below.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true;               // 3 inbound appointments - denominator non-zero
export const outboundScheduleAvailable = false;       // 0 outbound appointments - denominator is ZERO
export const scheduledInboundOrders = 3;            // facility-wide INBOUND appointments on the 2026-12-05 PT day
export const scheduledInboundReceived = 0;           // ...whose linked receipt is CLOSED or FORCE_CLOSED
export const scheduledOutboundOrders = 0;          // facility-wide OUTBOUND appointments on the 2026-12-05 PT day
export const scheduledOutboundLoaded = 0;           // not computable - no outbound appointments exist
export const pctScheduledInboundReceived = 0.0;     // 0 of 3, strict
export const pctScheduledOutboundLoaded = 0;        // NOT COMPUTABLE - intentionally not a rate; see outboundScheduleAvailable
export const scheduledInboundReceivedIncludingInProgress = 0;   // 0 closed + 0 IN_PROGRESS
export const pctScheduledInboundReceivedIncludingInProgress = 0.0; // 0 of 3
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of appointments. No Bay-4 percentage is asserted.";
// WARNING: OperationalMetrics.tsx gates BOTH rate panels on the single `scheduleAvailable` prop,
// so wiring that component up as-is would render the outbound panel as 0.0%. The outbound
// denominator is zero and `outboundScheduleAvailable` is false - the panel must key off that
// prop, or stay hidden, before this component is mounted.

// The reconciliation pull's gate-check-out reading for 2026-12-02, kept so the figure is not
// lost. NOT re-derived on this pull and NOT rendered as the dashboard rate.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; not reproducible here",
};

// Facility context for the same 2026-12-05 PT day (all customers, same endpoints):
// 3 receipts linked to the day's appointments, 0 of them carrying a receivedStartTime;
// 0 orders with an appointment on the day (verified: 0 with the appointmentTimePeriod filter
// vs 1,167,484 unfiltered, so the filter is live on this endpoint).
export const facilityWideReceiptsCreated = 3;
export const facilityWideReceiptsReceived = 0;
export const facilityWideLoadsCreated = 0;
export const facilityWideLoadsShipped = 0;

// Appointment-level cross-check for the same day (facility-wide; ISO "T" appointmentTimePeriod
// form - the space-separated form returns 0 rows and /wms-bam/appointment/search is 405 on POST).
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

// Door-scoped completion rate: NOT COMPUTABLE today.
// 0 LOAD tasks started on 2026-12-05 facility-wide (startTimeFrom filter, verified live), so
// closed/started has no denominator. No inbound counterpart exists either: the receive-task
// endpoint ignores every date filter supplied, so "receive tasks started today" is underivable.
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  load: { startedToday: 0, closed: 0, inProgress: 0, pctClosed: null, published: false },
  receive: { published: false, reason: "receive-task endpoint ignores all date filters; started-today is underivable" },
};

// Closed GURUNANDA tasks at Bay-4 docks, ALL TIME - reconciliation-pull supplied, NOT re-derived.
// `dockNames` and `dockIds` are no-ops on load-task/search-by-paging (22,501 regardless of
// filter), so this Bay-4 subset cannot be reproduced from this credential surface.
// Facility-wide all-time closed GURUNANDA totals measured on THIS pull: 22,501 LOAD / 3,198 RECEIVE.
export const closedGurunandaAtBay4AllTime = {
  load: 3219,
  receive: 739,
  rederived: false,
  facilityWideAllTimeClosed: { load: 22501, receive: 3198 },
};

// Named task "Guru live out / in assign to Arnulfo": UNRESOLVED - 0 records.
// No WMS field stores YMS task names and the general-task keyword filter is a server-side
// no-op (identical totalCount 22,501 for the real name, an empty keyword and a nonsense
// string). The stream is NOT mapped onto another task group and no transaction count is shown.
export const namedTaskResolution = {
  taskName: "Guru live out / in assign to Arnulfo",
  resolved: false,
  records: 0,
  bay4Transactions: 0,
  reason: "no WMS field stores YMS task names; the keyword filter is a no-op",
};

// Door occupancy duration: available only where an occupied door has an entry-linked
// dock check-in (4 doors at this snapshot). Doors without a linked entry expose
// no occupancy start in WMS, so no duration is asserted for them.
export const doorDurationsAvailable = true;

// All 16 active Bay-4 task records (DOCK50-DOCK72), read live at 2026-12-05 08:32 PST.
// 7 LOAD + 9 RECEIVE (14 GURUNANDA + 2 KARAKA, LLC). 3 tasks carry an endTime while
// still IN_PROGRESS - flagged in place, not excluded.
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5439687",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439687 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/4 11:00:19p · started 12/4 11:44:34p · checked in 12/4 11:44:40p · updated 12/4 11:44:40p · 1 load(s): LOAD-5046117 (DN-3545435) at status LOADED · seal none · entry ET-1189133 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK56",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK56",
  },
  {
    taskId: "TASK-5439685",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439685 · GABINO CARRASCO (assigneeUserId 3849) · IN_PROGRESS · PRE_LOAD · task created 12/4 10:57:49p · started 12/4 11:43:05p · checked in 12/4 11:43:27p · updated 12/5 12:10:35a · 1 load(s): LOAD-5045767 (DN-3535291) at status LOADED · seal 25010902 · entry ET-1189132 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK55",
    assignee: "GABINO CARRASCO",
    door: "DOCK55",
  },
  {
    taskId: "TASK-5439683",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439683 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/4 10:51:14p · started 12/4 11:02:46p · checked in 12/4 11:02:47p · updated 12/4 11:44:19p · 1 load(s): LOAD-5046118 (DN-3545436) at status LOADED · seal none · entry ET-1189131 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · endTime 12/4 11:44:15p while status IN_PROGRESS",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5439653",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439653 · GABINO CARRASCO (assigneeUserId 3849) · IN_PROGRESS · PRE_LOAD · task created 12/4 5:20:17p · started 12/4 10:42:19p · checked in 12/4 10:42:27p · updated 12/4 10:42:27p · 6 load(s): LOAD-5046212 (DN-3546140) at status LOADED; LOAD-5046152 (DN-3545926) at status LOADING; LOAD-5046151 (DN-3545965) at status LOADED; LOAD-5046150 (DN-3545966) at status LOADED; LOAD-5046068 (DN-3544551) at status LOADING; LOAD-5046026 (DN-3541794) at status LOADED · seal none · entry ET-1189034 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53",
    assignee: "GABINO CARRASCO",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5438161",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5438161 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/3 1:35:44p · started 12/3 6:07:27p · checked in not checked in at dock · updated 12/3 6:45:33p · 1 load(s): LOAD-5045650 (DN-3527683) at status LOADED · seal 25010926 · entry ET-1188195 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5438076",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5438076 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/3 12:21:24p · started 12/3 1:28:24p · checked in 12/3 1:28:39p · updated 12/3 2:58:22p · 1 load(s): LOAD-5045859 (DN-3536648) at status LOADED · seal 1303697 · entry ET-1188147 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK51",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK51",
  },
  {
    taskId: "TASK-5437623",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5437623 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/3 8:14:48a · started 12/3 9:42:58a · checked in 12/3 9:43:01a · updated 12/5 2:12:30a · 1 load(s): LOAD-5045858 (DN-3536595) at status SHIPPED · seal 1303698 · entry ET-1188014 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK56 · endTime 12/4 11:04:50a while status IN_PROGRESS",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK56",
  },
  {
    taskId: "TASK-5439665",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439665 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 12/4 6:48:54p · started 12/4 6:56:31p · checked in 12/4 6:56:33p · updated 12/4 6:56:33p · 1 receipt(s): RN-5011883 at status IN_PROGRESS · PO ZCSU6882971 · container ZCSU6882971 · reference B00422225 · appointment 12/4 1:00:00a · receivedStart 12/4 6:56:31p · seal none · entry ET-1189056 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK62",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK62",
  },
  {
    taskId: "TASK-5439519",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439519 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 12/4 3:22:41p · started 12/4 6:58:20p · checked in 12/4 6:58:22p · updated 12/4 6:58:22p · 1 receipt(s): RN-5011829 at status IN_PROGRESS · PO OOLU9162756 · container OOLU9162756 · reference B00420374 · appointment 12/3 10:00:00p · receivedStart 12/4 6:58:20p · seal none · entry ET-1188984 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK63",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK63",
  },
  {
    taskId: "TASK-5439517",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439517 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 12/4 3:21:00p · started 12/4 10:29:58p · checked in 12/4 10:29:59p · updated 12/4 10:29:59p · 1 receipt(s): RN-5011847 at status IN_PROGRESS · PO FSCU8727166 · container FSCU8727166 · reference B00420373 · appointment 12/2 10:00:00p · receivedStart 12/4 10:29:58p · seal none · entry ET-1188982 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5439102",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5439102 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 12/4 10:47:11a · started 12/4 4:12:16p · checked in 12/4 4:12:51p · updated 12/4 4:12:51p · 1 receipt(s): RN-5011885 at status IN_PROGRESS · PO EITU1936410 · container EITU1936410 · reference S00810525 · appointment 12/2 8:00:00p · receivedStart 12/4 4:12:16p · seal none · entry ET-1188754 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK67",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK67",
  },
  {
    taskId: "TASK-5438792",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5438792 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · DOCK · task created 12/4 8:45:06a · started no startTime · checked in not checked in at dock · updated 12/4 8:53:31a · 1 receipt(s): RN-194357 at status IMPORTED · PO POILO2114 · container CSGU7208785 · reference Diana_YT92 · appointment 12/4 8:00:00a · receivedStart none · seal none · entry ET-1188647 · customer ORG-585450 (KARAKA, LLC) · door DOCK58",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK58",
  },
  {
    taskId: "TASK-5431033",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 11/25 4:03:22p · started 11/25 5:52:58p · checked in 11/25 7:21:12p · updated 11/25 7:21:12p · 1 receipt(s): RN-5011741 at status IN_PROGRESS · PO OOCU5361162 · container OOCU5361162 · reference B00420376 · appointment 11/25 4:00:00p · receivedStart 11/25 5:52:58p · seal none · entry ET-1186078 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5429183",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · DOCK · task created 11/24 9:36:39a · started 11/25 6:20:56a · checked in 11/25 8:29:41a · updated 11/25 11:28:21p · 2 receipt(s): RN-195876 at status IN_PROGRESS · PO POBOK0559.unis · container UNKNOWN - LCL · reference 24761549 · appointment 11/23 8:00:00a · receivedStart 11/25 6:20:56a; RN-195671 at status IN_PROGRESS · PO POBOK0347_unis2 · container UNKNOWN - LCL · reference SPR44841575 · appointment 11/24 10:00:00a · receivedStart 11/25 6:20:56a · seal none · entry ET-1185386 · customer ORG-585450 (KARAKA, LLC) · door DOCK65",
    assignee: "julian rios",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5381972",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · DOCK · task created 9/30 10:46:50a · started no startTime · checked in not checked in at dock · updated 9/30 10:48:35a · 1 receipt(s): RN-5010583 at status IMPORTED · PO PO9139-2 · container Jpack09242026 · reference none · appointment none · receivedStart none · seal none · entry ET-1162686 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK69",
    assignee: "Jorge Antonio Franco",
    door: "DOCK69",
  },
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20 10:38:05p · started 10/21 1:21:14p · checked in 10/22 10:41:46a · updated 10/22 3:25:42p · 1 receipt(s): RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20 10:00:00a · receivedStart none · seal none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · endTime 10/22 10:42:01a while status IN_PROGRESS",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
];
