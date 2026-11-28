/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72
 *
 * DATA REFRESHED: 11/28 11:47:19a PT (live WISE / WMS-BAM APIs)
 *   Reference stamp 2026-11-28T11:47:19 America/Los_Angeles = 11/28 11:47:19a PT.
 *   Every value below was re-read live in ONE pass against that reference. The 23 door
 *   rows, the active load/receive task sets, the two schedule denominators, the closed-task
 *   sets and the planned-order count all come from that single pass. Nothing here is carried
 *   over from an earlier snapshot except the all-time assignee baseline, which is explicitly
 *   labelled as carried forward.
 *   Live WISE counts drift between passes, so treat this file as a point-in-time snapshot at
 *   the reference above, not a rolling average.
 *
 *   TIMESTAMP SEMANTICS - re-verified at this pull (same finding as the previous refresh):
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Rendering them with another zone conversion shifts them a second time, so the
 *   values below are rendered VERBATIM as PT. Do NOT apply another zone shift.
 *   Durations are measured from task startTime to the 11/28 11:47:19a PT pull reference.
 *
 *   SOURCES USED AT THIS PULL:
 *     - POST /wms-bam/wms-location/search, body {exactlyNames:[DOCK50..DOCK72]}
 *       -> code 0, 23/23 rows (category DOCK, type DOCK, status USABLE on all 23;
 *       dockStatus, spaceStatus, occupiedCustomerIds, entryId, updatedTime).
 *     - POST /wms-bam/outbound/load-task/search-by-paging
 *       statuses [NEW, IN_PROGRESS, EXCEPTION], facility-wide (NO customer filter)
 *       -> totalCount 40, all 40 read in one page; 4 of them sit on a Bay-4 dockName.
 *     - POST /wms-bam/inbound/receive-task/search-by-paging
 *       statuses [NEW, IN_PROGRESS, EXCEPTION], facility-wide (NO customer filter)
 *       -> totalCount 71, all 71 read; 5 of them sit on a Bay-4 dockName.
 *     - POST /wms-bam/inbound/receipt/search-by-paging
 *       {customerId: ORG-655875, appointmentTimeFrom "2026-11-28 00:00:00",
 *       appointmentTimeTo "2026-11-28 23:59:59"} -> totalCount 0, 0 rows read.
 *     - POST /wms-bam/outbound/order/search-by-paging
 *       {customerId: ORG-655875, scheduleDatePeriod ["2026-11-28 00:00:00",
 *       "2026-11-28 23:59:59"]} -> totalCount 0, 0 rows read.
 *     - POST /wms-bam/outbound/load-task/search-by-paging
 *       statuses [CLOSED, FORCE_CLOSED], endTimeFrom "2026-10-31 00:00:00"
 *       -> totalCount 1256, all 1256 read in ONE page. Per-door "last load task to close here"
 *       and the ARNULFO MUNGUIA / GURUNANDA subset for the "Guru live out / in assign to Arnulfo"
 *       stream are measured on this set (customerId ORG-655875 + assigneeUserId in
 *       [89, 1948070158297014318]) -> 139 transactions, 121 of them at Bay-4 doors.
 *       PAGINATION TRAP (still present): this endpoint ignores the `page` parameter, so paging
 *       at pageSize 500 returns the same first page repeatedly. A single pageSize 2000 request
 *       returns the whole population; concatenating pages double-counts (141) and paging
 *       without de-duplication undercounts. Every count above is from the single-page read.
 *     - POST /wms-bam/inbound/receive-task/search-by-paging
 *       statuses [CLOSED, FORCE_CLOSED], endTimePeriod ["2026-10-01 00:00:00", "2026-11-28 11:47:19"]
 *       -> totalCount 2058, all 2058 read, which contains every per-door
 *       "last receive task to close here" value below. NOTE: this endpoint rejects
 *       `endTimeFrom` (HTTP 400), so the window above is `endTimePeriod` with a
 *       "YYYY-MM-DD HH:mm:ss" value - not the "M/D/YYYY h:mm:ssa" display format.
 *     - POST /wms-bam/outbound/order/search-by-paging
 *       {customerId: ORG-655875, status: PLANNED} -> totalCount 158.
 *     - POST /wms-bam/yard/equipment/search {statuses: ["FULL"], pageSize 2000} -> 1263
 *       facility FULL equipment rows (this endpoint silently caps totalCount at the requested
 *       pageSize, so 2000 is required to see the real population). GURUNANDA TRAILER /
 *       equipmentStatus FULL = 29; GURUNANDA FULL of any equipment type (containers included)
 *       = 85. That KPI renders live from the WMS loader, so the static array below stays empty.
 *     - Task-name keyword RE-TESTED at this pull: the load-task `keyword` filter is STILL A
 *       NO-OP. Statuses [CLOSED, FORCE_CLOSED] with no keyword, with "Guru live out / in assign
 *       to Arnulfo", and with a nonsense string all return the identical totalCount 1256, and
 *       all 9 active Bay-4 tasks carry projectId null, so no named task group called
 *       "Guru live out / in assign to Arnulfo" can be resolved. That stream is therefore
 *       reported as ARNULFO MUNGUIA's task-assignment transactions on the GURUNANDA
 *       live-out/live-in work, and nothing is invented.
 *
 *   IDENTIFIER NOTE: the load-detail strings render order references from
 *     load.orderLines[].orderId, which at this pull is uniformly "DN-xxxxxxxx" across all
 *     728 order references in the active + recently closed load sets. The 8:36a snapshot
 *     rendered a mix of "DN-" and bare numeric ids for the same field, so the change is an
 *     identifier-format change, not a re-keyed or invented order. The load's own proNo and
 *     loadNo are unchanged and still appear first in each parenthetical.
 *
 *   SCOPE NOTE:
 *     The line-level metrics on this dashboard are GURUNANDA-scoped (the customer scope this
 *     dashboard has always published). At this pull 9 active tasks sit on Bay-4 doors across
 *     all customers (5 RECEIVE / 4 LOAD) while the GURUNANDA scope reads 7
 *     (3 RECEIVE / 4 LOAD). The extra 2 are non-GURUNANDA receive tasks:
 *     ORG-585450 DOCK57 TASK-5431923 IN_PROGRESS (DANIEL BELTRAN) and
 *     ORG-585450 DOCK65 TASK-5429183 IN_PROGRESS (julian rios).
 *     bay4AllCustomerActiveTaskCount / ...ReceiveCount / ...LoadCount export the physical
 *     numbers so the divergence stays explicit. Door status itself is physical (a door is
 *     occupied no matter which customer is on it).
 *
 *   Key state at this pull:
 *     - DOOR STATUS: occupied 20, reserved 0, available 3 (20+0+3 = 23).
 *       Fully free doors: DOCK62, DOCK65, DOCK66.
 *       Raw dockStatus: OCCUPIED 19, AVAILABLE 4. Raw spaceStatus: OCCUPIED 10, EMPTY 13.
 *       No door reads RESERVED at this pull.
 *       1 door reads dock AVAILABLE but space OCCUPIED (DOCK57), so it is counted as Occupied
 *       and 20 of 23 are not fully free.
 *       DOCK65 and DOCK66 read dock AVAILABLE / space EMPTY, yet DOCK65 still carries an
 *       IN_PROGRESS receive task. A door can be physically free in WMS and still hold an open
 *       task; that is reported, not reconciled.
 *     - ACTIVE TASKS: 9 tasks across all customers - 5 RECEIVE / 4 LOAD - at
 *       9 distinct doors (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK57, DOCK64, DOCK65, DOCK69).
 *       GURUNANDA-scoped: 7 tasks (3 RECEIVE / 4 LOAD) at 7 doors.
 *       The active task SET is identical to the 8:36a snapshot - the same 9 task ids on the
 *       same 9 doors; only the elapsed durations and update stamps moved.
 *     - ASSIGNMENTS BY ASSIGNEE (GURUNANDA, the dashboard cards):
 *       ARNULFO MUNGUIA 2
 *       daira gonzalez 1
 *       EDUARDO MEJIA 1
 *       DANIEL BELTRAN 1
 *       DANIELA GONZALEZ 1
 *       Jorge Antonio Franco 1
 *      = 7.
 *       Names are reproduced exactly as WISE returns them in assigneeUserName; every count is
 *       a distinct assigneeUserId value and no two assignees are merged.
 *       Per-assignee ids at this pull: ARNULFO MUNGUIA 89 (2), DANIEL BELTRAN 1932077596691410945 (1),
 *       DANIELA GONZALEZ 11769 (1), EDUARDO MEJIA 2029638366082560001 (1),
 *       Jorge Antonio Franco 2060441422549078018 (1), daira gonzalez 1948070158297014492 (1).
 *     - ANOMALIES: 1. DOCK50 TASK-5090739 - the task is from OCTOBER 2025 (created
 *       2025-10-20 10:38:05p PT, started 2025-10-21 1:21:14p PT, checked in 2025-10-22 10:41:46a PT,
 *       endTime 2025-10-22 10:42:01a PT) and it STILL reads IN_PROGRESS more than a year later.
 *       Its endTime already exists, so it is flagged and given no open-ended duration.
 *     - Task "Guru live out / in assign to Arnulfo": 139 CLOSED GURUNANDA load transactions with
 *       endTime from 2026-10-31 00:00:00, 121 at Bay-4 doors, 18 off Bay 4
 *       (DOCK10 4, DOCK4 4, DOCK9 2, DOCK8 2, DOCK7 2, DOCK5 2, DOCK6 1, DOCK45 1).
 *       Bay-4 breakdown: DOCK52 23, DOCK54 20, DOCK53 18, DOCK51 18, DOCK50 11, DOCK55 10,
 *       DOCK56 9, DOCK57 6, DOCK58 2, DOCK60 2, DOCK69 1, DOCK59 1.
 *       The 139 includes both ids in the stream definition; ARNULFO MUNGUIA's own id (89)
 *       accounts for 138 of them and daira gonzalez (1948070158297014318) for the remaining 1.
 *       Per-day counts by endTime (PT date), all 139: 11/02 7, 11/03 6, 11/04 11, 11/05 4,
 *       11/06 8, 11/09 6, 11/10 10, 11/11 4, 11/12 12, 11/13 8, 11/16 7, 11/17 10, 11/18 8,
 *       11/19 9, 11/20 6, 11/23 7, 11/24 10, 11/25 6. NO transaction has closed on 11/26,
 *       11/27 or 11/28, so the newest one is still DOCK54 TASK-5430590, closed
 *       11/25 2:20:30p PT. He currently holds 2 open Bay-4 tasks (DOCK51 TASK-5430698
 *       IN_PROGRESS, DOCK53 TASK-5430988 IN_PROGRESS).
 *     - % scheduled inbounds received (2026-11-28 PT): 0 of 0. NO GURUNANDA receipt carries an
 *       appointmentTime on the 2026-11-28 PT day (totalCount 0), so the denominator is zero and the
 *       metric is NOT COMPUTABLE rather than 0%. Cross-check: 0 GURUNANDA receipts on 11/27
 *       and 0 on 11/29. The facility-wide read for the same window returns 1 receipt and it
 *       does not belong to ORG-655875, so the zero is a real customer-scope result and not a
 *       filter artifact.
 *     - % scheduled outbounds loaded (2026-11-28 PT): 0 of 0. 0 GURUNANDA orders carry a scheduleDate
 *       on the 2026-11-28 PT day (2026-11-28 is a Saturday and there is no GURUNANDA weekend outbound
 *       schedule), so this metric is also NOT COMPUTABLE rather than 0%.
 *       Context on the same endpoint: 11/27 (Fri) 19 orders - PLANNED 13, SHIPPED 3, PICKED 2,
 *       COMMIT_FAILED 1 -> 3 of 19 = 15.8%; 11/29 (Sun) 0. The facility-wide read for
 *       2026-11-28 returns 8 orders (all IMPORTED), none of them GURUNANDA.
 *     - Inbound/outbound mix: 3 RECEIVE / 4 LOAD of 7 active GURUNANDA tasks
 *       (5 RECEIVE / 4 LOAD of 9 physical tasks across all customers).
 *     - Total doors occupied: 20 of 23 (plus 0 reserved, 3 available).
 *     - Planned GURUNANDA orders: live count 158 at this pull.
 *     - Door occupancy duration: available where an active task has a startTime and has not
 *       ended - 7 tasks at this pull (DOCK51 68h29m, DOCK52 68h10m, DOCK53 65h18m, DOCK54 22h01m,
 *       DOCK57 25h34m, DOCK64 65h54m, DOCK65 77h26m), in door order, all measured to the
 *       11/28 11:47:19a PT reference. WMS has no occupancy-start field for task-less doors
 *       (14 of 23) or for the 1 NEW Bay-4 task with no startTime and the 1 stale task that
 *       already carries an endTime, so no duration is asserted for those.
 *
 *   NOTE: the in-yard FULL equipment array and the all-time assignee baseline are outside the
 *   scope of this request and were NOT restated from WISE into this file; the array renders
 *   live from the WMS loader (live value at this pull: 29 GURUNANDA FULL trailers inside a
 *   1263-row facility FULL population), and the all-time baseline is carried forward
 *   unchanged rather than estimated.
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
// status PLANNED. FALLBACK ONLY - the dashboard shows the live loader count when
// it succeeds. Live totalCount was 158 at the 11/28 11:47:19a PT pull.
export const plannedGurunandaOrderCount = 158;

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
// DOOR UTILIZATION - DOCK50-DOCK72 (23 doors), live as of 11/28 11:47:19a PT
//
// All 23 rows come from one /wms-bam/wms-location/search call
// (exactlyNames DOCK50..DOCK72); every row is category DOCK, type DOCK,
// status USABLE. Door status rule (unchanged, keeps the dashboard's 3-value
// enum):
//   Reserved  = dockStatus RESERVED (door is held/reserved, so it is not free)
//   Occupied  = dockStatus OCCUPIED OR spaceStatus OCCUPIED (not fully free)
//   Available = dockStatus AVAILABLE AND spaceStatus EMPTY
// Raw field values are preserved per door so the mapping can be re-checked.
// Totals: Occupied 20, Reserved 0, Available 3 = 23.
// 0 doors read RESERVED at this pull.
// 1 door is dock AVAILABLE but still carries space OCCUPIED (DOCK57), so it counts as Occupied.
// Fully free doors: DOCK62, DOCK65, DOCK66.
// Raw tallies at this pull: dockStatus OCCUPIED 19 / AVAILABLE 4;
// spaceStatus OCCUPIED 10 / EMPTY 13.
//
// BAY 4 ALL-CUSTOMER PHYSICAL TALLY (see SCOPE NOTE in the file header):
// active (NEW / IN_PROGRESS / EXCEPTION) tasks whose dockName is one of these
// 23 doors = 9 (RECEIVE 5, LOAD 4) on 9 doors. 2 of the receive tasks
// belong to KARAKA, LLC (ORG-585450) at DOCK57 and DOCK65, so the
// GURUNANDA-only tally is 7 (RECEIVE 3, LOAD 4) on 7 doors.
// =====================================================================
export const bay4AllCustomerActiveTaskCount = 9;
export const bay4AllCustomerActiveReceiveCount = 5;
export const bay4AllCustomerActiveLoadCount = 4;

export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Occupied",
    assignee: "daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "GURUNANDA, LLC",
    taskIds: ["TASK-5090739"],
    duration: "On this door: RECEIVE ENDED 10/22/2025 10:42:01a PT while status is IN_PROGRESS - STALE/anomaly, no open-ended duration asserted · TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20/2025 10:38:05p PT · started 10/21/2025 1:21:14p PT · checked in 10/22/2025 10:41:46a PT · updated 10/22/2025 3:25:42p PT · 1 receipt: RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20/2025 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds ORG-655875, entry ET-1185958 · row updated 11/28 12:40:49a PT · last load task to close here: 11/25 8:42:36a PT TASK-5429651 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 12:25:48p PT TASK-5426910 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "GURUNANDA, LLC",
    taskIds: ["TASK-5430698"],
    duration: "On this door: LOAD 68h29m since 11/25 3:17:42p PT · TASK-5430698 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 11/25 11:40:37a PT · started 11/25 3:17:42p PT · checked in 11/25 3:17:47p PT · updated 11/25 4:24:10p PT · 9 loads: LOAD-5045462 (50102505, DN-3493773) at status LOADED; LOAD-5045460 (50102502, DN-3494271) at status LOADED; LOAD-5045390 (50102330, DN-3488905) at status LOADED; LOAD-5045385 (50102319, DN-3489440) at status LOADED; LOAD-5045384 (50102317, DN-3489457) at status LOADED; LOAD-5045382 (50102313, DN-3491599) at status LOADED; LOAD-5045379 (50102307, DN-3493377) at status LOADED; LOAD-5045297 (50102232, DN-3488764) at status LOADED; LOAD-5045183 (50102157, DN-3478329) at status LOADED · entry ET-1185940 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK51 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1185940 · row updated 11/28 12:40:39a PT · last load task to close here: 11/24 9:39:28a PT TASK-5428182 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 4:13:23p PT TASK-5427835 (ARNULFO MUNGUIA, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Occupied",
    assignee: "EDUARDO MEJIA (LOAD IN_PROGRESS)",
    customer: "GURUNANDA, LLC",
    taskIds: ["TASK-5430997"],
    duration: "On this door: LOAD 68h10m since 11/25 3:37:04p PT · TASK-5430997 · EDUARDO MEJIA (assigneeUserId 2029638366082560001) · IN_PROGRESS · PRE_LOAD · task created 11/25 3:09:54p PT · started 11/25 3:37:04p PT · checked in 11/25 3:37:06p PT · updated 11/25 10:59:16p PT · 2 loads: LOAD-5045380 (50102309, DN-3492351) at status LOADED; LOAD-5045381 (50102311, DN-3492347) at status LOADED · seal 1304686 · entry ET-1186054 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK52 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186054 · row updated 11/28 12:40:29a PT · last load task to close here: 11/25 10:33:40a PT TASK-5429652 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 2:30:59p PT TASK-5428115 (Fatima Ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "GURUNANDA, LLC",
    taskIds: ["TASK-5430988"],
    duration: "On this door: LOAD 65h18m since 11/25 6:28:56p PT · TASK-5430988 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 11/25 3:02:42p PT · started 11/25 6:28:56p PT · checked in 11/25 6:29:03p PT · updated 11/27 2:28:28p PT · 2 loads: LOAD-5045383 (50102315, DN-3489634) at status LOADING; LOAD-5045386 (50102321, DN-3489185) at status LOADING · entry ET-1186051 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186051 · row updated 11/28 12:40:21a PT · last load task to close here: 11/25 12:30:43p PT TASK-5430599 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 12:13:04p PT TASK-5429706 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "DANIEL BELTRAN (LOAD IN_PROGRESS)",
    customer: "GURUNANDA, LLC",
    taskIds: ["TASK-5432096"],
    duration: "On this door: LOAD 22h01m since 11/27 1:45:39p PT · TASK-5432096 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · PRE_LOAD · task created 11/27 12:29:48p PT · started 11/27 1:45:39p PT · checked in 11/27 1:45:52p PT · updated 11/27 2:22:32p PT · 5 loads: LOAD-5045564 (50102757, DN-3496631) at status LOADED; LOAD-5045565 (50102753, DN-3496259) at status LOADED; LOAD-5045560 (50102750, DN-3496899) at status LOADED; LOAD-5045562 (50102752, DN-3496692) at status LOADED; LOAD-5045199 (50102196, DN-3478677) at status LOADED · seal 1304611 · entry ET-1186329 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186329 · row updated 11/28 12:40:11a PT · last load task to close here: 11/25 2:20:30p PT TASK-5430590 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 3:19:21p PT TASK-5426702 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1185991 · row updated 11/28 12:40:02a PT · last load task to close here: 11/25 1:55:07p PT TASK-5430880 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 12:23:46p PT TASK-5425381 (Fatima Ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186234 · row updated 11/28 12:39:52a PT · last load task to close here: 11/25 2:16:30p PT TASK-5430775 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/24 9:20:22a PT TASK-5428317 (Fatima Ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Occupied",
    assignee: "DANIEL BELTRAN (RECEIVE IN_PROGRESS)",
    customer: "KARAKA, LLC",
    taskIds: ["TASK-5431923"],
    duration: "On this door: RECEIVE 25h34m since 11/27 10:12:26a PT · TASK-5431923 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · DOCK · task created 11/27 10:01:55a PT · started 11/27 10:12:26a PT · checked in 11/27 10:12:37a PT · updated 11/27 10:12:37a PT · 1 receipt: RN-196110 at status IN_PROGRESS · PO POBOK0567 · container UNKNOWN - LCL · reference 24804859 · appointment 11/27 8:00:00a PT · receivedStart 11/27 10:12:26a PT · entry ET-1186258 · customer ORG-585450 (KARAKA, LLC) · door DOCK57 · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1186258 · row updated 11/27 11:28:36a PT · last load task to close here: 11/27 9:53:03a PT TASK-5431717 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 4:39:59p PT TASK-5428293 (DANIELA GONZALEZ, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186234 · row updated 11/27 2:01:24p PT · last load task to close here: 11/27 11:12:27a PT TASK-5431840 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/20 12:18:57p PT TASK-5425943 (CANDY MENDEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK59",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1184953 · row updated 11/28 12:39:40a PT · last load task to close here: 11/16 3:17:16p PT TASK-5422412 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/20 8:09:54a PT TASK-5424859 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK60",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185367 · row updated 11/27 7:42:37a PT · last load task to close here: 11/24 10:06:15a PT TASK-5429135 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 10/23 7:21:53p PT TASK-5402543 (DANIELA GONZALEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK61",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1186112 · row updated 11/27 8:05:04a PT · last load task to close here: 11/13 10:56:09a PT TASK-5420400 (BARTOLO RAMIREZ, customer ORG-655875, CLOSED) · last receive task to close here: 11/27 6:43:41a PT TASK-5431126 (Astrid Aguilar, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1185668 · row updated 11/25 9:56:01a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/25 8:44:36a PT TASK-5429914 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1184657 · row updated 11/28 12:39:31a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/23 10:31:29a PT TASK-5427009 (Fatima Ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK64",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "GURUNANDA, LLC",
    taskIds: ["TASK-5431033"],
    duration: "On this door: RECEIVE 65h54m since 11/25 5:52:58p PT · TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 11/25 4:03:22p PT · started 11/25 5:52:58p PT · checked in 11/25 7:21:12p PT · updated 11/25 7:21:12p PT · 1 receipt: RN-5011741 at status IN_PROGRESS · PO OOCU5361162 · container OOCU5361162 · reference B00420376 · appointment 11/25 4:00:00p PT · receivedStart 11/25 5:52:58p PT · entry ET-1186078 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1186078 · row updated 11/25 8:58:53p PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 9:21:52p PT TASK-5429826 (DANIELA GONZALEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Available",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "KARAKA, LLC",
    taskIds: ["TASK-5429183"],
    duration: "On this door: RECEIVE 77h26m since 11/25 6:20:56a PT · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · DOCK · task created 11/24 9:36:39a PT · started 11/25 6:20:56a PT · checked in 11/25 8:29:41a PT · updated 11/25 11:28:21p PT · 2 receipts: RN-195876 at status IN_PROGRESS · PO POBOK0559.unis · container UNKNOWN - LCL · reference 24761549 · appointment 11/23 8:00:00a PT · receivedStart 11/25 6:20:56a PT; RN-195671 at status IN_PROGRESS · PO POBOK0347_unis2 · container UNKNOWN - LCL · reference SPR44841575 · appointment 11/24 10:00:00a PT · receivedStart 11/25 6:20:56a PT · entry ET-1185386 · customer ORG-585450 (KARAKA, LLC) · door DOCK65 · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1185386 · row updated 11/28 12:47:06a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/10 11:38:02a PT TASK-5413519 (Nanci Viviana Rosas, customer ORG-585450, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK66",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1184169 · row updated 11/28 12:48:21a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/23 9:50:02a PT TASK-5425867 (CANDY MENDEZ, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK67",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185393 · row updated 11/28 12:39:18a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 10:26:12a PT TASK-5429207 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK68",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1184494 · row updated 11/24 8:53:51p PT · last load task to close here: 11/20 12:57:47p PT TASK-5426700 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/2 3:06:46p PT TASK-5408610 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Occupied",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "GURUNANDA, LLC",
    taskIds: ["TASK-5381972"],
    duration: "On this door: RECEIVE not started (no startTime) · TASK-5381972 · Jorge Antonio Franco (assigneeUserId 2060441422549078018) · NEW · DOCK · task created 9/30 10:46:50a PT · started no startTime · checked in not checked in at dock · updated 9/30 10:48:35a PT · 1 receipt: RN-5010583 at status IMPORTED · PO PO9139-2 · container Jpack09242026 · reference none · appointment none · receivedStart none · entry ET-1162686 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK69 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185525 · row updated 11/28 12:39:05a PT · last load task to close here: 11/24 3:02:10p PT TASK-5429574 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/17 7:25:08p PT TASK-5423772 (JESUS ESPINOZA, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK70",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1172826 · row updated 11/28 12:38:48a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 10/21 9:42:23a PT TASK-5399423 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK71",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1182729 · row updated 11/28 12:38:27a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/17 12:58:36p PT TASK-5422515 (CANDY MENDEZ, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK72",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185321 · row updated 11/28 12:38:06a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 11:49:53a PT TASK-5429045 (CANDY MENDEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;   // 20
const reserved = doors.filter((d) => d.status === "Reserved").length;   // 0
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length; // 9
const anomalyDoors = doors.filter((d) => d.anomaly).length;             // 1
const available = doors.filter((d) => d.status === "Available").length; // 3

export const kpiMetrics: KpiMetric[] = [
  {
    label: "Doors Occupied",
    value: "20/23",
    numerator: 20,
    denominator: 23,
    percentage: 87,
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

// Doors that carried dockStatus RESERVED at this pull: 0. No door was reserved, so
// 20 read Occupied and 20 of 23 are not fully free.
export const reservedDoorCount = reserved;

// Bay 4 active task counts by assignee - GURUNANDA scope (the dashboard cards).
// Source: /wms-bam/outbound/load-task/search-by-paging + /wms-bam/inbound/receive-task/search-by-paging
// (facility-wide active pulls, matched on dockName to the 23 Bay-4 docks, 11/28 11:47:19a PT).
// 7 active-status GURUNANDA tasks at Bay-4 doors: 4 LOAD + 3 RECEIVE, at
// 7 distinct doors (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK64, DOCK69).
//       ARNULFO MUNGUIA (2): assigneeUserId 89
//       DANIEL BELTRAN (1): assigneeUserId 1932077596691410945
//       DANIELA GONZALEZ (1): assigneeUserId 11769
//       EDUARDO MEJIA (1): assigneeUserId 2029638366082560001
//       Jorge Antonio Franco (1): assigneeUserId 2060441422549078018
//       daira gonzalez (1): assigneeUserId 1948070158297014492
// All names/ids are resolved verbatim from the WMS task payloads
// (assigneeUserName / assigneeUserId); no name was normalised or guessed.
// Adding the 2 non-GURUNANDA receive tasks would make the total 9
// (see bay4AllCustomerActiveTaskCount) - both are KARAKA, LLC receive tasks.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 2 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "EDUARDO MEJIA", taskCount: 1 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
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

// Mix: 3 RECEIVE + 4 LOAD = 7 active Bay-4 GURUNANDA tasks. The physical
// all-customer mix is 5 RECEIVE + 4 LOAD = 9 (the 2 extra receive tasks are
// KARAKA, LLC at DOCK57 and DOCK65).
export const inboundOutboundMix: MixMetric[] = [
  { label: "Inbound (RECEIVE)", count: 3, total: 7 },
  { label: "Outbound (LOAD)", count: 4, total: 7 },
];

// Active inbound/outbound mix at Bay 4 doors
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 4, total: 7 },
  { label: "Inbound", count: 3, total: 7 },
];

// --- Schedule Data (11/28 11:47:19a PT) ---
// Both percentages use the SAME PT calendar-day window, 2026-11-28 00:00:00 -> 2026-11-28 23:59:59.
// That window is date-granular in WMS: scheduleDate and appointmentTime are STORED as
// date-only values (always T00:00:00), so a day query must span the whole calendar day.
// An 08:00->07:59 "shift" window returns 0 rows and is NOT used here.
//   % scheduled inbounds received TODAY: 0 GURUNANDA receipts carry an appointmentTime on the
//   2026-11-28 PT day (totalCount 0), so the denominator is zero and the card renders NOT COMPUTABLE
//   rather than 0%. The facility-wide read for the same window returns 1 receipt and it
//   belongs to ORG-214099, not ORG-655875, so the zero is a real customer-scope result.
//   Cross-checked: 0 GURUNANDA receipts on 11/27 PT and 0 on 11/29 PT.
//   % scheduled outbounds loaded TODAY: 0 GURUNANDA orders carry a scheduleDate on the 2026-11-28 PT
//   day (totalCount 0) - 2026-11-28 is a Saturday and there is no GURUNANDA weekend outbound
//   schedule - so this card is NOT COMPUTABLE rather than 0%.
//   Context on the same endpoint: 11/27 (Fri) 19 orders (PLANNED 13, SHIPPED 3, PICKED 2,
//   COMMIT_FAILED 1) -> 3 of 19 = 15.8%; 11/30 (Mon) 130 orders (PICKED 103, PLANNED 22,
//   11/29 (Sun) 0. The facility-wide read for 2026-11-28 returns 8
//   orders (all IMPORTED), none of them GURUNANDA.
//   SHIPPED is the "loaded" proxy defined by the prior refreshes; it is kept for comparability.
export const scheduleAvailable = false;               // 0 GURUNANDA receipts scheduled on 11/28 - denominator is zero
export const outboundScheduleAvailable = false;       // 0 GURUNANDA order(s) scheduled on 11/28 - denominator is zero
export const scheduledInboundOrders = 0;              // receipts with appointmentTime on the 2026-11-28 PT day
export const scheduledOutboundOrders = 0;             // orders with scheduleDate on the 2026-11-28 PT day
export const scheduledInboundReceived = 0;            // receipts in that window carrying a receivedStartTime
export const scheduledOutboundLoaded = 0;             // orders in that window at status SHIPPED
export const pctScheduledInboundReceived = 0.0;       // 0 of 0 - not computable (no receipt scheduled)
export const pctScheduledOutboundLoaded = 0.0;        // 0 of 0 - not computable (no order scheduled)
// Facility-wide schedule context for the 2026-11-28 PT day, all customers (same two endpoints,
// no customerId filter, same calendar-day window): 1 receipt scheduled, of which 0
// carry a receivedStartTime; 8 orders scheduled, all at status IMPORTED (0 SHIPPED).
export const facilityWideReceiptsCreated = 1;
export const facilityWideReceiptsReceived = 0;
export const facilityWideLoadsCreated = 8;
export const facilityWideLoadsShipped = 0;

// Door occupancy duration: available from task startTime where a task exists on the door,
// has actually started and has not already ended; unavailable for task-less doors and for
// NEW tasks with no startTime (WMS has no occupancy-start field).
// 14 of 23 doors carry no active task at this pull and 2 of the 9 active tasks have no
// open-ended duration basis (1 NEW task with no startTime plus the 1 stale task that already
// carries an endTime), so a duration exists for 7 tasks on 7 doors
// (DOCK51 68h29m, DOCK52 68h10m, DOCK53 65h18m, DOCK54 22h01m, DOCK57 25h34m, DOCK64 65h54m, DOCK65 77h26m), all measured to the 11/28 11:47:19a PT reference.
export const doorDurationsAvailable = true;

// All Bay 4 active task records (DOCK50-DOCK72, 11/28 11:47:19a PT)
// 9 tasks total: 4 LOAD + 5 RECEIVE (7 GURUNANDA + 2 KARAKA, LLC). 1 is a
// data anomaly (TASK-5090739, an OCTOBER 2025 task still open). Nothing on the
// "Guru live out / in assign to Arnulfo" stream has closed since 11/25, so the newest closed
// ARNULFO transaction is still DOCK54 TASK-5430590, closed 11/25 2:20:30p PT; per-door Bay-4
// counts and per-day counts are in the file header. He currently holds 2 open Bay-4 tasks
// (DOCK51 TASK-5430698 IN_PROGRESS, DOCK53 TASK-5430988 IN_PROGRESS).
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5432096",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5432096 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · PRE_LOAD · task created 11/27 12:29:48p PT · started 11/27 1:45:39p PT · checked in 11/27 1:45:52p PT · updated 11/27 2:22:32p PT · 5 loads: LOAD-5045564 (50102757, DN-3496631) at status LOADED; LOAD-5045565 (50102753, DN-3496259) at status LOADED; LOAD-5045560 (50102750, DN-3496899) at status LOADED; LOAD-5045562 (50102752, DN-3496692) at status LOADED; LOAD-5045199 (50102196, DN-3478677) at status LOADED · seal 1304611 · entry ET-1186329 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54",
    assignee: "DANIEL BELTRAN",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5430997",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5430997 · EDUARDO MEJIA (assigneeUserId 2029638366082560001) · IN_PROGRESS · PRE_LOAD · task created 11/25 3:09:54p PT · started 11/25 3:37:04p PT · checked in 11/25 3:37:06p PT · updated 11/25 10:59:16p PT · 2 loads: LOAD-5045380 (50102309, DN-3492351) at status LOADED; LOAD-5045381 (50102311, DN-3492347) at status LOADED · seal 1304686 · entry ET-1186054 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK52",
    assignee: "EDUARDO MEJIA",
    door: "DOCK52",
  },
  {
    taskId: "TASK-5430988",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5430988 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 11/25 3:02:42p PT · started 11/25 6:28:56p PT · checked in 11/25 6:29:03p PT · updated 11/27 2:28:28p PT · 2 loads: LOAD-5045383 (50102315, DN-3489634) at status LOADING; LOAD-5045386 (50102321, DN-3489185) at status LOADING · entry ET-1186051 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5430698",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5430698 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 11/25 11:40:37a PT · started 11/25 3:17:42p PT · checked in 11/25 3:17:47p PT · updated 11/25 4:24:10p PT · 9 loads: LOAD-5045462 (50102505, DN-3493773) at status LOADED; LOAD-5045460 (50102502, DN-3494271) at status LOADED; LOAD-5045390 (50102330, DN-3488905) at status LOADED; LOAD-5045385 (50102319, DN-3489440) at status LOADED; LOAD-5045384 (50102317, DN-3489457) at status LOADED; LOAD-5045382 (50102313, DN-3491599) at status LOADED; LOAD-5045379 (50102307, DN-3493377) at status LOADED; LOAD-5045297 (50102232, DN-3488764) at status LOADED; LOAD-5045183 (50102157, DN-3478329) at status LOADED · entry ET-1185940 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK51",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK51",
  },
  {
    taskId: "TASK-5431923",
    dns: "RECEIVE",
    customer: "KARAKA, LLC",
    pieces: "TASK-5431923 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · DOCK · task created 11/27 10:01:55a PT · started 11/27 10:12:26a PT · checked in 11/27 10:12:37a PT · updated 11/27 10:12:37a PT · 1 receipt: RN-196110 at status IN_PROGRESS · PO POBOK0567 · container UNKNOWN - LCL · reference 24804859 · appointment 11/27 8:00:00a PT · receivedStart 11/27 10:12:26a PT · entry ET-1186258 · customer ORG-585450 (KARAKA, LLC) · door DOCK57",
    assignee: "DANIEL BELTRAN",
    door: "DOCK57",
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
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20/2025 10:38:05p PT · started 10/21/2025 1:21:14p PT · checked in 10/22/2025 10:41:46a PT · updated 10/22/2025 3:25:42p PT · 1 receipt: RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20/2025 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
];
