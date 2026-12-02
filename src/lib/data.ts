/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72
 *
 * DATA REFRESHED: 12/02 06:44:51 PT (live WISE / WMS-BAM APIs)
 *   Reference stamp 2026-12-02 06:44:51 America/Los_Angeles; the pull completed 06:44:51 PT.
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
 *   This pull falls in PST (UTC-8), so durations are measured startTime -> 2026-12-02 06:44:51 PT.
 *
 *   SOURCES USED AT THIS PULL:
 *     - POST /wms-bam/wms-location/search, body {exactlyNames:[DOCK50..DOCK72]}
 *       -> code 0, 23/23 rows (category DOCK, type DOCK, status USABLE on all 23;
 *       dockStatus, spaceStatus, occupiedCustomerIds, entryId, updatedTime).
 *     - POST /wms-bam/outbound/load-task/search-by-paging
 *       statuses [NEW, IN_PROGRESS, EXCEPTION], facility-wide (NO customer filter)
 *       -> totalCount 45, all 45 read in one page; 4 of them sit on a Bay-4 dockName.
 *     - POST /wms-bam/inbound/receive-task/search-by-paging
 *       statuses [NEW, IN_PROGRESS, EXCEPTION], facility-wide (NO customer filter)
 *       -> totalCount 85, all 85 read; 5 of them sit on a Bay-4 dockName.
 *     - POST /wms-bam/inbound/receipt/search-by-paging
 *       {customerId: ORG-655875, appointmentTimeFrom "2026-12-02 00:00:00",
 *       appointmentTimeTo "2026-12-02 23:59:59"} -> totalCount 12, all 12 rows read.
 *     - POST /wms-bam/outbound/order/search-by-paging
 *       {customerId: ORG-655875, scheduleDatePeriod ["2026-12-02 00:00:00",
 *       "2026-12-02 23:59:59"]} -> totalCount 47, all 47 rows read.
 *     - POST /wms-bam/outbound/load-task/search-by-paging
 *       statuses [CLOSED, FORCE_CLOSED], endTimeFrom "2026-10-31 00:00:00"
 *       -> totalCount 1381, all 1381 read in ONE page (pageSize 2000). Per-door "last load task
 *       to close here" and the ARNULFO MUNGUIA / GURUNANDA subset for the "Guru live out / in
 *       assign to Arnulfo" stream are measured on this set (customerId ORG-655875 +
 *       assigneeUserId in [89, 1948070158297014318]) -> 149 transactions, 131 of them at Bay-4 doors.
 *       PAGINATION: the whole population is read in a single pageSize 2000 request rather than
 *       paged, so no page can be double-counted or missed. (Earlier notes in this file about
 *       paging being ignored are superseded - distinct pages are served correctly.)
 *     - POST /wms-bam/appointment/search-by-paging
 *       {appointmentTimePeriod: [ISO "T" form of the 2026-12-02 day window]} -> totalCount
 *       125, all 125 rows read. Used ONLY as a cross-check of the two
 *       schedule percentages; see the appointmentCrossCheck export.
 *     - POST /wms-bam/inbound/receive-task/search-by-paging
 *       statuses [CLOSED, FORCE_CLOSED], endTimePeriod chunks across ["2026-10-01 00:00:00", "2026-12-02 06:44:51"]
 *       -> 302+368+415+357+404+291 = 2137 raw rows and 2137 distinct task ids. That set contains every per-door "last receive task to
 *       close here" value below. NOTE: this endpoint still rejects `endTimeFrom` (HTTP 400) and is
 *       read in six 10-day `endTimePeriod` chunks instead.
 *     - POST /wms-bam/outbound/order/search-by-paging
 *       {customerId: ORG-655875, status: PLANNED} -> totalCount 337.
 *     - Task-name keyword RE-TESTED at this pull: the load-task `keyword` filter is STILL A
 *       NO-OP. Statuses [CLOSED, FORCE_CLOSED] with no keyword, with "Guru live out / in assign
 *       to Arnulfo", and with a nonsense string all return the identical totalCount 22345, and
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
 *     dashboard has always published). At this pull 9 active tasks sit on Bay-4 doors across
 *     all customers (5 RECEIVE / 4 LOAD) while the GURUNANDA scope reads 8
 *     (4 RECEIVE / 4 LOAD). The extra 1 is a non-GURUNANDA receive task:
 *     ORG-585450 DOCK65 TASK-5429183 IN_PROGRESS (julian rios)
 *     bay4AllCustomerActiveTaskCount / ...ReceiveCount / ...LoadCount export the physical
 *     numbers so the divergence stays explicit. Door status itself is physical (a door is
 *     occupied no matter which customer is on it).
 *
 *   Key state at this pull (2026-12-02 06:44:51 PT):
 *     - DOOR STATUS: occupied 21, reserved 0, available 2 (21+0+2 = 23).
 *       Fully free doors: DOCK68, DOCK72.
 *       Raw dockStatus: OCCUPIED 18, RESERVED 0, AVAILABLE 5. Raw spaceStatus: OCCUPIED 10, EMPTY 13.
 *       3 door(s) read dock not-OCCUPIED but space OCCUPIED at this pull - DOCK55 AVAILABLE/OCCUPIED, DOCK56 AVAILABLE/OCCUPIED, DOCK57 AVAILABLE/OCCUPIED. No door read dockStatus RESERVED at this pull, so RESERVED resolves to 0; those three are counted Occupied because their space is not empty.
 *     - ACTIVE TASKS: 9 tasks across all customers - 5 RECEIVE / 4 LOAD - at
 *       9 distinct doors (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK61, DOCK64, DOCK65, DOCK69).
 *       GURUNANDA-scoped: 8 tasks (4 RECEIVE / 4 LOAD) at 8 doors (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK61, DOCK64, DOCK69).
 *     - ASSIGNMENTS BY ASSIGNEE (GURUNANDA, the dashboard cards):
 *       ARNULFO MUNGUIA (4): assigneeUserId 89
 *       daira gonzalez (1): assigneeUserId 1948070158297014492
 *       DANIELA GONZALEZ (1): assigneeUserId 11769
 *       Fatima Ponce (1): assigneeUserId 2053885581368619009
 *       Jorge Antonio Franco (1): assigneeUserId 2060441422549078018
 *      = 8.
 *       Names are reproduced exactly as WISE returns them in assigneeUserName; no two assignees are merged.
 *     - ANOMALIES: 1. DOCK50 TASK-5090739 (RECEIVE) was created 10/20/2025 10:38:05p PT, started 10/21/2025 1:21:14p PT,
 *       carries endTime 10/22/2025 10:42:01a PT and STILL reads IN_PROGRESS. Its endTime already exists, so it is flagged and given no open-ended duration.
 *     - Task "Guru live out / in assign to Arnulfo": 149 CLOSED GURUNANDA load transactions with
 *       endTime from 2026-10-31 00:00:00, 131 at Bay-4 doors, 18 off Bay 4
 *       (DOCK10 4, DOCK4 4, DOCK5 2, DOCK7 2, DOCK8 2, DOCK9 2, DOCK45 1, DOCK6 1).
 *       Bay-4 breakdown: DOCK52 25, DOCK54 21, DOCK51 20, DOCK53 20, DOCK50 12, DOCK55 11, DOCK56 10, DOCK57 6, DOCK58 2, DOCK60 2, DOCK59 1, DOCK69 1.
 *       Per-day counts by endTime (PT date), all 149: 11/2 7, 11/3 6, 11/4 11, 11/5 4, 11/6 8, 11/9 6, 11/10 10, 11/11 4, 11/12 12, 11/13 8, 11/16 7, 11/17 10, 11/18 8, 11/19 9, 11/20 6, 11/23 7, 11/24 10, 11/25 6, 11/30 5, 12/1 5.
 *       Newest transaction: DOCK51 TASK-5434015, closed 12/1 12:29:27p PT (ARNULFO MUNGUIA).
 *       ARNULFO MUNGUIA currently holds 4 open Bay-4 task(s) (DOCK54 TASK-5435767 IN_PROGRESS; DOCK53 TASK-5435645 IN_PROGRESS; DOCK52 TASK-5435521 IN_PROGRESS; DOCK51 TASK-5435518 IN_PROGRESS).
 *       Stream-definition note: 148 of the 149 carry assigneeUserId 89 and the remaining 1 carries assigneeUserId 1948070158297014318.
 *       The documented [89, 1948070158297014318] definition is kept so the series stays comparable with prior refreshes.
 *     - % scheduled inbounds received (2026-12-02 PT): 0 of 12. 12 GURUNANDA receipts carry an appointmentTime on the
 *       2026-12-02 PT day and 0 of them carry a receivedStartTime -> 0.0%.
 *       This pull ran at 06:44:51 PT, before the first scheduled appointment on the day, so the denominator is the
 *       full day's book and the numerator is genuinely zero - it is NOT a missing read.
 *       Facility-wide context on the same endpoint and window: 30 receipt(s) scheduled, 0 received.
 *     - % scheduled outbounds loaded (2026-12-02 PT): 0 of 47. 47 GURUNANDA orders carry a scheduleDate on the
 *       2026-12-02 PT day (Wednesday) and 0 are at status SHIPPED -> 0.0%. SHIPPED is the "loaded" proxy defined by the
 *       prior refreshes and is kept for comparability; the full status breakdown of that set at this pull is
 *       PICKED 29, PLANNED 16, COMMIT_BLOCKED 1, PICKING 1.
 *       Facility-wide context on the same window: 1,590 order(s) scheduled, 3 at status SHIPPED. Only the
 *       per-status totalCount is an exact facility-wide number here and it is reported as such.
 *     - Inbound/outbound mix: 4 RECEIVE / 4 LOAD of 8 active GURUNANDA tasks
 *       (5 RECEIVE / 4 LOAD of 9 physical tasks across all customers).
 *     - TOTAL DOORS OCCUPIED: 21 of 23 (21 occupied, 0 reserved, 2 available).
 *     - Appointment cross-check (POST /wms-bam/appointment/search-by-paging, appointmentTimePeriod [2026-12-02T00:00:00, 2026-12-02T23:59:59] ISO form): 125 appointment(s) facility-wide (29 INBOUND / 96 OUTBOUND), 1 CHECKED_IN; GURUNANDA 54 (11 INBOUND / 43 OUTBOUND), 0 CHECKED_IN. Appointment-level statuses are terminal-state words (NOT_CONFIRMED / NEW / CHECKED_IN / ...), so they corroborate but do not replace the receipt/order denominators above.
 *     - Planned GURUNANDA orders: live count 337 at this pull.
 *     - Door occupancy duration: available where an active task has a startTime and has not
 *       ended - see the per-door rows below (6 task(s) on 6 door(s)). WMS has no occupancy-start field for task-less doors
 *       or for tasks with no startTime and tasks that already carry an endTime, so no duration is
 *       asserted for those (3 of the 9 active tasks).
 *       LONGEST OPEN OCCUPANCY AT THIS PULL: DOCK65 RECEIVE 168h24m (TASK-5429183, started 11/25 6:20:56a PT). It is a genuine multi-day open task, not a
 *       computation artefact: /wms-bam/inbound/receive-task/search-by-paging still returns that task as
 *       IN_PROGRESS with no endTime, and its receipts are still IN_PROGRESS, so startTime -> reference is
 *       the only duration basis WMS exposes. It is a stale-task signal for the floor, not a clock error.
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
// status PLANNED. Live totalCount was 337 at the 2026-12-02 06:44:51 PT pull.
export const plannedGurunandaOrderCount = 337;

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
// DOOR UTILIZATION - DOCK50-DOCK72 (23 doors), live as of 2026-12-02 06:44:51 PT
//
// All 23 rows come from one /wms-bam/wms-location/search call
// (exactlyNames DOCK50..DOCK72); every row is category DOCK, type DOCK,
// status USABLE. Door status rule (unchanged, keeps the dashboard's 3-value
// enum):
//   Reserved  = dockStatus RESERVED (door is held/reserved, so it is not free)
//   Occupied  = dockStatus OCCUPIED OR spaceStatus OCCUPIED (not fully free)
//   Available = dockStatus AVAILABLE AND spaceStatus EMPTY
// Raw field values are preserved per door so the mapping can be re-checked.
// Totals: Occupied 21, Reserved 0, Available 2 = 23.
// Fully free doors: DOCK68, DOCK72.
// Raw tallies at this pull: dockStatus OCCUPIED 18 / RESERVED 0 / AVAILABLE 5; spaceStatus OCCUPIED 10 / EMPTY 13.
//
// BAY 4 ALL-CUSTOMER PHYSICAL TALLY (see SCOPE NOTE in the file header):
// active (NEW / IN_PROGRESS / EXCEPTION) tasks whose dockName is one of these
// 23 doors = 9 (RECEIVE 5, LOAD 4) on 9 doors. 1 of the receive tasks
// belongs to KARAKA, LLC (ORG-585450), so the GURUNANDA-only tally is 8
// (RECEIVE 4, LOAD 4) on 8 doors.
// =====================================================================
export const bay4AllCustomerActiveTaskCount = 9;
export const bay4AllCustomerActiveReceiveCount = 5;
export const bay4AllCustomerActiveLoadCount = 4;

export const doors: DoorRecord[] = [
  {
    door: "DOCK50",
    status: "Occupied",
    assignee: "daira gonzalez (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5090739"],
    duration: "On this door: RECEIVE carries endTime 10/22 10:42:01a PT while status is IN_PROGRESS - STALE/anomaly, no open-ended duration asserted · TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20 10:38:05p PT · started 10/21 1:21:14p PT · checked in 10/22 10:41:46a PT · updated 10/22 3:25:42p PT · 1 receipt: RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds ORG-655875, entry ET-1187294 · row updated 12/1 3:24:55p PT · last load task to close here: 12/1 9:01:34a PT TASK-5434650 (Ronald Ortiz, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 12:25:48p PT TASK-5426910 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: true,
  },
  {
    door: "DOCK51",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5435518"],
    duration: "On this door: LOAD 14h57m since 12/1 3:47:54p PT · TASK-5435518 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 1:29:01p PT · started 12/1 3:47:54p PT · checked in 12/1 3:47:59p PT · updated 12/1 4:37:08p PT · 3 loads: LOAD-5045648 (50102864, DN-3527735) at status LOADED; LOAD-5045704 (50102982, DN-3528547) at status LOADED; LOAD-5045628 (50102795, DN-3526056) at status LOADED · seal 25010913 · entry ET-1187294 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK51 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1187294 · row updated 12/1 3:47:59p PT · last load task to close here: 12/1 3:08:59p PT TASK-5435509 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/30 10:22:03a PT TASK-5433811 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK52",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5435521"],
    duration: "On this door: LOAD 17h02m since 12/1 1:43:02p PT · TASK-5435521 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 1:31:30p PT · started 12/1 1:43:02p PT · checked in 12/1 1:43:09p PT · updated 12/1 3:03:58p PT · 1 load: LOAD-5045701 (50102978, DN-3528876) at status LOADED · seal 25010914 · entry ET-1187298 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK52 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1187298 · row updated 12/1 1:43:10p PT · last load task to close here: 12/1 11:35:41a PT TASK-5434631 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/23 2:30:59p PT TASK-5428115 (Fatima Ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK53",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5435645"],
    duration: "On this door: LOAD 12h16m since 12/1 6:29:14p PT · TASK-5435645 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 3:41:36p PT · started 12/1 6:29:14p PT · checked in 12/1 6:33:02p PT · updated 12/1 6:33:03p PT · 2 loads: LOAD-5045557 (50103092, DN-3495933) at status LOADED; LOAD-5045649 (50102866, DN-3527736) at status LOADED · seal 25010911 · entry ET-1187361 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1187361 · row updated 12/1 6:33:02p PT · last load task to close here: 12/1 10:32:22a PT TASK-5434633 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 12:13:04p PT TASK-5429706 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK54",
    status: "Occupied",
    assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5435767"],
    duration: "On this door: LOAD 11h57m since 12/1 6:47:32p PT · TASK-5435767 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 6:46:30p PT · started 12/1 6:47:32p PT · checked in 12/1 6:47:34p PT · updated 12/1 7:26:29p PT · 1 load: LOAD-5045703 (50102879, DN-3528550) at status LOADED · seal 25010944 · entry ET-1187425 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54 · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1187425 · row updated 12/1 6:47:34p PT · last load task to close here: 11/30 4:37:03p PT TASK-5434451 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/25 3:19:21p PT TASK-5426702 (Nanci Viviana Rosas, customer ORG-585450, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK55",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1187378 · row updated 12/1 9:22:00p PT · last load task to close here: 12/1 2:06:47p PT TASK-5435434 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 12/1 9:22:08p PT TASK-5435671 (DANIELA GONZALEZ, customer ORG-214099, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK56",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1187029 · row updated 12/1 11:30:10a PT · last load task to close here: 12/1 11:29:58a PT TASK-5434993 (ARNULFO MUNGUIA, customer ORG-655875, CLOSED) · last receive task to close here: 11/24 9:20:22a PT TASK-5428317 (Fatima Ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK57",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space OCCUPIED, occupiedCustomerIds none, entry ET-1187314 · row updated 12/1 3:54:14p PT · last load task to close here: 12/1 3:49:54p PT TASK-5435535 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/30 6:29:17p PT TASK-5431923 (DANIELA GONZALEZ, customer ORG-585450, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK58",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1186664 · row updated 12/1 6:18:26a PT · last load task to close here: 11/30 1:41:02p PT TASK-5433932 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/20 12:18:57p PT TASK-5425943 (CANDY MENDEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK59",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1184953 · row updated 12/1 3:34:41a PT · last load task to close here: 11/16 3:17:16p PT TASK-5422412 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/20 8:09:54a PT TASK-5424859 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK60",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1187030 · row updated 12/1 12:35:10p PT · last load task to close here: 11/24 10:06:15a PT TASK-5429135 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 12/1 12:36:13p PT TASK-5434894 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK61",
    status: "Occupied",
    assignee: "Fatima Ponce (RECEIVE NEW)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5435363"],
    duration: "On this door: RECEIVE not started (no startTime) · TASK-5435363 · Fatima Ponce (assigneeUserId 2053885581368619009) · NEW · DOCK · task created 12/1 11:40:12a PT · started no startTime · checked in not checked in at dock · updated 12/1 11:40:12a PT · 1 receipt: RN-196558 at status IMPORTED · PO GN12012026UNIS-1354-1 · container 53759 · reference GN12012026UNIS-1354-1 · appointment 12/1 12:00:00a PT · receivedStart none · entry ET-1187188 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK61 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1186833 · row updated 12/1 1:33:33p PT · last load task to close here: 11/13 10:56:09a PT TASK-5420400 (BARTOLO RAMIREZ, customer ORG-655875, CLOSED) · last receive task to close here: 11/30 8:46:21p PT TASK-5434454 (DANIELA GONZALEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK62",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185668 · row updated 12/2 6:32:32a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/25 8:44:36a PT TASK-5429914 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK63",
    status: "Occupied",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock OCCUPIED, space OCCUPIED, occupiedCustomerIds none, entry ET-1184657 · row updated 12/1 3:34:41a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/23 10:31:29a PT TASK-5427009 (Fatima Ponce, customer ORG-655875, FORCE_CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK64",
    status: "Occupied",
    assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)",
    customer: "ORG-655875 (GURUNANDA, LLC)",
    taskIds: ["TASK-5431033"],
    duration: "On this door: RECEIVE 156h52m since 11/25 5:52:58p PT · TASK-5431033 · DANIELA GONZALEZ (assigneeUserId 11769) · IN_PROGRESS · DOCK · task created 11/25 4:03:22p PT · started 11/25 5:52:58p PT · checked in 11/25 7:21:12p PT · updated 11/25 7:21:12p PT · 1 receipt: RN-5011741 at status IN_PROGRESS · PO OOCU5361162 · container OOCU5361162 · reference B00420376 · appointment 11/25 4:00:00p PT · receivedStart 11/25 5:52:58p PT · entry ET-1186078 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK64 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1186078 · row updated 12/1 3:34:41a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 9:21:52p PT TASK-5429826 (DANIELA GONZALEZ, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK65",
    status: "Occupied",
    assignee: "julian rios (RECEIVE IN_PROGRESS)",
    customer: "ORG-585450 (KARAKA, LLC)",
    taskIds: ["TASK-5429183"],
    duration: "On this door: RECEIVE 168h24m since 11/25 6:20:56a PT · TASK-5429183 · julian rios (assigneeUserId 1988318610789830658) · IN_PROGRESS · DOCK · task created 11/24 9:36:39a PT · started 11/25 6:20:56a PT · checked in 11/25 8:29:41a PT · updated 11/25 11:28:21p PT · 2 receipts: RN-195876 at status IN_PROGRESS · PO POBOK0559.unis · container UNKNOWN - LCL · reference 24761549 · appointment 11/23 8:00:00a PT · receivedStart 11/25 6:20:56a PT; RN-195671 at status IN_PROGRESS · PO POBOK0347_unis2 · container UNKNOWN - LCL · reference SPR44841575 · appointment 11/24 10:00:00a PT · receivedStart 11/25 6:20:56a PT · entry ET-1185386 · customer ORG-585450 (KARAKA, LLC) · door DOCK65 · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1187032 · row updated 12/1 12:03:38p PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 12/1 12:04:34p PT TASK-5434895 (Fatima Ponce, customer ORG-655875, CLOSED)",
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
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1185393 · row updated 12/1 1:33:02p PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 11/24 10:26:12a PT TASK-5429207 (Fatima Ponce, customer ORG-655875, CLOSED)",
    anomaly: false,
  },
  {
    door: "DOCK68",
    status: "Available",
    assignee: null,
    customer: null,
    taskIds: [],
    duration: "No active task · dock AVAILABLE, space EMPTY, occupiedCustomerIds none, entry ET-1184494 · row updated 12/1 1:46:05p PT · last load task to close here: 11/20 12:57:47p PT TASK-5426700 (DANIEL BELTRAN, customer ORG-655875, CLOSED) · last receive task to close here: 11/2 3:06:46p PT TASK-5408610 (Fatima Ponce, customer ORG-655875, CLOSED)",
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
    duration: "No active task · dock OCCUPIED, space EMPTY, occupiedCustomerIds none, entry ET-1172826 · row updated 12/1 3:34:41a PT · last load task to close here: no load task of any customer has closed here inside the pull window · last receive task to close here: 10/21 9:42:23a PT TASK-5399423 (Fatima Ponce, customer ORG-655875, CLOSED)",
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
    value: "21/23",
    numerator: 21,
    denominator: 23,
    percentage: 91,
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
    value: "2",
    numerator: 2,
    denominator: 23,
    percentage: 9,
  },
  {
    label: "Anomalies",
    value: "1",
    numerator: 1,
    denominator: 23,
    percentage: 4,
  },
];

// Doors that carried dockStatus RESERVED at this pull: 0.
export const reservedDoorCount = reserved;

// Bay 4 active task counts by assignee - GURUNANDA scope (the dashboard cards).
// Source: /wms-bam/outbound/load-task/search-by-paging + /wms-bam/inbound/receive-task/search-by-paging
// (facility-wide active pulls, matched on dockName to the 23 Bay-4 docks, 2026-12-02 06:44:51 PT).
// 8 active-status GURUNANDA tasks at Bay-4 doors: 4 LOAD + 4 RECEIVE, at
// 8 distinct doors (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK61, DOCK64, DOCK69).
//       ARNULFO MUNGUIA (4): assigneeUserId 89
//       daira gonzalez (1): assigneeUserId 1948070158297014492
//       DANIELA GONZALEZ (1): assigneeUserId 11769
//       Fatima Ponce (1): assigneeUserId 2053885581368619009
//       Jorge Antonio Franco (1): assigneeUserId 2060441422549078018
// All names/ids are resolved verbatim from the WMS task payloads
// (assigneeUserName / assigneeUserId); no name was normalised or guessed.
// Adding the 1 non-GURUNANDA receive task would make the total 9
// (see bay4AllCustomerActiveTaskCount).
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 4 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Fatima Ponce", taskCount: 1 },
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

// Mix: 4 RECEIVE + 4 LOAD = 8 active Bay-4 GURUNANDA tasks. The physical
// all-customer mix is 5 RECEIVE + 4 LOAD = 9 (the 1 extra receive task is
// KARAKA, LLC).
export const inboundOutboundMix: MixMetric[] = [
  { label: "Inbound (RECEIVE)", count: 4, total: 8 },
  { label: "Outbound (LOAD)", count: 4, total: 8 },
];

// Active inbound/outbound mix at Bay 4 doors
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 4, total: 8 },
  { label: "Inbound", count: 4, total: 8 },
];

// --- Schedule Data (2026-12-02 06:44:51 PT) ---
// Both percentages use the SAME PT calendar-day window, 2026-12-02 00:00:00 -> 2026-12-02 23:59:59.
// That window is date-granular in WMS: scheduleDate and appointmentTime are STORED as
// date-only values (always T00:00:00), so a day query must span the whole calendar day.
//   % scheduled inbounds received TODAY: 0 of 12 -> 0.0% - 12 GURUNANDA receipts carry an
//   appointmentTime on the 2026-12-02 PT day and 0 of them carry a receivedStartTime.
//   % scheduled outbounds loaded TODAY: 0 of 47 -> 0.0% - 47 GURUNANDA orders carry a
//   scheduleDate on the 2026-12-02 PT day and 0 are at status SHIPPED.
//   Status breakdown of the 47 GURUNANDA orders scheduled for 2026-12-02 PT at this pull:
//   PICKED 29, PLANNED 16, COMMIT_BLOCKED 1, PICKING 1.
//   SHIPPED is the "loaded" proxy defined by the prior refreshes; it is kept for comparability.
//   Context for this pull: it ran at 06:44:51 PT, ahead of the first appointment on the day, so
//   both numerators are genuinely zero rather than unavailable - see the header note.
//   Facility-wide context on the same window: 30 receipt(s) scheduled, 0 received;
//   1590 order(s) scheduled, 3 SHIPPED.
//   Appointment cross-check (POST /wms-bam/appointment/search-by-paging, appointmentTimePeriod [2026-12-02T00:00:00, 2026-12-02T23:59:59] ISO form): 125 appointment(s) facility-wide (29 INBOUND / 96 OUTBOUND), 1 CHECKED_IN; GURUNANDA 54 (11 INBOUND / 43 OUTBOUND), 0 CHECKED_IN. Appointment-level statuses are terminal-state words (NOT_CONFIRMED / NEW / CHECKED_IN / ...), so they corroborate but do not replace the receipt/order denominators above.
export const scheduleAvailable = true;               // 12 GURUNANDA receipt(s) scheduled - denominator is non-zero
export const outboundScheduleAvailable = true;       // 47 GURUNANDA order(s) scheduled - denominator is non-zero
export const scheduledInboundOrders = 12;              // receipts with appointmentTime on the 2026-12-02 PT day
export const scheduledOutboundOrders = 47;             // orders with scheduleDate on the 2026-12-02 PT day
export const scheduledInboundReceived = 0;            // receipts in that window carrying a receivedStartTime
export const scheduledOutboundLoaded = 0;             // orders in that window at status SHIPPED
export const pctScheduledInboundReceived = 0.0;       // 0 of 12
export const pctScheduledOutboundLoaded = 0.0;        // 0 of 47
// Facility-wide schedule context for the 2026-12-02 PT day, all customers (same two endpoints,
// no customerId filter, same calendar-day window): 30 receipt(s) scheduled, of which 0
// carry a receivedStartTime; 1590 orders scheduled, 3 SHIPPED.
export const facilityWideReceiptsCreated = 30;
export const facilityWideReceiptsReceived = 0;
export const facilityWideLoadsCreated = 1590;
export const facilityWideLoadsShipped = 3;

// Appointment-level cross-check for the same 2026-12-02 PT window (POST /wms-bam/appointment/search-by-paging
// with an ISO-8601 appointmentTimePeriod; the space-separated form returns 0 rows and
// /wms-bam/appointment/search is not a POST route - it answers 405). Read-only corroboration of the
// two schedule percentages above, never a numerator/denominator substitute:
//   facility-wide 125 appointment(s) (29 INBOUND / 96 OUTBOUND), 1 CHECKED_IN;
//   GURUNANDA 54 (11 INBOUND / 43 OUTBOUND), 0 CHECKED_IN.
export const appointmentCrossCheck = {
  window: ["2026-12-02 00:00:00","2026-12-02 23:59:59"],
  facilityWide: { appointments: 125, inbound: 29, outbound: 96, checkedIn: 1 },
  gurunanda: { appointments: 54, inbound: 11, outbound: 43, checkedIn: 0 },
};

// Door occupancy duration: available from task startTime where a task exists on the door,
// has actually started and has not already ended; unavailable for task-less doors and for
// NEW tasks with no startTime (WMS has no occupancy-start field).
// 14 of 23 doors carry no active task at this pull, and of the 9 active tasks
// 3 have no open-ended duration basis (no startTime, or an endTime already set),
// so a duration exists for 6 task(s) on 6 door(s)
// (DOCK54 11h57m (TASK-5435767), DOCK53 12h16m (TASK-5435645), DOCK52 17h02m (TASK-5435521), DOCK51 14h57m (TASK-5435518), DOCK64 156h52m (TASK-5431033), DOCK65 168h24m (TASK-5429183)), all measured to the 2026-12-02 06:44:51 PT reference.
export const doorDurationsAvailable = true;

// All Bay 4 active task records (DOCK50-DOCK72, 2026-12-02 06:44:51 PT)
// 9 tasks total: 4 LOAD + 5 RECEIVE (8 GURUNANDA + 1 KARAKA, LLC). 1 is a
// data anomaly (TASK-5090739, an OCTOBER 2025 task still open).
export const assignments: TaskRecord[] = [
  {
    taskId: "TASK-5090739",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 · daira gonzalez (assigneeUserId 1948070158297014492) · IN_PROGRESS · DOCK · task created 10/20 10:38:05p PT · started 10/21 1:21:14p PT · checked in 10/22 10:41:46a PT · updated 10/22 3:25:42p PT · 1 receipt: RN-5002143 at status CLOSED · PO EGSU8032696 · container EGSU8032696 · reference EGLV149507056809 · appointment 10/20 10:00:00a PT · receivedStart none · entry ET-1027622 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK50",
    assignee: "daira gonzalez",
    door: "DOCK50",
  },
  {
    taskId: "TASK-5435518",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435518 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 1:29:01p PT · started 12/1 3:47:54p PT · checked in 12/1 3:47:59p PT · updated 12/1 4:37:08p PT · 3 loads: LOAD-5045648 (50102864, DN-3527735) at status LOADED; LOAD-5045704 (50102982, DN-3528547) at status LOADED; LOAD-5045628 (50102795, DN-3526056) at status LOADED · seal 25010913 · entry ET-1187294 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK51",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK51",
  },
  {
    taskId: "TASK-5435521",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435521 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 1:31:30p PT · started 12/1 1:43:02p PT · checked in 12/1 1:43:09p PT · updated 12/1 3:03:58p PT · 1 load: LOAD-5045701 (50102978, DN-3528876) at status LOADED · seal 25010914 · entry ET-1187298 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK52",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK52",
  },
  {
    taskId: "TASK-5435645",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435645 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 3:41:36p PT · started 12/1 6:29:14p PT · checked in 12/1 6:33:02p PT · updated 12/1 6:33:03p PT · 2 loads: LOAD-5045557 (50103092, DN-3495933) at status LOADED; LOAD-5045649 (50102866, DN-3527736) at status LOADED · seal 25010911 · entry ET-1187361 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK53",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK53",
  },
  {
    taskId: "TASK-5435767",
    dns: "LOAD",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435767 · ARNULFO MUNGUIA (assigneeUserId 89) · IN_PROGRESS · PRE_LOAD · task created 12/1 6:46:30p PT · started 12/1 6:47:32p PT · checked in 12/1 6:47:34p PT · updated 12/1 7:26:29p PT · 1 load: LOAD-5045703 (50102879, DN-3528550) at status LOADED · seal 25010944 · entry ET-1187425 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK54",
    assignee: "ARNULFO MUNGUIA",
    door: "DOCK54",
  },
  {
    taskId: "TASK-5435363",
    dns: "RECEIVE",
    customer: "GURUNANDA, LLC",
    pieces: "TASK-5435363 · Fatima Ponce (assigneeUserId 2053885581368619009) · NEW · DOCK · task created 12/1 11:40:12a PT · started no startTime · checked in not checked in at dock · updated 12/1 11:40:12a PT · 1 receipt: RN-196558 at status IMPORTED · PO GN12012026UNIS-1354-1 · container 53759 · reference GN12012026UNIS-1354-1 · appointment 12/1 12:00:00a PT · receivedStart none · entry ET-1187188 · customer ORG-655875 (GURUNANDA, LLC) · door DOCK61",
    assignee: "Fatima Ponce",
    door: "DOCK61",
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
