/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72
 *
 * DATA REFRESHED: 12/02 18:40:58 PT (live WISE / WMS-BAM APIs)
 *   Reference stamp 2026-12-02 18:40:58 America/Los_Angeles; the pull completed 18:40:58 PT.
 *   Every value below was re-read live in ONE pass against that reference. The 23 door rows, the
 *   active load/receive task sets, the two schedule denominators, the closed-task sets and the
 *   planned-order count all come from that single pass. Nothing here is carried over from an earlier
 *   snapshot except the all-time assignee baseline, which is explicitly labelled as carried forward.
 *   Live WISE counts drift between passes, so treat this file as a point-in-time snapshot at the
 *   reference above, not a rolling average.
 *
 *   TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Rendering them with another zone conversion shifts them a second time, so the
 *   values below are rendered VERBATIM as PT. Do NOT apply another zone shift.
 *   This pull falls in PST (UTC-8), so durations are measured startTime -> 2026-12-02 18:40:58 PT.
 *
 *   SOURCES USED AT THIS PULL:
 *     - POST /wms-bam/wms-location/search, body {exactlyNames:[DOCK50..DOCK72]}
 *       -> code 0, 23/23 rows (category DOCK, type DOCK, status USABLE on all 23;
 *       dockStatus, spaceStatus, occupiedCustomerIds, entryId, updatedTime).
 *     - POST /wms-bam/outbound/load-task/search-by-paging
 *       statuses [NEW, IN_PROGRESS, EXCEPTION], facility-wide (NO customer filter)
 *       -> totalCount 38, all 38 read in one page; 3 of them sit on a Bay-4 dockName.
 *     - POST /wms-bam/inbound/receive-task/search-by-paging
 *       statuses [NEW, IN_PROGRESS, EXCEPTION], facility-wide (NO customer filter)
 *       -> totalCount 84, all 84 read; 6 of them sit on a Bay-4 dockName.
 *     - POST /wms-bam/inbound/receipt/search-by-paging
 *       {customerId: ORG-655875, appointmentTimeFrom "2026-12-02 00:00:00",
 *       appointmentTimeTo "2026-12-02 23:59:59"} -> totalCount 17, all 17 rows read.
 *     - POST /wms-bam/outbound/order/search-by-paging
 *       {customerId: ORG-655875, scheduleDatePeriod ["2026-12-02 00:00:00",
 *       "2026-12-02 23:59:59"]} -> totalCount 55, all 55 rows read.
 *     - POST /wms-bam/outbound/load-task/search-by-paging
 *       statuses [CLOSED, FORCE_CLOSED], endTimeFrom "2026-10-31 00:00:00"
 *       -> totalCount 1442, all 1442 read in ONE page (pageSize 2000). Per-door "last load task
 *       to close here" and the ARNULFO MUNGUIA / GURUNANDA subset for the "Guru live out / in
 *       assign to Arnulfo" stream are measured on this set (customerId ORG-655875 +
 *       assigneeUserId in [89, 1948070158297014318]) -> 156 transactions, 138 of them at Bay-4 doors.
 *       PAGINATION: the whole population is read in a single pageSize 2000 request rather than
 *       paged, so no page can be double-counted or missed.
 *     - POST /wms-bam/appointment/search-by-paging
 *       {appointmentTimePeriod: [ISO "T" form of the 2026-12-02 day window]} -> totalCount
 *       139, all 139 rows read. Used ONLY as a cross-check of the two
 *       schedule percentages; see the appointmentCrossCheck export.
 *     - POST /wms-bam/inbound/receive-task/search-by-paging
 *       statuses [CLOSED, FORCE_CLOSED], endTimePeriod chunks across ["2026-10-01 00:00:00", "2026-12-02 18:40:58"]
 *       -> 302+368+413+308+394+270+128 = 2183 raw rows and 2183 distinct task ids. That set contains every per-door "last receive task to
 *       close here" value below. NOTE: this endpoint still rejects `endTimeFrom` (HTTP 400) and is
 *       read in 7 ten-day `endTimePeriod` chunks instead.
 *     - POST /wms-bam/outbound/order/search-by-paging
 *       {customerId: ORG-655875, status: PLANNED} -> totalCount 294.
 *     - Task-name keyword RE-TESTED at this pull: the load-task `keyword` filter is STILL A
 *       NO-OP. Statuses [CLOSED, FORCE_CLOSED] with no keyword, with "Guru live out / in assign
 *       to Arnulfo", and with a nonsense string all return the identical totalCount 22406, and
 *       all 9 active Bay-4 tasks (load and receive) carry projectId null, so no named task
 *       group called "Guru live out / in assign to Arnulfo" can be resolved from WISE. That
 *       stream is therefore reported as ARNULFO MUNGUIA's task-assignment transactions on the
 *       GURUNANDA live-out/live-in work, and nothing is invented.
 *
 *   IDENTIFIER NOTE: the load-detail strings render `load.id` then `(load.proNo, load.loadNo)`.
 *     Where WISE has renumbered a load so that `loadNo` carries the "DN-xxxxxxxx" value, `proNo`
 *     still carries the 501xxxxx number; the parenthetical keeps rendering both, so the row stays
 *     traceable.
 *
 *   SCOPE NOTE:
 *     The line-level metrics on this dashboard are GURUNANDA-scoped (the customer scope this
 *     dashboard has always published). At this pull 9 active tasks sit on Bay-4 doors across
 *     all customers (6 RECEIVE / 3 LOAD) while the GURUNANDA scope reads 7
 *     (4 RECEIVE / 3 LOAD). The extra 2 are non-GURUNANDA receive tasks:
 *       ORG-585450 DOCK60 TASK-5436494 IN_PROGRESS (ARNULFO MUNGUIA)
 *       ORG-585450 DOCK65 TASK-5429183 IN_PROGRESS (julian rios)
 *     bay4AllCustomerActiveTaskCount / ...ReceiveCount / ...LoadCount export the physical
 *     numbers so the divergence stays explicit. Door status itself is physical (a door is
 *     occupied no matter which customer is on it).
 *
 *   Key state at this pull (2026-12-02 18:40:58 PT):
 *     - DOOR STATUS: occupied 18, reserved 2, available 3 (18+2+3 = 23).
 *       Fully free doors: DOCK60, DOCK68, DOCK72.
 *       Reserved doors: DOCK50, DOCK54 (dockStatus RESERVED; both also read spaceStatus OCCUPIED).
 *       Raw dockStatus: OCCUPIED 14, RESERVED 2, AVAILABLE 7. Raw spaceStatus: OCCUPIED 9, EMPTY 14.
 *       6 door(s) read dock not-OCCUPIED but space OCCUPIED at this pull - DOCK50 RESERVED/OCCUPIED, DOCK54 RESERVED/OCCUPIED, DOCK55 AVAILABLE/OCCUPIED, DOCK56 AVAILABLE/OCCUPIED, DOCK57 AVAILABLE/OCCUPIED, DOCK58 AVAILABLE/OCCUPIED. They are counted Occupied because their space is not empty; the two RESERVED rows are counted Reserved, not Occupied.
 *     - ACTIVE TASKS: 9 tasks across all customers - 6 RECEIVE / 3 LOAD - at
 *       9 distinct doors (DOCK50, DOCK52, DOCK53, DOCK54, DOCK59, DOCK60, DOCK64, DOCK65, DOCK69).
 *       GURUNANDA-scoped: 7 tasks (4 RECEIVE / 3 LOAD) at 7 doors (DOCK50, DOCK52, DOCK53, DOCK54, DOCK59, DOCK64, DOCK69).
 *     - ASSIGNMENTS BY ASSIGNEE (GURUNANDA, the dashboard cards):
 *       ARNULFO MUNGUIA (3): assigneeUserId 89
 *       DANIELA GONZALEZ (2): assigneeUserId 11769
 *       daira gonzalez (1): assigneeUserId 1948070158297014492
 *       Jorge Antonio Franco (1): assigneeUserId 2060441422549078018
 *      = 7.
 *       Names are reproduced exactly as WISE returns them in assigneeUserName; no two assignees are merged.
 *     - ANOMALIES: 1. DOCK50 TASK-5090739 (RECEIVE) carries endTime while status is IN_PROGRESS.
 *       Its endTime already exists, so it is flagged and given no open-ended duration.
 *     - Task "Guru live out / in assign to Arnulfo": 156 CLOSED GURUNANDA load transactions with
 *       endTime from 2026-10-31 00:00:00, 138 at Bay-4 doors, 18 off Bay 4
 *       (DOCK10 4, DOCK4 4, DOCK9 2, DOCK8 2, DOCK7 2, DOCK5 2, DOCK6 1, DOCK45 1).
 *       Bay-4 breakdown: DOCK52 26, DOCK53 21, DOCK51 21, DOCK54 21, DOCK55 12, DOCK50 12, DOCK56 10, DOCK57 8, DOCK60 3, DOCK58 2, DOCK69 1, DOCK59 1.
 *       Per-day counts by endTime (PT date), all 156: 11/2 7, 11/3 6, 11/4 11, 11/5 4, 11/6 8, 11/9 6, 11/10 10, 11/11 4, 11/12 12, 11/13 8, 11/16 7, 11/17 10, 11/18 8, 11/19 9, 11/20 6, 11/23 7, 11/24 10, 11/25 6, 11/30 5, 12/1 5, 12/2 7.
 *       Newest transaction: DOCK55 TASK-5436793, closed 12/2 4:25:24p PT (ARNULFO MUNGUIA).
 *       ARNULFO MUNGUIA currently holds 3 open Bay-4 task(s) (DOCK52 TASK-5436946 IN_PROGRESS; DOCK53 TASK-5436871 IN_PROGRESS; DOCK54 TASK-5435767 IN_PROGRESS; DOCK60 TASK-5436494 IN_PROGRESS).
 *       Stream-definition note: 155 of the 156 carry assigneeUserId 89 and the remaining 1 carry assigneeUserId 1948070158297014318.
 *       The documented [89, 1948070158297014318] definition is kept so the series stays comparable with prior refreshes.
 *     - % scheduled inbounds received (2026-12-02 PT): 3 of 17. 17 GURUNANDA receipts carry an appointmentTime on the
 *       2026-12-02 PT day and 3 of them carry a receivedStartTime -> 17.6%.
 *       Facility-wide context on the same endpoint and window: 35 receipt(s) scheduled, 14 received.
 *     - % scheduled outbounds loaded (2026-12-02 PT): 24 of 55. 55 GURUNANDA orders carry a scheduleDate on the
 *       2026-12-02 PT day (Wednesday) and 24 are at status SHIPPED -> 43.6%. SHIPPED is the "loaded" proxy defined by the
 *       prior refreshes and is kept for comparability; the full status breakdown of that set at this pull is
 *       SHIPPED 24, PLANNED 15, PICKED 13, IMPORTED 1, CANCELLED 1, PARTIAL_SHIPPED 1.
 *       Facility-wide context on the same window: 2,247 order(s) scheduled, 295 at status SHIPPED.
 *     - Inbound/outbound mix: 4 RECEIVE / 3 LOAD of 7 active GURUNANDA tasks
 *       (6 RECEIVE / 3 LOAD of 9 physical tasks across all customers).
 *     - TOTAL DOORS OCCUPIED: 18 of 23 (18 occupied, 2 reserved, 3 available).
 *     - Appointment cross-check (POST /wms-bam/appointment/search-by-paging, appointmentTimePeriod [2026-12-02T00:00:00, 2026-12-02T23:59:59] ISO form): 139 appointment(s) facility-wide (29 INBOUND / 110 OUTBOUND), 49 CHECKED_IN; GURUNANDA 57 (11 INBOUND / 46 OUTBOUND), 16 CHECKED_IN. Appointment-level statuses are terminal-state words (NOT_CONFIRMED / NEW / CHECKED_IN / ...), so they corroborate but do not replace the receipt/order denominators above.
 *     - Planned GURUNANDA orders: live count 294 at this pull.
 *     - Door occupancy duration: available where an active task has a startTime and has not
 *       ended - see the per-door rows below (7 task(s) on 7 door(s)). WMS has no occupancy-start field for task-less doors
 *       or for tasks with no startTime and tasks that already carry an endTime, so no duration is
 *       asserted for those (2 of the 9 active tasks).
 *       LONGEST OPEN OCCUPANCY AT THIS PULL: DOCK65 RECEIVE 180h20m (TASK-5429183, started 11/25 6:20:56a PT).
 *
 *   NOTE: the in-yard FULL equipment array and the all-time assignee baseline are outside the
 *   scope of this request and were NOT restated from WISE into this file; the array renders
 *   live from the WMS loader, and the all-time baseline is carried forward unchanged rather
 *   than estimated.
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
// status PLANNED. Live totalCount was 294 at the 2026-12-02 18:40:58 PT pull.
export const plannedGurunandaOrderCount = 294;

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
// DOOR UTILIZATION - DOCK50-DOCK72 (23 doors), live as of 2026-12-02 18:40:58 PT
//
// All 23 rows come from one /wms-bam/wms-location/search call
// (exactlyNames DOCK50..DOCK72); every row is category DOCK, type DOCK,
// status USABLE. Door status rule (unchanged, keeps the dashboard's 3-value
// enum):
//   Reserved  = dockStatus RESERVED (door is held/reserved, so it is not free)
//   Occupied  = dockStatus OCCUPIED OR spaceStatus OCCUPIED (not fully free)
//   Available = dockStatus AVAILABLE AND spaceStatus EMPTY
// Raw field values are preserved per door so the mapping can be re-checked.
// Totals: Occupied 18, Reserved 2, Available 3 = 23.
// Fully free doors: DOCK60, DOCK68, DOCK72.
// Reserved doors: DOCK50, DOCK54.
// Raw tallies at this pull: dockStatus OCCUPIED 14 / RESERVED 2 / AVAILABLE 7; spaceStatus OCCUPIED 9 / EMPTY 14.
// 6 door(s) read dock not-OCCUPIED but space OCCUPIED - DOCK50 RESERVED/OCCUPIED, DOCK54 RESERVED/OCCUPIED, DOCK55 AVAILABLE/OCCUPIED, DOCK56 AVAILABLE/OCCUPIED, DOCK57 AVAILABLE/OCCUPIED, DOCK58 AVAILABLE/OCCUPIED.
//
// BAY 4 ALL-CUSTOMER PHYSICAL TALLY (see SCOPE NOTE in the file header):
// active (NEW / IN_PROGRESS / EXCEPTION) tasks whose dockName is one of these
// 23 doors = 9 (RECEIVE 6, LOAD 3) on 9 doors. 2 of the receive tasks
// belong to KARAKA, LLC (ORG-585450), so the GURUNANDA-only tally is 7
// (RECEIVE 4, LOAD 3) on 7 doors.
// =====================================================================
export const bay4AllCustomerActiveTaskCount = 9;
export const bay4AllCustomerActiveReceiveCount = 6;
export const bay4AllCustomerActiveLoadCount = 3;

export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Reserved",
    assignee: "daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5090739"],
    duration: "On this door: RECEIVE carries endTime 10/22 10:42:01a PT while status is IN_PROGRESS - STALE/anomaly, no open-ended duration asserted · TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20 10:38:05p PT · started 10/21 1:21:14p PT · checked in 10/22 10:41:46a PT · updated 10/22 3:25:42p PT · 1 receipt: RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · endTime 10/22 10:42:01a PT while status IN_PROGRESS · dock RESERVED, space OCCUPIED, occupiedCustomerIds ORG-655875, entry ET-1187701 · row updated 12/2 11:37:29a PT · last load task to close here: 12/2 9:06:23a PT TASK-5436134 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 12:25:48p PT TASK-5426910 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1187810 · row updated 12/2 6:27:52p PT · last load task to close here: 12/2 10:20:19a PT TASK-5435518 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/30 10:22:03a PT TASK-5433811 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5436946"],
    duration: "On this door: LOAD 0h26m since 12/2 6:14:43p PT · TASK-5436946 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/2 2:18:59p PT · started 12/2 6:14:43p PT · checked in 12/2 6:14:50p PT · updated 12/2 6:28:16p PT · 1 load: LOAD-5045568 (50103068, DN-3496886) at status LOADING · seal none · entry ET-1187810 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK52 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1187727 · row updated 12/2 6:28:17p PT · last load task to close here: 12/2 2:51:10p PT TASK-5436685 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 2:30:59p PT TASK-5428115 (Fatima ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5436871"],
    duration: "On this door: LOAD 3h13m since 12/2 3:27:43p PT · TASK-5436871 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/2 2:11:05p PT · started 12/2 3:27:43p PT · checked in 12/2 3:27:51p PT · updated 12/2 6:23:29p PT · 1 load: LOAD-5045705 (50102877, 50102983) at status LOADED · seal 25010968 · entry ET-1187808 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1187808 · row updated 12/2 6:23:31p PT · last load task to close here: 12/2 9:44:24a PT TASK-5435645 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 12:13:04p PT TASK-5429706 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK54",
    status: "Reserved",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5435767"],
    duration: "On this door: LOAD 23h53m since 12/1 6:47:32p PT · TASK-5435767 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 6:46:30p PT · started 12/1 6:47:32p PT · checked in 12/1 6:47:34p PT · updated 12/1 7:26:29p PT · 1 load: LOAD-5045703 (50102879, 50102980) at status LOADED · seal 25010944 · entry ET-1187425 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54 · dock RESERVED, space OCCUPIED, occupiedCustomerIds none, entry ET-1187813 · row updated 12/2 2:16:31p PT · last load task to close here: 11/30 4:37:03p PT TASK-5434451 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 3:19:21p PT TASK-5426702 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1187769 · row updated 12/2 4:25:39p PT · last load task to close here: 12/2 4:25:24p PT TASK-5436793 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 12/1 9:22:08p PT TASK-5435671 (DANIELA GONZALEZ, customer ORG-214099, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1187813 · row updated 12/2 3:21:05p PT · last load task to close here: 12/2 3:20:59p PT TASK-5436939 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/24 9:20:22a PT TASK-5428317 (Fatima ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1187716 · row updated 12/2 2:29:32p PT · last load task to close here: 12/2 2:29:18p PT TASK-5436661 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/30 6:29:17p PT TASK-5431923 (DANIELA GONZALEZ, customer ORG-585450, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1187711 · row updated 12/2 1:41:05p PT · last load task to close here: 12/2 1:40:52p PT TASK-5436649 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/20 12:18:57p PT TASK-5425943 (CANDY MENDEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK59",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5435726"],
    duration: "On this door: RECEIVE 3h12m since 12/2 3:29:28p PT · TASK-5435726 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 12/1 4:53:43p PT · started 12/2 3:29:28p PT · checked in not checked in at dock · updated 12/2 3:30:40p PT · 1 receipt: RN-5011842 at status IN_PROGRESS · PO FFAU4617204 · container FFAU4617204 · reference S00813147 · appointment 12/1 5:00:00p PT · receivedStart 12/2 3:29:28p PT · entry ET-1187360 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK59 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1184953 · row updated 12/1 3:34:41a PT · last load task to close here: 11/16 3:17:16p PT TASK-5422412 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/20 8:09:54a PT TASK-5424859 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK60",
    status: "Available",
    assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450 (KARAKA, LLC)",
    taskIds: ["TASK-5436494"],
    duration: "On this door: RECEIVE 7h17m since 12/2 11:23:35a PT · TASK-5436494 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · DOCK · task created 12/2 10:55:42a PT · started 12/2 11:23:35a PT · checked in 12/2 11:23:37a PT · updated 12/2 11:24:38a PT · 1 receipt: RN-195311 at status IN_PROGRESS · PO POKRK3110 · container CAAU8698113 · reference Diana_LCL_KRUS24 · appointment 12/2 11:00:00a PT · receivedStart 12/2 11:23:35a PT · entry ET-1187671 · customer ORG-585450 (KARAKA, LLC) · door DOCK60 · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1187678 · row updated 12/2 12:42:34p PT · last load task to close here: 12/2 12:42:27p PT TASK-5436518 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 12/1 12:36:13p PT TASK-5434894 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK61",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1187188 · row updated 12/2 10:22:03a PT · last load task to close here: 11/13 10:56:09a PT TASK-5420400 (BARTOLO RAMIREZ, customer ORG-655875, CLOSED) · last receive task to close here: 12/2 10:22:54a PT TASK-5435363 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1187360 · row updated 12/2 3:30:06p PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/25 8:44:36a PT TASK-5429914 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1184657 · row updated 12/1 3:34:41a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/23 10:31:29a PT TASK-5427009 (Fatima ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK64",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5431033"],
    duration: "On this door: RECEIVE 168h48m since 11/25 5:52:58p PT · TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 11/25 4:03:22p PT · started 11/25 5:52:58p PT · checked in 11/25 7:21:12p PT · updated 11/25 7:21:12p PT · 1 receipt: RN-5011741 at status IN_PROGRESS · PO OOCU5361162 · container OOCU5361162 · reference B00420376 · appointment 11/25 4:00:00p PT · receivedStart 11/25 5:52:58p PT · entry ET-1186078 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1186078 · row updated 12/1 3:34:41a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 9:21:52p PT TASK-5429826 (DANIELA GONZALEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Occupied",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450 (KARAKA, LLC)",
    taskIds: ["TASK-5429183"],
    duration: "On this door: RECEIVE 180h20m since 11/25 6:20:56a PT · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · DOCK · task created 11/24 9:36:39a PT · started 11/25 6:20:56a PT · checked in 11/25 8:29:41a PT · updated 11/25 11:28:21p PT · 2 receipts: RN-195876 at status IN_PROGRESS · PO POBOK0559.unis · container UNKNOWN - LCL · reference 24761549 · appointment 11/23 8:00:00a PT · receivedStart 11/25 6:20:56a PT; RN-195671 at status IN_PROGRESS · PO POBOK0347_unis2 · container UNKNOWN - LCL · reference SPR44841575 · appointment 11/24 10:00:00a PT · receivedStart 11/25 6:20:56a PT · entry ET-1185386 · customer ORG-585450 (KARAKA, LLC) · door DOCK65 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1187032 · row updated 12/1 12:03:38p PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 12/1 12:04:34p PT TASK-5434895 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK66",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1184169 · row updated 12/1 2:27:10p PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/23 9:50:02a PT TASK-5425867 (CANDY MENDEZ, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK67",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185393 · row updated 12/1 1:33:02p PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 10:26:12a PT TASK-5429207 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1184494 · row updated 12/1 1:46:05p PT · last load task to close here: 11/20 12:57:47p PT TASK-5426700 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/2 3:06:46p PT TASK-5408610 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Occupied",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5381972"],
    duration: "On this door: RECEIVE not started (no startTime) · TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · DOCK · task created 9/30 10:46:50a PT · started no startTime · checked in not checked in at dock · updated 9/30 10:48:35a PT · 1 receipt: RN-5010583 at status IMPORTED · PO PO9139-2 · container Jpack09242026 · reference none · appointment none · receivedStart none · entry ET-1162686 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK69 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185525 · row updated 12/1 3:34:41a PT · last load task to close here: 11/24 3:02:10p PT TASK-5429574 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/17 7:25:08p PT TASK-5423772 (JESUS ESPINOZA, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK70",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1172826 · row updated 12/1 3:34:41a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 10/21 9:42:23a PT TASK-5399423 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK71",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1182729 · row updated 12/2 6:43:47a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/17 12:58:36p PT TASK-5422515 (CANDY MENDEZ, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK72",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1185321 · row updated 12/1 3:34:40a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 11:49:53a PT TASK-5429045 (CANDY MENDEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: "18/23",
    numerator: 18,
    denominator: 23,
    percentage: 78,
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
    value: "3",
    numerator: 3,
    denominator: 23,
    percentage: 13,
  },
  {
    label: "Anomalies",
    value: "1",
    numerator: 1,
    denominator: 23,
    percentage: 4,
  },
];

// Doors that carried dockStatus RESERVED at this pull: 2 (DOCK50, DOCK54).
export const reservedDoorCount = reserved;

// Bay 4 active task counts by assignee - GURUNANDA scope (the dashboard cards).
// Source: /wms-bam/outbound/load-task/search-by-paging + /wms-bam/inbound/receive-task/search-by-paging
// (facility-wide active pulls, matched on dockName to the 23 Bay-4 docks, 2026-12-02 18:40:58 PT).
// 7 active-status GURUNANDA tasks at Bay-4 doors: 3 LOAD + 4 RECEIVE, at
// 7 distinct doors (DOCK50, DOCK52, DOCK53, DOCK54, DOCK59, DOCK64, DOCK69).
//       ARNULFO MUNGUIA (3): assigneeUserId 89
//       DANIELA GONZALEZ (2): assigneeUserId 11769
//       daira gonzalez (1): assigneeUserId 1948070158297014492
//       Jorge Antonio Franco (1): assigneeUserId 2060441422549078018
// All names/ids are resolved verbatim from the WMS task payloads
// (assigneeUserName / assigneeUserId); no name was normalised or guessed.
// Adding the 2 non-GURUNANDA receive tasks would make the total 9
// (see bay4AllCustomerActiveTaskCount).
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "DANIELA GONZALEZ", taskCount: 2 },
  { name: "daira gonzalez", taskCount: 1 },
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
  { name: "Rufino Munguia", taskCount: 1 },
];

// Mix: 4 RECEIVE + 3 LOAD = 7 active Bay-4 GURUNANDA tasks. The physical
// all-customer mix is 6 RECEIVE + 3 LOAD = 9 (the 2 extra receive tasks are
// KARAKA, LLC: DOCK60 TASK-5436494, DOCK65 TASK-5429183).
export const inboundOutboundMix: MixMetric[] = [
  { label: "Inbound (RECEIVE)", count: 4, total: 7 },
  { label: "Outbound (LOAD)", count: 3, total: 7 },
];

// Active inbound/outbound mix at Bay 4 doors
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 3, total: 7 },
  { label: "Inbound", count: 4, total: 7 },
];

// --- Schedule Data (2026-12-02 18:40:58 PT) ---
// Both percentages use the SAME PT calendar-day window, 2026-12-02 00:00:00 -> 2026-12-02 23:59:59.
// That window is date-granular in WMS: scheduleDate and appointmentTime are STORED as
// date-only values (always T00:00:00), so a day query must span the whole calendar day.
//   % scheduled inbounds received TODAY: 3 of 17 -> 17.6% - 17 GURUNANDA receipts carry an
//   appointmentTime on the 2026-12-02 PT day and 3 of them carry a receivedStartTime.
//   % scheduled outbounds loaded TODAY: 24 of 55 -> 43.6% - 55 GURUNANDA orders carry a
//   scheduleDate on the 2026-12-02 PT day and 24 are at status SHIPPED.
//   Status breakdown of the 55 GURUNANDA orders scheduled for 2026-12-02 PT at this pull:
//   SHIPPED 24, PLANNED 15, PICKED 13, IMPORTED 1, CANCELLED 1, PARTIAL_SHIPPED 1.
//   SHIPPED is the "loaded" proxy defined by the prior refreshes; it is kept for comparability.
//   Facility-wide context on the same window: 35 receipt(s) scheduled, 14 received;
//   2247 order(s) scheduled, 295 SHIPPED.
//   Appointment cross-check (POST /wms-bam/appointment/search-by-paging, appointmentTimePeriod [2026-12-02T00:00:00, 2026-12-02T23:59:59] ISO form): 139 appointment(s) facility-wide (29 INBOUND / 110 OUTBOUND), 49 CHECKED_IN; GURUNANDA 57 (11 INBOUND / 46 OUTBOUND), 16 CHECKED_IN. Appointment-level statuses are terminal-state words (NOT_CONFIRMED / NEW / CHECKED_IN / ...), so they corroborate but do not replace the receipt/order denominators above.
export const scheduleAvailable = true;               // 17 GURUNANDA receipt(s) scheduled - denominator is non-zero
export const outboundScheduleAvailable = true;       // 55 GURUNANDA order(s) scheduled - denominator is non-zero
export const scheduledInboundOrders = 17;              // receipts with appointmentTime on the 2026-12-02 PT day
export const scheduledOutboundOrders = 55;             // orders with scheduleDate on the 2026-12-02 PT day
export const scheduledInboundReceived = 3;            // receipts in that window carrying a receivedStartTime
export const scheduledOutboundLoaded = 24;             // orders in that window at status SHIPPED
export const pctScheduledInboundReceived = 17.6;       // 3 of 17
export const pctScheduledOutboundLoaded = 43.6;        // 24 of 55
// Facility-wide schedule context for the 2026-12-02 PT day, all customers (same two endpoints,
// no customerId filter, same calendar-day window): 35 receipt(s) scheduled, of which 14
// carry a receivedStartTime; 2247 orders scheduled, 295 SHIPPED.
export const facilityWideReceiptsCreated = 35;
export const facilityWideReceiptsReceived = 14;
export const facilityWideLoadsCreated = 2247;
export const facilityWideLoadsShipped = 295;

// Appointment-level cross-check for the same 2026-12-02 PT window (POST /wms-bam/appointment/search-by-paging
// with an ISO-8601 appointmentTimePeriod; the space-separated form returns 0 rows and
// /wms-bam/appointment/search is not a POST route - it answers 405). Read-only corroboration of the
// two schedule percentages above, never a numerator/denominator substitute:
//   facility-wide 139 appointment(s) (29 INBOUND / 110 OUTBOUND), 49 CHECKED_IN;
//   GURUNANDA 57 (11 INBOUND / 46 OUTBOUND), 16 CHECKED_IN.
export const appointmentCrossCheck = {
  window: ["2026-12-02 00:00:00","2026-12-02 23:59:59"],
  facilityWide: { appointments: 139, inbound: 29, outbound: 110, checkedIn: 49 },
  gurunanda: { appointments: 57, inbound: 11, outbound: 46, checkedIn: 16 },
};
// Door occupancy duration: available from task startTime where a task exists on the door,
// has actually started and has not already ended; unavailable for task-less doors and for
// NEW tasks with no startTime (WMS has no occupancy-start field).
// 14 of 23 doors carry no active task at this pull, and of the 9 active tasks
// 2 have no open-ended duration basis (no startTime, or an endTime already set),
// so a duration exists for 7 task(s) on 7 door(s)
// (DOCK52 0h26m (TASK-5436946), DOCK53 3h13m (TASK-5436871), DOCK54 23h53m (TASK-5435767), DOCK59 3h12m (TASK-5435726), DOCK60 7h17m (TASK-5436494), DOCK64 168h48m (TASK-5431033), DOCK65 180h20m (TASK-5429183)), all measured to the 2026-12-02 18:40:58 PT reference.
export const doorDurationsAvailable = true;

// All Bay 4 active task records (DOCK50-DOCK72, 2026-12-02 18:40:58 PT)
// 9 tasks total: 3 LOAD + 6 RECEIVE (7 GURUNANDA + 2 KARAKA, LLC). 1 is a
// data anomaly (TASK-5090739, an OCTOBER 2025 task still open).
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20 10:38:05p PT · started 10/21 1:21:14p PT · checked in 10/22 10:41:46a PT · updated 10/22 3:25:42p PT · 1 receipt: RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · endTime 10/22 10:42:01a PT while status IN_PROGRESS",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5436946",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5436946 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/2 2:18:59p PT · started 12/2 6:14:43p PT · checked in 12/2 6:14:50p PT · updated 12/2 6:28:16p PT · 1 load: LOAD-5045568 (50103068, DN-3496886) at status LOADING · seal none · entry ET-1187810 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK52",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK52",
  },
  {
    taskId: "TASK-5436871",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5436871 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/2 2:11:05p PT · started 12/2 3:27:43p PT · checked in 12/2 3:27:51p PT · updated 12/2 6:23:29p PT · 1 load: LOAD-5045705 (50102877, 50102983) at status LOADED · seal 25010968 · entry ET-1187808 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5435767",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435767 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 6:46:30p PT · started 12/1 6:47:32p PT · checked in 12/1 6:47:34p PT · updated 12/1 7:26:29p PT · 1 load: LOAD-5045703 (50102879, 50102980) at status LOADED · seal 25010944 · entry ET-1187425 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5435726",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435726 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 12/1 4:53:43p PT · started 12/2 3:29:28p PT · checked in not checked in at dock · updated 12/2 3:30:40p PT · 1 receipt: RN-5011842 at status IN_PROGRESS · PO FFAU4617204 · container FFAU4617204 · reference S00813147 · appointment 12/1 5:00:00p PT · receivedStart 12/2 3:29:28p PT · entry ET-1187360 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK59",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK59",
  },
  {
    taskId: "TASK-5436494",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5436494 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · DOCK · task created 12/2 10:55:42a PT · started 12/2 11:23:35a PT · checked in 12/2 11:23:37a PT · updated 12/2 11:24:38a PT · 1 receipt: RN-195311 at status IN_PROGRESS · PO POKRK3110 · container CAAU8698113 · reference Diana_LCL_KRUS24 · appointment 12/2 11:00:00a PT · receivedStart 12/2 11:23:35a PT · entry ET-1187671 · customer ORG-585450 (KARAKA, LLC) · door DOCK60",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK60",
  },
  {
    taskId: "TASK-5431033",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 11/25 4:03:22p PT · started 11/25 5:52:58p PT · checked in 11/25 7:21:12p PT · updated 11/25 7:21:12p PT · 1 receipt: RN-5011741 at status IN_PROGRESS · PO OOCU5361162 · container OOCU5361162 · reference B00420376 · appointment 11/25 4:00:00p PT · receivedStart 11/25 5:52:58p PT · entry ET-1186078 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64",
    assignee: "DANIELA GONZALEZ",
    door: "DOCK64",
  },
  {
    taskId: "TASK-5429183",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · DOCK · task created 11/24 9:36:39a PT · started 11/25 6:20:56a PT · checked in 11/25 8:29:41a PT · updated 11/25 11:28:21p PT · 2 receipts: RN-195876 at status IN_PROGRESS · PO POBOK0559.unis · container UNKNOWN - LCL · reference 24761549 · appointment 11/23 8:00:00a PT · receivedStart 11/25 6:20:56a PT; RN-195671 at status IN_PROGRESS · PO POBOK0347_unis2 · container UNKNOWN - LCL · reference SPR44841575 · appointment 11/24 10:00:00a PT · receivedStart 11/25 6:20:56a PT · entry ET-1185386 · customer ORG-585450 (KARAKA, LLC) · door DOCK65",
    assignee: "julian rios",
    door: "DOCK65",
  },
  {
    taskId: "TASK-5381972",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · DOCK · task created 9/30 10:46:50a PT · started no startTime · checked in not checked in at dock · updated 9/30 10:48:35a PT · 1 receipt: RN-5010583 at status IMPORTED · PO PO9139-2 · container Jpack09242026 · reference none · appointment none · receivedStart none · entry ET-1162686 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK69",
    assignee: "Jorge Antonio Franco",
    door: "DOCK69",
  },
];
