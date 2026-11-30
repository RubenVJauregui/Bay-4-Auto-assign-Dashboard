/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72
 *
 * DATA REFRESHED: 11/30 11:51:29a PT (live WISE / WMS-BAM APIs)
 *   Reference stamp 2026-11-30 11:51:29 America/Los_Angeles; the pull completed 11:51:52a PT.
 *   Every value below was re-read live in ONE pass against that reference. The 23 door rows, the
 *   active load/receive task sets, the two schedule denominators, the closed-task sets and the
 *   planned-order count all come from that single pass. Nothing here is carried over from an earlier
 *   snapshot except the all-time assignee baseline, which is explicitly labelled as carried forward.
 *   Live WISE counts drift between passes - confirmed again at this pull: the same GURUNANDA order set for the
 *   11/30 PT day moved from 132 orders / 5 SHIPPED at 11:47a to 133 / 25 at 11:51a - so treat this file as a
 *   point-in-time snapshot at the reference above, not a rolling average.
 *
 *   TIMESTAMP SEMANTICS - unchanged:
 *   Requests sent WITH the `item-time-zone: America/Los_Angeles` header - which is what
 *   src/lib/wms-loader.ts sends - come back as FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Rendering them with another zone conversion shifts them a second time, so the
 *   values below are rendered VERBATIM as PT. Do NOT apply another zone shift.
 *   This pull falls in PST (UTC-8), so durations are measured startTime -> 2026-11-30 11:51:29 PT.
 *
 *   SOURCES USED AT THIS PULL:
 *     - POST /wms-bam/wms-location/search, body {exactlyNames:[DOCK50..DOCK72]}
 *       -> code 0, 23/23 rows (category DOCK, type DOCK, status USABLE on all 23;
 *       dockStatus, spaceStatus, occupiedCustomerIds, entryId, updatedTime).
 *     - POST /wms-bam/outbound/load-task/search-by-paging
 *       statuses [NEW, IN_PROGRESS, EXCEPTION], facility-wide (NO customer filter)
 *       -> totalCount 57, all 57 read in one page; 6 of them sit on a Bay-4 dockName.
 *     - POST /wms-bam/inbound/receive-task/search-by-paging
 *       statuses [NEW, IN_PROGRESS, EXCEPTION], facility-wide (NO customer filter)
 *       -> totalCount 84, all 84 read; 5 of them sit on a Bay-4 dockName.
 *     - POST /wms-bam/inbound/receipt/search-by-paging
 *       {customerId: ORG-655875, appointmentTimeFrom "2026-11-30 00:00:00",
 *       appointmentTimeTo "2026-11-30 23:59:59"} -> totalCount 5, all 5 rows read.
 *     - POST /wms-bam/outbound/order/search-by-paging
 *       {customerId: ORG-655875, scheduleDatePeriod ["2026-11-30 00:00:00",
 *       "2026-11-30 23:59:59"]} -> totalCount 133, all 133 rows read.
 *     - POST /wms-bam/outbound/load-task/search-by-paging
 *       statuses [CLOSED, FORCE_CLOSED], endTimeFrom "2026-10-31 00:00:00"
 *       -> totalCount 1279, all 1279 read in ONE page (pageSize 2000). Per-door "last load task
 *       to close here" and the ARNULFO MUNGUIA / GURUNANDA subset for the "Guru live out / in
 *       assign to Arnulfo" stream are measured on this set (customerId ORG-655875 +
 *       assigneeUserId in [89, 1948070158297014318]) -> 141 transactions, 123 of them at Bay-4 doors.
 *       PAGINATION TRAP (re-tested at this pull): this endpoint still ignores the `page` parameter - page 2
 *       returned the same first row (TASK-5433873) and the same totalCount. A single pageSize 2000 request returns the
 *       whole population; concatenating pages double-counts.
 *     - POST /wms-bam/inbound/receive-task/search-by-paging
 *       statuses [CLOSED, FORCE_CLOSED], endTimePeriod chunks across ["2026-10-01 00:00:00", "2026-11-30 11:51:29"]
 *       -> 302+368+413+310+394+282 = 2069 raw rows and 2069 distinct task ids, which contains every per-door
 *       "last receive task to close here" value below. NOTE: this endpoint rejects `endTimeFrom` (HTTP 400) and
 *       ALSO ignores `page`, so it is read in the six 10-day `endTimePeriod` chunks above - not by paging.
 *     - POST /wms-bam/outbound/order/search-by-paging
 *       {customerId: ORG-655875, status: PLANNED} -> totalCount 166.
 *     - Task-name keyword RE-TESTED at this pull: the load-task `keyword` filter is STILL A
 *       NO-OP. Statuses [CLOSED, FORCE_CLOSED] with no keyword, with "Guru live out / in assign
 *       to Arnulfo", and with a nonsense string all return the identical totalCount 1279, and
 *       all active Bay-4 load tasks carry projectId null, so no named task group called
 *       "Guru live out / in assign to Arnulfo" can be resolved. That stream is therefore
 *       reported as ARNULFO MUNGUIA's task-assignment transactions on the GURUNANDA
 *       live-out/live-in work, and nothing is invented.
 *
 *   IDENTIFIER NOTE: the load-detail strings render `load.proNo` then
 *     `load.orderLines[].orderId`. Where WISE has renumbered a load so that `loadNo` carries the
 *     "DN-xxxxxxxx" value, `proNo` still carries the 501xxxxx number; the parenthetical keeps
 *     rendering proNo, which is stable.
 *
 *   SCOPE NOTE:
 *     The line-level metrics on this dashboard are GURUNANDA-scoped (the customer scope this
 *     dashboard has always published). At this pull 11 active tasks sit on Bay-4 doors across
 *     all customers (5 RECEIVE / 6 LOAD) while the GURUNANDA scope reads 9
 *     (3 RECEIVE / 6 LOAD). The extra 2 are non-GURUNANDA receive tasks:
 *     ORG-585450 DOCK57 TASK-5431923 IN_PROGRESS (DANIEL BELTRAN)
 *     ORG-585450 DOCK65 TASK-5429183 IN_PROGRESS (julian rios)
 *     bay4AllCustomerActiveTaskCount / ...ReceiveCount / ...LoadCount export the physical
 *     numbers so the divergence stays explicit. Door status itself is physical (a door is
 *     occupied no matter which customer is on it).
 *
 *   Key state at this pull (2026-11-30 11:51:29 PT):
 *     - DOOR STATUS: occupied 18, reserved 1, available 4 (18+1+4 = 23).
 *       Fully free doors: DOCK52, DOCK62, DOCK65, DOCK66.
 *       Raw dockStatus: OCCUPIED 16, RESERVED 1, AVAILABLE 6. Raw spaceStatus: OCCUPIED 9, EMPTY 14.
 *       3 door(s) read dock not-OCCUPIED but space OCCUPIED at this pull - DOCK51 RESERVED/OCCUPIED, DOCK56 AVAILABLE/OCCUPIED, DOCK58 AVAILABLE/OCCUPIED. DOCK51 resolves to Reserved (dockStatus wins); DOCK56 and DOCK58 are counted Occupied because their space is not empty.
 *     - ACTIVE TASKS: 11 tasks across all customers - 5 RECEIVE / 6 LOAD - at
 *       9 distinct doors (DOCK50, DOCK51, DOCK53, DOCK54, DOCK55, DOCK57, DOCK64, DOCK65, DOCK69).
 *       GURUNANDA-scoped: 9 tasks (3 RECEIVE / 6 LOAD) at 8 doors (DOCK50, DOCK51, DOCK53, DOCK54, DOCK55, DOCK57, DOCK64, DOCK69).
 *     - ASSIGNMENTS BY ASSIGNEE (GURUNANDA, the dashboard cards):
 *       ARNULFO MUNGUIA 3
 *       daira gonzalez 1
 *       DANIEL BELTRAN 1
 *       DANIELA GONZALEZ 1
 *       Gonzalo Rangel 1
 *       Jorge Antonio Franco 1
 *       SILVANO SERTORIO HERNANDEZ 1
 *      = 9.
 *       Names are reproduced exactly as WISE returns them in assigneeUserName; no two assignees are merged.
 *       Per-assignee ids at this pull: Gonzalo Rangel 2000828853478170980, ARNULFO MUNGUIA 89, SILVANO SERTORIO HERNANDEZ 1932554285585764354, DANIEL BELTRAN 1932077596691410945, DANIELA GONZALEZ 11769, Jorge Antonio Franco 2060441422549078018, daira gonzalez 1948070158297014492.
 *     - ANOMALIES: 1. DOCK50 TASK-5090739 (RECEIVE) was created 10/20/2025 10:38:05p PT, started 10/21/2025 1:21:14p PT, carries endTime 10/22/2025 10:42:01a PT and STILL reads IN_PROGRESS. Its endTime already exists, so it is flagged and given no open-ended duration.
 *     - Task "Guru live out / in assign to Arnulfo": 141 CLOSED GURUNANDA load transactions with
 *       endTime from 2026-10-31 00:00:00, 123 at Bay-4 doors, 18 off Bay 4
 *       (DOCK10 4, DOCK4 4, DOCK9 2, DOCK8 2, DOCK7 2, DOCK5 2, DOCK6 1, DOCK45 1).
 *       Bay-4 breakdown: DOCK52 24, DOCK54 20, DOCK51 19, DOCK53 18, DOCK50 11, DOCK55 10, DOCK56 9, DOCK57 6, DOCK58 2, DOCK60 2, DOCK69 1, DOCK59 1.
 *       Per-day counts by endTime (PT date), all 141: 11/02 7, 11/03 6, 11/04 11, 11/05 4, 11/06 8, 11/09 6, 11/10 10, 11/11 4, 11/12 12, 11/13 8, 11/16 7, 11/17 10, 11/18 8, 11/19 9, 11/20 6, 11/23 7, 11/24 10, 11/25 6, 11/30 2.
 *       Newest transaction: DOCK52 TASK-5430997, closed 11/30 10:11:56a PT (ARNULFO MUNGUIA).
 *       ARNULFO MUNGUIA currently holds 3 open Bay-4 task(s) (DOCK53 TASK-5434015 NEW; DOCK54 TASK-5432096 IN_PROGRESS; DOCK53 TASK-5430988 IN_PROGRESS).
 *       Stream-definition note: 140 of the 141 carry assigneeUserId 89; the rest carry 1948070158297014318.
 *       Adding daira gonzalez's CURRENT active id 1948070158297014492 to the definition would not change the
 *       distinct task count (0 closed GURUNANDA load tasks carry that id at this pull); the documented
 *       [89, 1948070158297014318] definition is kept so the series stays comparable with prior refreshes.
 *     - % scheduled inbounds received (2026-11-30 PT): 2 of 5. 5 GURUNANDA receipts carry an appointmentTime on the
 *       2026-11-30 PT day and 2 of them carry a receivedStartTime -> 40.0%.
 *       Facility-wide context on the same endpoint and window: 33 receipt(s) scheduled, 10 received.
 *     - % scheduled outbounds loaded (2026-11-30 PT): 25 of 133. 133 GURUNANDA orders carry a scheduleDate on the
 *       2026-11-30 PT day (Monday) and 25 are at status SHIPPED -> 18.8%. SHIPPED is the "loaded" proxy defined by the
 *       prior refreshes and is kept for comparability; the full status breakdown of that set at this pull is
 *       IMPORTED 1, PLANNED 23, PICKED 67, SHIPPED 25, LOADED 16, PICKING 1.
 *       Facility-wide context on the same window: 12448 order(s) scheduled, 5677 at status SHIPPED.
 *       The facility-wide status breakdown is deliberately NOT itemised: the order endpoint ignores `page`
 *       (page 2 returns page 1), so 12448 rows cannot be enumerated from one page - only the
 *       per-status totalCount above is an exact count, and it is reported as such.
 *     - Inbound/outbound mix: 3 RECEIVE / 6 LOAD of 9 active GURUNANDA tasks
 *       (5 RECEIVE / 6 LOAD of 11 physical tasks across all customers).
 *     - Total doors occupied: 18 of 23 (18 occupied, 1 reserved, 4 available).
 *     - Planned GURUNANDA orders: live count 166 at this pull.
 *     - Door occupancy duration: available where an active task has a startTime and has not
 *       ended - see the per-door rows below. WMS has no occupancy-start field for task-less doors
 *       or for tasks with no startTime and tasks that already carry an endTime, so no duration is
 *       asserted for those.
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
// status PLANNED. Live totalCount was 166 at the 2026-11-30 11:51:29 PT pull.
export const plannedGurunandaOrderCount = 166;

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
// DOOR UTILIZATION - DOCK50-DOCK72 (23 doors), live as of 11/30 11:51:29a PT
//
// All 23 rows come from one /wms-bam/wms-location/search call
// (exactlyNames DOCK50..DOCK72); every row is category DOCK, type DOCK,
// status USABLE. Door status rule (unchanged, keeps the dashboard's 3-value
// enum):
//   Reserved  = dockStatus RESERVED (door is held/reserved, so it is not free)
//   Occupied  = dockStatus OCCUPIED OR spaceStatus OCCUPIED (not fully free)
//   Available = dockStatus AVAILABLE AND spaceStatus EMPTY
// Raw field values are preserved per door so the mapping can be re-checked.
// Totals: Occupied 18, Reserved 1, Available 4 = 23.
// Fully free doors: DOCK52, DOCK62, DOCK65, DOCK66.
// Raw tallies at this pull: dockStatus OCCUPIED 16 / RESERVED 1 / AVAILABLE 6; spaceStatus OCCUPIED 9 / EMPTY 14.
//
// BAY 4 ALL-CUSTOMER PHYSICAL TALLY (see SCOPE NOTE in the file header):
// active (NEW / IN_PROGRESS / EXCEPTION) tasks whose dockName is one of these
// 23 doors = 11 (RECEIVE 5, LOAD 6) on 9 doors. 2 of the receive tasks
// belong to KARAKA, LLC (ORG-585450), so the GURUNANDA-only tally is 9
// (RECEIVE 3, LOAD 6) on 8 doors.
// =====================================================================
export const bay4AllCustomerActiveTaskCount = 11;
export const bay4AllCustomerActiveReceiveCount = 5;
export const bay4AllCustomerActiveLoadCount = 6;

export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Occupied",
    assignee: "daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5090739"],
    duration: "On this door: RECEIVE carries endTime 10/22/2025 10:42:01a PT while status is IN_PROGRESS - STALE/anomaly, no open-ended duration asserted · TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20/2025 10:38:05p PT · started 10/21/2025 1:21:14p PT · checked in 10/22/2025 10:41:46a PT · updated 10/22/2025 3:25:42p PT · 1 receipt: RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20/2025 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds ORG-655875, entry ET-1185958 · row updated 11/28 12:40:49a PT · last load task to close here: 11/25 8:42:36a PT TASK-5429651 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 12:25:48p PT TASK-5426910 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Reserved",
    assignee: "Gonzalo Rangel (LOAD NEW)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5434053"],
    duration: "On this door: LOAD not started (no startTime) · TASK-5434053 · Gonzalo Rangel (assigneeUserId 2000828853478170980) · NEW · LIVE_LOAD · task created 11/30 11:46:51a PT · started no startTime · checked in not checked in at dock · updated 11/30 11:46:51a PT · 1 load: LOAD-5045436 (no proNo, DN-3489599) at status WINDOW_CHECKIN_DONE · entry ET-1186701 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK51 · dock RESERVED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186701 · row updated 11/30 11:46:51a PT · last load task to close here: 11/30 9:25:11a PT TASK-5430698 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/30 10:22:03a PT TASK-5433811 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1186054 · row updated 11/30 10:23:50a PT · last load task to close here: 11/30 10:11:56a PT TASK-5430997 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 2:30:59p PT TASK-5428115 (Fatima ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS) + ARNULFO MUNGUIA (LOAD NEW)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5430988", "TASK-5434015"],
    duration: "On this door: LOAD 113h23m since 11/25 6:28:56p PT · TASK-5430988 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 11/25 3:02:42p PT · started 11/25 6:28:56p PT · checked in 11/25 6:29:03p PT · updated 11/27 2:28:28p PT · 2 loads: LOAD-5045383 (50102315, DN-3489634) at status LOADING; LOAD-5045386 (50102321, DN-3489185) at status LOADING · entry ET-1186051 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53 · ALSO ON THIS DOOR: LOAD not started (no startTime) · TASK-5434015 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · PRE_LOAD · task created 11/30 11:25:44a PT · started no startTime · checked in not checked in at dock · updated 11/30 11:25:44a PT · 1 load: LOAD-5045199 (50102196, DN-3478677) at status WINDOW_CHECKIN_DONE · entry ET-1186689 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186689 · row updated 11/30 11:25:47a PT · last load task to close here: 11/25 12:30:43p PT TASK-5430599 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 12:13:04p PT TASK-5429706 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5432096"],
    duration: "On this door: LOAD 70h06m since 11/27 1:45:39p PT · TASK-5432096 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 11/27 12:29:48p PT · started 11/27 1:45:39p PT · checked in 11/27 1:45:52p PT · updated 11/30 11:25:09a PT · 4 loads: LOAD-5045564 (50102757, DN-3496631) at status LOADED; LOAD-5045565 (50102753, DN-3496259) at status LOADED; LOAD-5045560 (50102750, DN-3496899) at status LOADED; LOAD-5045562 (50102752, DN-3496692) at status LOADED · seal 1304611 · entry ET-1186329 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186329 · row updated 11/30 11:25:23a PT · last load task to close here: 11/25 2:20:30p PT TASK-5430590 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 3:19:21p PT TASK-5426702 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: "SILVANO SERTORIO HERNANDEZ (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5433832"],
    duration: "On this door: LOAD 1h22m since 11/30 10:29:14a PT · TASK-5433832 · SILVANO SERTORIO HERNANDEZ (assigneeUserId 1932554285585764354) · IN_PROGRESS · LIVE_LOAD · task created 11/30 10:01:50a PT · started 11/30 10:29:14a PT · checked in 11/30 10:29:44a PT · updated 11/30 10:29:44a PT · 1 load: LOAD-5045509 (5045509, DN-3491903/DN-3491901/DN-3491904/DN-3491875/DN-3491880/DN-3491878/DN-3491873/DN-3491872/DN-3491876/DN-3491845/DN-3491832/DN-3491837/DN-3491809/DN-3491808) at status LOADING · entry ET-1186645 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK55 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186645 · row updated 11/30 10:29:50a PT · last load task to close here: 11/25 1:55:07p PT TASK-5430880 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 12:23:46p PT TASK-5425381 (Fatima ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1186598 · row updated 11/30 11:43:24a PT · last load task to close here: 11/30 11:43:16a PT TASK-5433749 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/24 9:20:22a PT TASK-5428317 (Fatima ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Occupied",
    assignee: "DANIEL BELTRAN (RECEIVE IN_PROGRESS) + DANIEL BELTRAN (LOAD IN_PROGRESS)",
    customer: "ORG-585450 (KARAKA, LLC) / ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5431923", "TASK-5433816"],
    duration: "On this door: RECEIVE 73h39m since 11/27 10:12:26a PT · TASK-5431923 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · DOCK · task created 11/27 10:01:55a PT · started 11/27 10:12:26a PT · checked in 11/27 10:12:37a PT · updated 11/27 10:12:37a PT · 1 receipt: RN-196110 at status IN_PROGRESS · PO POBOK0567 · container UNKNOWN - LCL · reference 24804859 · appointment 11/27 8:00:00a PT · receivedStart 11/27 10:12:26a PT · entry ET-1186258 · customer ORG-585450 (KARAKA, LLC) · door DOCK57 · ALSO ON THIS DOOR: LOAD 0h08m since 11/30 11:43:45a PT · TASK-5433816 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · LIVE_LOAD · task created 11/30 9:54:40a PT · started 11/30 11:43:45a PT · checked in 11/30 11:44:22a PT · updated 11/30 11:44:22a PT · 1 load: LOAD-5045463 (5045463, DN-3489422/DN-3489404/DN-3489402/DN-3489401/DN-3489400/DN-3489295/DN-3489289/DN-3489291/DN-3489294/DN-3489297/DN-3489287/DN-3489298/DN-3489296/DN-3489290/DN-3489299/DN-3489288/DN-3489260/DN-3489259/DN-3489256/DN-3489257/DN-3489258) at status LOADING · entry ET-1186642 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK57 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186642 · row updated 11/30 11:44:22a PT · last load task to close here: 11/30 10:15:55a PT TASK-5433689 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 4:39:59p PT TASK-5428293 (DANIELA GONZALEZ, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1186595 · row updated 11/30 10:28:17a PT · last load task to close here: 11/30 10:28:02a PT TASK-5433738 (SILVANO SERTORIO HERNANDEZ, customer ORG-655875, CLOSED) · last receive task to close here: 11/20 12:18:57p PT TASK-5425943 (CANDY MENDEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK59",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1184953 · row updated 11/28 12:39:40a PT · last load task to close here: 11/16 3:17:16p PT TASK-5422412 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/20 8:09:54a PT TASK-5424859 (Fatima ponce, customer ORG-655875, CLOSED)",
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
    duration: "No active task · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1185668 · row updated 11/25 9:56:01a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/25 8:44:36a PT TASK-5429914 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1184657 · row updated 11/28 12:39:31a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/23 10:31:29a PT TASK-5427009 (Fatima ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK64",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5431033"],
    duration: "On this door: RECEIVE 113h59m since 11/25 5:52:58p PT · TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 11/25 4:03:22p PT · started 11/25 5:52:58p PT · checked in 11/25 7:21:12p PT · updated 11/25 7:21:12p PT · 1 receipt: RN-5011741 at status IN_PROGRESS · PO OOCU5361162 · container OOCU5361162 · reference B00420376 · appointment 11/25 4:00:00p PT · receivedStart 11/25 5:52:58p PT · entry ET-1186078 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1186078 · row updated 11/25 8:58:53p PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 9:21:52p PT TASK-5429826 (DANIELA GONZALEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Available",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450 (KARAKA, LLC)",
    taskIds: ["TASK-5429183"],
    duration: "On this door: RECEIVE 125h31m since 11/25 6:20:56a PT · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · DOCK · task created 11/24 9:36:39a PT · started 11/25 6:20:56a PT · checked in 11/25 8:29:41a PT · updated 11/25 11:28:21p PT · 2 receipts: RN-195876 at status IN_PROGRESS · PO POBOK0559.unis · container UNKNOWN - LCL · reference 24761549 · appointment 11/23 8:00:00a PT · receivedStart 11/25 6:20:56a PT; RN-195671 at status IN_PROGRESS · PO POBOK0347_unis2 · container UNKNOWN - LCL · reference SPR44841575 · appointment 11/24 10:00:00a PT · receivedStart 11/25 6:20:56a PT · entry ET-1185386 · customer ORG-585450 (KARAKA, LLC) · door DOCK65 · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1185386 · row updated 11/28 12:47:06a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/10 11:38:02a PT TASK-5413519 (Nanci Viviana Rosas, customer ORG-585450, FORCE_CLOSED)",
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
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185393 · row updated 11/28 12:39:18a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 10:26:12a PT TASK-5429207 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK68",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1184494 · row updated 11/30 6:30:27a PT · last load task to close here: 11/20 12:57:47p PT TASK-5426700 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/2 3:06:46p PT TASK-5408610 (Fatima ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK69",
    status: "Occupied",
    assignee: "Jorge Antonio Franco (RECEIVE NEW)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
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
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1172826 · row updated 11/28 12:38:48a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 10/21 9:42:23a PT TASK-5399423 (Fatima ponce, customer ORG-655875, CLOSED)",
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
    value: "4",
    numerator: 4,
    denominator: 23,
    percentage: 17,
  },
  {
    label: "Anomalies",
    value: "1",
    numerator: 1,
    denominator: 23,
    percentage: 4,
  },
];

// Doors that carried dockStatus RESERVED at this pull: 1 (DOCK51).
export const reservedDoorCount = reserved;

// Bay 4 active task counts by assignee - GURUNANDA scope (the dashboard cards).
// Source: /wms-bam/outbound/load-task/search-by-paging + /wms-bam/inbound/receive-task/search-by-paging
// (facility-wide active pulls, matched on dockName to the 23 Bay-4 docks, 2026-11-30 11:51:29 PT).
// 9 active-status GURUNANDA tasks at Bay-4 doors: 6 LOAD + 3 RECEIVE, at
// 8 distinct doors (DOCK50, DOCK51, DOCK53, DOCK54, DOCK55, DOCK57, DOCK64, DOCK69).
//       ARNULFO MUNGUIA (3): assigneeUserId 89
//       daira gonzalez (1): assigneeUserId 1948070158297014492
//       DANIEL BELTRAN (1): assigneeUserId 1932077596691410945
//       DANIELA GONZALEZ (1): assigneeUserId 11769
//       Gonzalo Rangel (1): assigneeUserId 2000828853478170980
//       Jorge Antonio Franco (1): assigneeUserId 2060441422549078018
//       SILVANO SERTORIO HERNANDEZ (1): assigneeUserId 1932554285585764354
// All names/ids are resolved verbatim from the WMS task payloads
// (assigneeUserName / assigneeUserId); no name was normalised or guessed.
// Adding the 2 non-GURUNANDA receive tasks would make the total 11
// (see bay4AllCustomerActiveTaskCount).
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Gonzalo Rangel", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "SILVANO SERTORIO HERNANDEZ", taskCount: 1 },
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

// Mix: 3 RECEIVE + 6 LOAD = 9 active Bay-4 GURUNANDA tasks. The physical
// all-customer mix is 5 RECEIVE + 6 LOAD = 11 (the 2 extra receive tasks are
// KARAKA, LLC).
export const inboundOutboundMix: MixMetric[] = [
  { label: "Inbound (RECEIVE)", count: 3, total: 9 },
  { label: "Outbound (LOAD)", count: 6, total: 9 },
];

// Active inbound/outbound mix at Bay 4 doors
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 6, total: 9 },
  { label: "Inbound", count: 3, total: 9 },
];

// --- Schedule Data (2026-11-30 11:51:29 PT) ---
// Both percentages use the SAME PT calendar-day window, 2026-11-30 00:00:00 -> 2026-11-30 23:59:59.
// That window is date-granular in WMS: scheduleDate and appointmentTime are STORED as
// date-only values (always T00:00:00), so a day query must span the whole calendar day.
//   % scheduled inbounds received TODAY: 2 of 5 -> 40.0% - 5 GURUNANDA receipts carry an
//   appointmentTime on the 2026-11-30 PT day and 2 of them carry a receivedStartTime.
//   % scheduled outbounds loaded TODAY: 25 of 133 -> 18.8% - 133 GURUNANDA orders carry a
//   scheduleDate on the 2026-11-30 PT day and 25 are at status SHIPPED.
//   Status breakdown of the 133 GURUNANDA orders scheduled for 2026-11-30 PT at this pull:
//   IMPORTED 1, PLANNED 23, PICKED 67, SHIPPED 25, LOADED 16, PICKING 1.
//   SHIPPED is the "loaded" proxy defined by the prior refreshes; it is kept for comparability.
//   Facility-wide context on the same window: 33 receipt(s) scheduled, 10 received;
//   12448 order(s) scheduled, 5677 SHIPPED (exact per-status totalCount - the
//   facility-wide status breakdown is not itemised because the endpoint ignores `page`).
export const scheduleAvailable = true;               // 5 GURUNANDA receipt(s) scheduled - denominator is non-zero
export const outboundScheduleAvailable = true;       // 133 GURUNANDA order(s) scheduled - denominator is non-zero
export const scheduledInboundOrders = 5;              // receipts with appointmentTime on the 2026-11-30 PT day
export const scheduledOutboundOrders = 133;             // orders with scheduleDate on the 2026-11-30 PT day
export const scheduledInboundReceived = 2;            // receipts in that window carrying a receivedStartTime
export const scheduledOutboundLoaded = 25;             // orders in that window at status SHIPPED
export const pctScheduledInboundReceived = 40.0;       // 2 of 5
export const pctScheduledOutboundLoaded = 18.8;        // 25 of 133
// Facility-wide schedule context for the 2026-11-30 PT day, all customers (same two endpoints,
// no customerId filter, same calendar-day window): 33 receipt(s) scheduled, of which 10
// carry a receivedStartTime; 12448 orders scheduled, 5677 SHIPPED.
export const facilityWideReceiptsCreated = 33;
export const facilityWideReceiptsReceived = 10;
export const facilityWideLoadsCreated = 12448;
export const facilityWideLoadsShipped = 5677;

// Door occupancy duration: available from task startTime where a task exists on the door,
// has actually started and has not already ended; unavailable for task-less doors and for
// NEW tasks with no startTime (WMS has no occupancy-start field).
// 14 of 23 doors carry no active task at this pull, and of the 11 active tasks
// 4 have no open-ended duration basis (no startTime, or an endTime already set),
// so a duration exists for 7 task(s) on 6 door(s)
// (DOCK53 113h23m, DOCK54 70h06m, DOCK55 1h22m, DOCK57 0h08m, DOCK57 73h39m, DOCK64 113h59m, DOCK65 125h31m), all measured to the 2026-11-30 11:51:29 PT reference.
export const doorDurationsAvailable = true;

// All Bay 4 active task records (DOCK50-DOCK72, 2026-11-30 11:51:29 PT)
// 11 tasks total: 6 LOAD + 5 RECEIVE (9 GURUNANDA + 2 KARAKA, LLC). 1 is a
// data anomaly (TASK-5090739, an OCTOBER 2025 task still open).
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20/2025 10:38:05p PT · started 10/21/2025 1:21:14p PT · checked in 10/22/2025 10:41:46a PT · updated 10/22/2025 3:25:42p PT · 1 receipt: RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20/2025 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5434053",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5434053 · Gonzalo Rangel (assigneeUserId 2000828853478170980) · NEW · LIVE_LOAD · task created 11/30 11:46:51a PT · started no startTime · checked in not checked in at dock · updated 11/30 11:46:51a PT · 1 load: LOAD-5045436 (no proNo, DN-3489599) at status WINDOW_CHECKIN_DONE · entry ET-1186701 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK51",
    assignee: "Gonzalo Rangel",
    door: "DOCK51",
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
    taskId: "TASK-5434015",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5434015 · ARNULFO MUNGUIA (assigneeUserId 89) · NEW · PRE_LOAD · task created 11/30 11:25:44a PT · started no startTime · checked in not checked in at dock · updated 11/30 11:25:44a PT · 1 load: LOAD-5045199 (50102196, DN-3478677) at status WINDOW_CHECKIN_DONE · entry ET-1186689 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5432096",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5432096 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 11/27 12:29:48p PT · started 11/27 1:45:39p PT · checked in 11/27 1:45:52p PT · updated 11/30 11:25:09a PT · 4 loads: LOAD-5045564 (50102757, DN-3496631) at status LOADED; LOAD-5045565 (50102753, DN-3496259) at status LOADED; LOAD-5045560 (50102750, DN-3496899) at status LOADED; LOAD-5045562 (50102752, DN-3496692) at status LOADED · seal 1304611 · entry ET-1186329 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5433832",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5433832 · SILVANO SERTORIO HERNANDEZ (assigneeUserId 1932554285585764354) · IN_PROGRESS · LIVE_LOAD · task created 11/30 10:01:50a PT · started 11/30 10:29:14a PT · checked in 11/30 10:29:44a PT · updated 11/30 10:29:44a PT · 1 load: LOAD-5045509 (5045509, DN-3491903/DN-3491901/DN-3491904/DN-3491875/DN-3491880/DN-3491878/DN-3491873/DN-3491872/DN-3491876/DN-3491845/DN-3491832/DN-3491837/DN-3491809/DN-3491808) at status LOADING · entry ET-1186645 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK55",
    assignee: "SILVANO SERTORIO HERNANDEZ",
    door: "DOCK55",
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
    taskId: "TASK-5433816",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5433816 · DANIEL BELTRAN (assigneeUserId 1932077596691410945) · IN_PROGRESS · LIVE_LOAD · task created 11/30 9:54:40a PT · started 11/30 11:43:45a PT · checked in 11/30 11:44:22a PT · updated 11/30 11:44:22a PT · 1 load: LOAD-5045463 (5045463, DN-3489422/DN-3489404/DN-3489402/DN-3489401/DN-3489400/DN-3489295/DN-3489289/DN-3489291/DN-3489294/DN-3489297/DN-3489287/DN-3489298/DN-3489296/DN-3489290/DN-3489299/DN-3489288/DN-3489260/DN-3489259/DN-3489256/DN-3489257/DN-3489258) at status LOADING · entry ET-1186642 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK57",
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
];
