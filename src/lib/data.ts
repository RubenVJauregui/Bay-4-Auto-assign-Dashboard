/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-13T22:38:29.346Z (2026-12-13 2:38:29 PM PT).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Surfaces: /wms/wms-location/search-by-paging (one `name` query per door, all 23 DOCKs);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (NEW /
 *   IN_PROGRESS / EXCEPTION facility-wide, 45 LOAD + 78 RECEIVE rows, then filtered to the 23
 *   DOCK location ids); /wms-bam/entry-ticket/search-by-paging (status "Window Checked In",
 *   paged in full - all 46,656 rows of that status were scanned across 47 pages, 3,030 of them
 *   on the 23 Bay-4 doors); /wms-bam/appointment/search-by-paging (appointmentTimePeriod
 *   2026-12-13 PT, plus 2026-12-12 and 2026-12-11 for context, and 2026-12-14 / 2026-12-15 for
 *   the forward-context note); /wms-bam/outbound/order/search-by-paging (PLANNED, GURUNANDA);
 *   closed-task sweep on both task endpoints via endTimeFrom / endTimeTo.
 *
 * TIMESTAMP SEMANTICS - unchanged: with the `item-time-zone: America/Los_Angeles` header (what
 *   src/lib/wms-loader.ts sends) WISE returns FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Every timestamp below was normalised explicitly and is printed as PT - do NOT apply
 *   another zone shift.
 *
 * DEFINITIONS IN FORCE (unchanged from the previous snapshot):
 *   DOOR OCCUPANCY - a door is OCCUPIED when an entry ticket whose OWN dock field is that door is
 *     still "Window Checked In" AND the work behind it is still open: the ticket's own
 *     loadTask/receiveTask when WISE returns one, otherwise an open task (NEW / IN_PROGRESS /
 *     EXCEPTION) on the same door naming the ticket's entry id or carrying one of its receipt /
 *     load numbers. A ticket whose referencing tasks are all CLOSED / FORCE_CLOSED is "ticket open
 *     / work closed", NOT occupancy. The dock-master `dockStatus` flag is NOT used for the KPI
 *     because it is stale; disagreements are flagged as anomalies and the flag count is published
 *     separately as dockFlagOccupiedCount. Both readings are published, neither is substituted.
 *     AT THIS SNAPSHOT: 10 of 23 doors occupied. The flag reads OCCUPIED on 16 doors, only 8 of
 *     which carry live work; 2 live-occupied doors (DOCK58, DOCK61) are not flagged OCCUPIED.
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (2 at this snapshot - DOCK50, DOCK56); Available = everything else, including doors whose
 *     flag still reads OCCUPIED with no live job (flagged anomaly = true rather than reported as
 *     occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 12 active = 7 RECEIVE +
 *     5 LOAD on 11 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry NO
 *     dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time.
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 10 of 23 = 43.5%
 *     (DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK67, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 16 of 23 (2 doors at RESERVED).
 *   - Active Bay-4 tasks: 12 = 7 RECEIVE + 5 LOAD on 11 doors. GURUNANDA scope 10;
 *     ORG-585450 (KARAKA, LLC) 2.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 10 = ARNULFO MUNGUIA 5, DANIELA GONZALEZ 3, daira gonzalez 1, Jorge Antonio Franco 1.
 *   - Assignments by assignee, all customers: 12 = ARNULFO MUNGUIA 6, DANIELA GONZALEZ 3, daira gonzalez 1, Jorge Antonio Franco 1, julian rios 1.
 *   - Appointments 2026-12-13 PT (facility-wide): 1 = 1 INBOUND + 0 OUTBOUND + 0 CANCEL-led.
 *     A Sunday, and this pull lands at 2026-12-13 2:38 PM PT, so the day is still ahead of the
 *     facility's shift: the single inbound appointment (APPT-6048707, WILL CALL) is NOT_CONFIRMED
 *     and the receipt behind it (RN-5012089) is still IMPORTED.
 *     GURUNANDA subset: 1 = 1 IN + 0 OUT.
 *   - % scheduled inbounds received: 0 of 1 = 0% (incl. IN_PROGRESS: 0 of 1 = 0%).
 *   - % scheduled outbounds loaded: NOT COMPUTABLE - 0 scheduled OUTBOUND appointments exist at
 *     this snapshot, so there is no denominator. 0 of 0 is published rather than a rate.
 *   - GURUNANDA: inbounds received 0 of 1; outbounds loaded 0 of 0 (not computable).
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 128.
 *   - Bay-4 tasks closed on 2026-12-13 PT: 0 = 0 LOAD + 0 RECEIVE. The sweep used the
 *     server-side end-time filter on both task endpoints - endTimeFrom / endTimeTo on load-task
 *     (0 closed LOADs facility-wide) and endTimePeriod on receive-task (0
 *     closed RECEIVEs facility-wide) - so nothing ended today on these 23 doors. The same two
 *     filters read 1 closed LOAD and 3 closed RECEIVE for 2026-12-12, which reproduces the
 *     previous snapshot's facility-wide count exactly and confirms both filters are honoured.
 *     NOTE: these two endpoints do NOT accept the same parameter - load-task ignores endTimePeriod
 *     (returns all 22,845 closed loads) and receive-task ignores endTimeFrom / endTimeTo (returns all
 *     15,639 closed receipts), so each endpoint was queried with the filter it actually honours and
 *     the result was confirmed against the row endTimes.
 *   - PULL TIMING: 2026-12-13 2:38 PM PT, still pre-shift, so both schedule rates are pre-shift figures,
 *     not results. 2026-12-11 PT (the last completed day that carried a scheduled OUTBOUND set) is
 *     published as priorOperatingDaySchedule for comparison: inbounds 5 of 29
 *     (17.2%), outbounds 98 of 111 (88.3%).
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - % scheduled outbounds loaded for 2026-12-13 PT: zero scheduled outbound appointments at the
 *     snapshot, so the rate has no denominator. 2026-12-11 PT (88.3%) is published separately as
 *     priorOperatingDaySchedule and is never substituted into today's KPI.
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped at 6,200 rows per task type); prior reconciliation figures carried
 *     forward, rederived: false.
 *   - Door-scoped completion has no sample today: no task at these 23 doors carries a 2026-12-13 PT
 *     start time and none has closed, so the rate is published with a 0 denominator, not as 0%.
 *   - The appointment list's own date filter is a no-op, but `appointmentTimePeriod` IS honoured
 *     and was used to read each day directly (1 / 3 / 140 rows).
 *   - The entry-ticket endpoint accepts no dock filter (dockId / dockIds / locationId / locationIds /
 *     dockName are all ignored and still return all 46,656 rows - re-tested on this pull), so the
 *     full "Window Checked In" population was paged 47 times at 1,000 rows and filtered client side
 *     on each ticket's own dock field. Paging is driven by `currentPage` - `pageNum`, `pageIndex`,
 *     `page` and `pageNo` are silently ignored. pageSize 2,000 started returning HTTP 502 at page 3
 *     on this pull, so 1,000 was used throughout; every page returned a full 1,000 unique ids until
 *     the final page (656), and all 46,656 unique ticket ids were collected, matching the
 *     endpoint's own totalCount, so the scan is complete.
 *
 * RE-CHECKED IN THIS PULL (2026-12-13 2:38 PM PT)
 *   - CROSS-CHECK: this pull reproduces the previous snapshot of 2026-12-13 11:57:36 AM PT on every
 *     door-level figure - 10 of 23 doors occupied by the same 10 doors, 12 active tasks
 *     (7 RECEIVE + 5 LOAD) on the same 11 doors, the same 12 task ids, the same assignee
 *     counts, 1 IN : 0 OUT appointments today, outbounds not computable, 128 planned
 *     GURUNANDA orders, and the same 2026-12-11 baseline (5 of 29 in, 98 of 111 out).
 *     Every per-door "Window Checked In" count is also identical (the 23 doors carry 3,030 tickets
 *     between them, 3,019 of them with the work already closed - 46,656 facility-wide WCI less
 *     the 11 live tickets on these doors). The 2026-12-11 outbound side re-derives to exactly
 *     111 loads, 98 at SHIPPED/LOADED ({"SHIPPED":81,"NEW":12,"LOADED":17,"CANCELLED":1}), and the inbound
 *     receipts to exactly {"IMPORTED":13,"CLOSED":4,"IN_PROGRESS":8,"TASK_COMPLETED":1,"OPEN":3} - byte-identical to the previous
 *     snapshot, which is the cross-check that the refresh is clean.
 *   - WHAT DID MOVE: occupancy age, and only occupancy age. All ten occupied doors advanced by
 *     exactly the 2h 40m 53s between the two snapshots; no Bay-4 task opened, closed, moved or
 *     changed assignee, no truck checked in or out on these 23 doors, and the dock-master flag on
 *     every door still reads what it read at the previous snapshot (16 OCCUPIED + 2 RESERVED + 5
 *     AVAILABLE, 12 anomalies). This refresh therefore reports a genuinely unchanged floor, not a
 *     re-published one: every count below was re-derived from WISE in this pull.
 *   - DURATION RE-DERIVED, NOT CARRIED: every occupied door's duration is recomputed from its own
 *     earliest qualifying ticket window check-in -> this snapshot (2026-12-13 2:38 PM PT) as REAL
 *     elapsed time: each PT wall-clock stamp is first resolved to its actual instant with its own
 *     UTC offset, then subtracted. Measured against master's previous stamp, all ten occupied doors
 *     advanced by exactly the 2h 40m 53s that had elapsed (e.g. DOCK51 2d 2h 44m -> 2d 5h 25m, DOCK67
 *     1d 17h 43m -> 1d 20h 24m, DOCK52 1d 19h 22m -> 1d 22h 2m). DOCK69 advanced by the same
 *     2h 40m 53s but its span still crosses the 2026-11-01 PT fall-back: the check-in
 *     2026-09-30 10:46:50 is -07:00 PDT while this snapshot is -08:00 PST, so one hour repeats and
 *     the true elapsed time is 74d 4h 51m. Subtracting the two PT wall-clock strings instead gives
 *     74d 3h 51m - exactly 1h short - and that naive figure must not be used for this door.
 *     No door's occupancy age was hardcoded or incremented by an assumed interval.
 *   - "Guru live out / in assign to Arnulfo" filter re-verified: NOT a stored WISE task name (no WMS
 *     field carries YMS task names). It remains a documented OPERATIONAL filter - customer
 *     GURUNANDA (ORG-655875) + assignee ARNULFO MUNGUIA (userId 89), LOAD (live out) / RECEIVE
 *     (live in) at DOCK50-DOCK72 - and every count it produces is listed in namedTaskResolution.
 *   - All 23 dock locations re-read one by one from `wms/wms-location/search-by-paging`, which is
 *     the ONLY endpoint found that populates `dockStatus` / `spaceStatus` /
 *     `occupiedCustomerIds`. `/wms-bam/location/dock/search-by-paging` returns the dock rows
 *     without those fields (they read undefined), so it can NOT be used for the flag rule.
 *     Read here: 16 OCCUPIED + 2 RESERVED + 5 AVAILABLE = 23. The 2 RESERVED doors are DOCK50 and DOCK56.
 *   - A ticket counts as registered to a door only when the ticket's OWN dock field matches. The
 *     dock-master `entryId` link is wrong on DOCK57 (-> DOCK59's ticket ET-1192638) and DOCK71
 *     (-> DOCK63's ticket ET-1182729); those doors were read from their own tickets instead. On
 *     DOCK50, DOCK56, DOCK58 the dock-master entryId (ET-1192518, ET-1192494, ET-1192489) is not
 *     among that door's currently checked-in tickets (checked out), so the link points at nothing
 *     live. DOCK65 (ET-1190622) and DOCK72 (ET-1185321) point at their own door's tickets, but at
 *     checked-out ones rather than the live ticket; the live ticket is what sets the duration.
 *   - Load status casing is mixed in WISE ("Shipped" / "SHIPPED", "Loaded" / "LOADED"), so every
 *     status comparison is upper-cased before matching.
 *
 * KNOWN ANOMALIES (kept visible, never excluded from a count; 12 doors flagged:
 *   DOCK50, DOCK57, DOCK58, DOCK59, DOCK60, DOCK61, DOCK62, DOCK66, DOCK69, DOCK70, DOCK71, DOCK72)
 *   - Flag OCCUPIED with no live job (8): DOCK57, DOCK59, DOCK60, DOCK62, DOCK66, DOCK70, DOCK71, DOCK72.
 *   - Live-occupied while the flag is not OCCUPIED (2): DOCK58 (AVAILABLE), DOCK61 (AVAILABLE).
 *   - Open work with no checked-in ticket: DOCK50 (TASK-5090739, whose own entryId ET-1027622 is not in "Window Checked In"; the dock-master entryId ET-1192518 is not among this door's checked-in tickets either) - the door is NOT counted occupied.
 *   - dock-master entryId registered to another door's ticket (2): DOCK57, DOCK71.
 *   - Two live tickets on one door: DOCK69 (ET-1162686 checked in 2026-09-30 10:46, ET-1192740 checked in 2026-12-11 22:48).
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

export const TOTAL_DOORS = 23;

export const snapshotAsOf = {
  utc: "2026-12-13T22:38:29.346Z",
  localPT: "2026-12-13 2:38:29 PM PT",
  dayPT: "2026-12-13",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 128;
export const plannedGurunandaOrderCountRederived = true;

// Door Utilisation - all 23 doors. Occupied 10 - Reserved 2 - Available 11 - stale-ticket doors 13
// (every non-occupied door carries only ticket-open/work-closed tickets) - clear 0. Durations run
// from each occupied door's earliest live ticket window check-in to the snapshot; doors without
// live occupancy carry no duration. "N stale tickets" counts this door's "Window Checked In"
// tickets whose work is already closed; the door's live ticket(s) are counted separately.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Reserved", assignee: "daira gonzalez (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5090739"],
    duration: "No live occupancy (ticket open / work closed) - dock RESERVED, space OCCUPIED - 1 open task: TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - TASK-5090739's own entryId ET-1027622 is not in Window Checked In - 174 stale tickets - dock-master entryId ET-1192518 is not among this door's currently checked-in tickets (checked out) - ANOMALY: open work with no checked-in ticket",
    anomaly: true },
  { door: "DOCK51", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445095"],
    duration: "2d 5h 25m occupied (entry ET-1192251 window check-in 2026-12-11 09:12 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5445095 ARNULFO MUNGUIA LOAD IN_PROGRESS - 170 stale tickets",
    anomaly: false },
  { door: "DOCK52", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445734"],
    duration: "1d 22h 2m occupied (entry ET-1192618 window check-in 2026-12-11 16:35 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445734 ARNULFO MUNGUIA LOAD IN_PROGRESS - 215 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445709"],
    duration: "1d 22h 53m occupied (entry ET-1192590 window check-in 2026-12-11 15:44 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5445709 ARNULFO MUNGUIA LOAD IN_PROGRESS - 210 stale tickets",
    anomaly: false },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445265"],
    duration: "2d 3h 43m occupied (entry ET-1192349 window check-in 2026-12-11 10:55 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5445265 ARNULFO MUNGUIA LOAD IN_PROGRESS - 237 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445706"],
    duration: "1d 23h 3m occupied (entry ET-1192576 window check-in 2026-12-11 15:34 PT) - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5445706 ARNULFO MUNGUIA LOAD IN_PROGRESS - 240 stale tickets",
    anomaly: false },
  { door: "DOCK56", status: "Reserved", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock RESERVED, space OCCUPIED - 0 open task(s) - 218 stale tickets - dock-master entryId ET-1192494 is not among this door's currently checked-in tickets (checked out)",
    anomaly: false },
  { door: "DOCK57", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 186 stale tickets - dock-master entryId ET-1192638 is registered to DOCK59, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId ET-1192638 on another door's ticket",
    anomaly: true },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5438792"],
    duration: "9d 5h 53m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT) - dock AVAILABLE, space OCCUPIED - 1 open task: TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 141 stale tickets - dock-master entryId ET-1192489 is not among this door's currently checked-in tickets (checked out) - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK59", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - dock-master entryId ET-1192638 points at this door's ticket whose work is already closed, not the live ticket - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 124 stale tickets - dock-master entryId ET-1192602 points at this door's ticket whose work is already closed, not the live ticket - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5443625"],
    duration: "3d 23h 9m occupied (entry ET-1191293 window check-in 2026-12-09 15:29 PT) - dock AVAILABLE, space EMPTY - 1 open task: TASK-5443625 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 89 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - dock-master entryId ET-1191709 points at this door's ticket whose work is already closed, not the live ticket - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 98 stale tickets - dock-master entryId ET-1188984 points at this door's ticket whose work is already closed, not the live ticket",
    anomaly: false },
  { door: "DOCK64", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 104 stale tickets - dock-master entryId ET-1192619 points at this door's ticket whose work is already closed, not the live ticket",
    anomaly: false },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "19d 5h 1m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5429183 julian rios RECEIVE IN_PROGRESS - 119 stale tickets - dock-master entryId ET-1190622 points at this door's ticket whose work is already closed, not the live ticket",
    anomaly: false },
  { door: "DOCK66", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 101 stale tickets - dock-master entryId ET-1192599 points at this door's ticket whose work is already closed, not the live ticket - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK67", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445794"],
    duration: "1d 20h 24m occupied (entry ET-1192659 window check-in 2026-12-11 18:13 PT) - dock OCCUPIED, space EMPTY - 1 open task: TASK-5445794 DANIELA GONZALEZ RECEIVE IN_PROGRESS - 104 stale tickets",
    anomaly: false },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 84 stale tickets - dock-master entryId ET-1192699 points at this door's ticket whose work is already closed, not the live ticket",
    anomaly: false },
  { door: "DOCK69", status: "Occupied", assignee: "DANIELA GONZALEZ (RECEIVE IN_PROGRESS) + Jorge Antonio Franco (RECEIVE NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445838","TASK-5381972"],
    duration: "74d 4h 51m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT) - dock OCCUPIED, space EMPTY - 2 open tasks: TASK-5445838 DANIELA GONZALEZ RECEIVE IN_PROGRESS; TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 2 live tickets: ET-1162686 (2026-09-30 10:46), ET-1192740 (2026-12-11 22:48) - 69 stale tickets - ANOMALY: two live tickets on the door",
    anomaly: true },
  { door: "DOCK70", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 63 stale tickets - dock-master entryId ET-1189891 points at this door's ticket whose work is already closed, not the live ticket - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK71", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 44 stale tickets - dock-master entryId ET-1182729 is registered to DOCK63, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId ET-1182729 on another door's ticket",
    anomaly: true },
  { door: "DOCK72", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 31 stale tickets - dock-master entryId ET-1185321 points at this door's ticket whose work is already closed, not the live ticket - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

export const kpiMetrics: KpiMetric[] = [
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 43.5 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 47.8 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 47.8 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 52.2 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 16; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 2; // `dockStatus` = RESERVED, flag only (DOCK50, DOCK56)
export const dockFlagMatchingLive = 8; // flagged OCCUPIED and live: DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK65, DOCK67, DOCK69
export const doorsOccupiedLive = 10;
// Every non-occupied door (23 - 10 = 13) carries only tickets whose work is already closed.
export const doorsTicketOpenWorkClosed = 13;
export const doorsOpenTaskNoTicket = 1; // DOCK50
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 12 total = 7 RECEIVE + 5 LOAD on 11 doors (DOCK50, DOCK51, DOCK52, DOCK53, DOCK54, DOCK55, DOCK58, DOCK61, DOCK65, DOCK67, DOCK69).
// GURUNANDA scope 10; ORG-585450
// (KARAKA, LLC) 2.
export const bay4AllCustomerActiveTaskCount = 12;
export const bay4AllCustomerActiveReceiveCount = 7;
export const bay4AllCustomerActiveLoadCount = 5;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 10. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 5 },
  { name: "DANIELA GONZALEZ", taskCount: 3 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 12 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 6 },
  { name: "DANIELA GONZALEZ", taskCount: 3 },
  { name: "daira gonzalez", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "julian rios", taskCount: 1 },
];

// All-time assignment counts - preserved from the prior baseline (Jul 13 2026). NOT re-pulled by
// this refresh (all-time closed-task history is outside the reachable paging window); carried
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-13 PT: 1 inbound : 0 outbound
// of 1 appointments that are NOT CANCEL (0 CANCEL-led, of 1 rows pulled). Appointment-level and
// facility-wide by necessity - appointments carry no dock/bay field, so no Bay-4-scoped version
// exists. Labels stay exactly "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 0, total: 1 },
  { label: "Inbound", count: 1, total: 1 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 0, total: 1 },
  { label: "Inbound", count: 1, total: 1 },
];

// Surrounding days, re-read by this pull (CANCEL-led rows excluded).
export const appointmentDayContext = {
  dayPT: "2026-12-13",
  day: { inbound: 1, outbound: 0, total: 1 },
  carriedForward: {
    "2026-12-12": { inbound: 3, outbound: 0, total: 3 },
    "2026-12-11": { inbound: 29, outbound: 111, total: 140 },
  },
  note: "2026-12-12 (3 rows) and 2026-12-11 (140 rows) were re-read by this pull, not carried forward. 2026-12-13 PT is a Sunday and the pull lands at 2026-12-13 2:38 PM PT, still pre-shift: 1 inbound appointment, 0 outbound appointments. The facility books no OUTBOUND appointments at all across the 2026-12-12 / 2026-12-13 weekend (0 each), so no weekend outbound rate has a denominator; the next outbound-bearing days are 2026-12-14 (107) and 2026-12-15 (67), which were not used for any rate on this page.",
} as const;

// Mix of the 12 ACTIVE Bay-4 tasks (door-scoped, physical): 5 LOAD (outbound) + 7 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 5, total: 12 },
  { label: "Inbound", count: 7, total: 12 },
];

// Schedule Data - facility-wide, 2026-12-13 PT. Denominators are the day's appointment counts
// (CANCEL-led excluded), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 1 scheduled INBOUND appointment today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is 1, so the rate is computed and published as 0 of 1.";
export const outboundScheduleAvailable = false; // 0 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 1;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 0;
export const scheduledOutboundLoaded = 0;
export const pctScheduledInboundReceived = 0.0;
// 0 of 0: there is no scheduled OUTBOUND appointment on 2026-12-13 PT at this snapshot, so this
// a published zero with a zero denominator, NOT a 0% performance figure. Do not substitute the
// 2026-12-11 rate (88.3%, in priorOperatingDaySchedule) into today's KPI.
export const pctScheduledOutboundLoaded = 0.0;
// Receipt at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 0;
export const pctScheduledInboundReceivedIncludingInProgress = 0.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 1;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 0;
export const gurunandaScheduledOutboundLoaded = 0;
// 0 of 0 for the same reason as the facility-wide outbound rate above.
export const pctGurunandaScheduledOutboundLoaded = 0.0;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-12 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate. A Saturday: 3 inbound appointments carrying
// exactly one receipt each, all still IMPORTED, so the strict inbound rate is 0 of 3 = 0%; and ZERO scheduled
// outbound appointments, so pctOutboundLoaded has no denominator and is published as null rather
// than as a 0% result. 2026-12-11 (the last completed day that carried a scheduled outbound set)
// is in priorOperatingDaySchedule and is never merged into this object.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-12",
  inboundOrders: 3,
  inboundReceived: 0,
  pctInboundReceived: 0.0,
  inboundStatusBreakdown: {"IMPORTED":3},
  outboundOrders: 0,
  outboundLoaded: 0,
  pctOutboundLoaded: null,
  note: "re-read on 2026-12-13 2:38 PM PT - inbound 0 of 3 = 0% strict (0 of 3 = 0% including IN_PROGRESS); the day's 3 inbound appointments carry exactly one receipt each and all 3 are still IMPORTED, i.e. none of the scheduled inbound trucks was received; outbound 0 of 0 - the day carried no scheduled OUTBOUND appointment at all, so no outbound rate is published for it",
} as const;
export const lastBookedDayScheduleRederived = true;

// Last completed operating day that actually carried a scheduled OUTBOUND set (2026-12-11 PT) -
// re-read by this pull, kept in its own object so the 88.3% outbound figure can never be read as
// today's or as last night's result. The strict inbound count is 5 of 29: the 29 inbound
// appointments carry {"IMPORTED":13,"CLOSED":4,"IN_PROGRESS":8,"TASK_COMPLETED":1,"OPEN":3}. The outbound side is 98 of 111 loads at SHIPPED or
// LOADED ({"SHIPPED":81,"NEW":12,"LOADED":17,"CANCELLED":1}).
export const priorOperatingDaySchedule = {
  dayPT: "2026-12-11",
  inboundOrders: 29,
  inboundReceived: 5,
  pctInboundReceived: 17.2,
  inboundStatusBreakdown: {"IMPORTED":13,"CLOSED":4,"IN_PROGRESS":8,"TASK_COMPLETED":1,"OPEN":3},
  outboundOrders: 111,
  outboundLoaded: 98,
  pctOutboundLoaded: 88.3,
  note: "re-read on 2026-12-13 2:38 PM PT and byte-identical to the previous snapshot's re-derivation of the same day - the strongest available cross-check that this refresh used the same definitions; inbound 5 of 29 = 17.2% strict (13 of 29 = 44.8% including IN_PROGRESS), outbound 98 of 111 = 88.3%",
} as const;
export const priorOperatingDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not computable at this snapshot: 2026-12-13 PT carries 0 scheduled OUTBOUND appointments facility-wide, so the loaded rate has no denominator. 0 of 0 is published instead of a percentage; the last completed day that carried an outbound set (2026-12-11) is 98 of 111 = 88.3% and is published separately in priorOperatingDaySchedule.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 1 inbound appointment's receipt: {"IMPORTED":1}. There are no
// outbound appointments at this snapshot, so there is no load status mix to publish for today.
export const facilityWideReceiptsCreated = 1; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 0; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 0; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-13T00:00:00", "2026-12-13T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 1, inbound: 1, outbound: 0, cancelLed: 0 },
  statusBreakdown: {
    inbound: {"NOT_CONFIRMED":1},
    outbound: {},
  },
  gurunanda: { appointments: 1, inbound: 1, outbound: 0 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks. No task at these 23 doors carries
// a 2026-12-13 PT start time and none has closed, so both sides are published with a zero
// denominator instead of being rendered as a 0% completion rate.
const loadStartedToday = 0;
const loadStartedTodayClosed = 0;
const receiveStartedToday = 0;
const receiveStartedTodayClosed = 0;
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: true,
  load: {
    startedToday: loadStartedToday,
    closed: loadStartedTodayClosed,
    inProgress: loadStartedToday - loadStartedTodayClosed,
    pctClosed: loadStartedToday ? Math.round((loadStartedTodayClosed / loadStartedToday) * 1000) / 10 : null,
  },
  receive: {
    published: true,
    startedToday: receiveStartedToday,
    closed: receiveStartedTodayClosed,
    inProgress: receiveStartedToday - receiveStartedTodayClosed,
    pctClosed: receiveStartedToday ? Math.round((receiveStartedTodayClosed / receiveStartedToday) * 1000) / 10 : null,
    reason: "no receive task at these doors carries a 2026-12-13 PT start time, so the denominator is zero",
  },
  reason: "no sample yet: the snapshot is 2026-12-13 2:38 PM PT on 2026-12-13 and no task start and no closure is recorded at these 23 doors on the day; published with its zero denominators rather than as a 0% rate",
};

// Closed GURUNANDA tasks at Bay-4 docks, ALL TIME. NOT re-derived by this pull (the reachable
// closed-task window is capped at 6,200 rows per task type), so these remain the prior
// reconciliation figures.
export const closedGurunandaAtBay4AllTime = { load: 3219, receive: 739 };
export const closedGurunandaAtBay4Rederived = false;

// Assigned Activity - the task named "Guru live out / in assign to Arnulfo" / Bay 4. The phrase is
// NOT a stored WISE task name; it is resolved here as an explicit operational filter and every
// count it produces is listed, so the interpretation can be audited:
//   customer = GURUNANDA, LLC (ORG-655875) AND assignee = ARNULFO MUNGUIA (userId 89)
//   AND door in DOCK50-DOCK72, split LOAD (live out) / RECEIVE (live in).
export const namedTaskResolution = {
  taskName: "Guru live out / in assign to Arnulfo",
  storedWiseField: false,
  resolutionMethod: "operational filter (customer GURUNANDA + assignee ARNULFO MUNGUIA + Bay-4 doors), not a stored task name",
  liveOut: 5,
  liveIn: 0,
  liveOutTaskIds: ["TASK-5445734","TASK-5445709","TASK-5445706","TASK-5445265","TASK-5445095"],
  liveInTaskIds: [],
  closedToday: 0,
  closedTodayOut: 0,
  closedTodayIn: 0,
  closedTodayTaskIds: [],
  transactionsToday: 5,
  arnulfoLiveBay4Tasks: 6,
  arnulfoLiveBay4Gurunanda: 5,
  arnulfoLiveBay4OtherCustomers: 1,
  gurunandaLiveBay4Load: 5,
  gurunandaLiveBay4Receive: 5,
  gurunandaLiveBay4Total: 10,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's other live Bay-4 task (TASK-5438792 DOCK58) belongs to KARAKA, LLC and sits outside the GURUNANDA scope. No Bay-4 task closed on 2026-12-13 PT before this 2026-12-13 2:38 PM PT snapshot (closed LOAD and RECEIVE sets were swept server-side on endTime and nothing ends today on these doors), so the named filter's transaction count for the day is 5 = 5 live out + 0 live in + 0 closed.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (10 of 10). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 12 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-13 2:38 PM PT: 5 LOAD + 7
// RECEIVE (10 GURUNANDA + 2 other customer). Anomalies on these rows are kept in place and flagged,
// never dropped or reassigned.
export const assignments: TaskRecord[] = [
  { taskId: "TASK-5090739", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 - daira gonzalez (assigneeUserId 1948070158297014492) - IN_PROGRESS - RECEIVE - start 2025-10-21 13:21 - receipt(s): RN-5002143 (CLOSED) - customer ORG-655875 - door DOCK50",
    assignee: "daira gonzalez", door: "DOCK50" },
  { taskId: "TASK-5445095", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445095 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 15:58 - load(s): LOAD-5046661 (all LOADED) - customer ORG-655875 - door DOCK51",
    assignee: "ARNULFO MUNGUIA", door: "DOCK51" },
  { taskId: "TASK-5445734", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445734 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 17:09 - load(s): LOAD-5046749 (all LOADED) - customer ORG-655875 - door DOCK52",
    assignee: "ARNULFO MUNGUIA", door: "DOCK52" },
  { taskId: "TASK-5445709", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445709 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 15:46 - load(s): LOAD-5046663 (all LOADED) - customer ORG-655875 - door DOCK53",
    assignee: "ARNULFO MUNGUIA", door: "DOCK53" },
  { taskId: "TASK-5445265", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445265 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 15:04 - load(s): LOAD-5046755, LOAD-5046666, LOAD-5046757, LOAD-5046756, LOAD-5046758 (all LOADED) - customer ORG-655875 - door DOCK54",
    assignee: "ARNULFO MUNGUIA", door: "DOCK54" },
  { taskId: "TASK-5445706", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445706 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 17:53 - load(s): LOAD-5046660 (all LOADED) - customer ORG-655875 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07 10:27 - receipt(s): RN-194357 (IN_PROGRESS) - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5443625", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5443625 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-10 21:23 - receipt(s): RN-5011851 (IN_PROGRESS) - customer ORG-655875 - door DOCK61",
    assignee: "DANIELA GONZALEZ", door: "DOCK61" },
  { taskId: "TASK-5429183", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5429183 - julian rios (assigneeUserId 1988318610789830658) - IN_PROGRESS - RECEIVE - start 2026-11-25 06:20 - receipt(s): RN-195876, RN-195671 (IN_PROGRESS) - customer ORG-585450 - door DOCK65",
    assignee: "julian rios", door: "DOCK65" },
  { taskId: "TASK-5445794", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445794 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-11 18:14 - receipt(s): RN-5012092 (IN_PROGRESS) - customer ORG-655875 - door DOCK67",
    assignee: "DANIELA GONZALEZ", door: "DOCK67" },
  { taskId: "TASK-5381972", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 - Jorge Antonio Franco (assigneeUserId 2060441422549078018) - NEW - RECEIVE - start no startTime - receipt(s): RN-5010583 (IMPORTED) - customer ORG-655875 - door DOCK69",
    assignee: "Jorge Antonio Franco", door: "DOCK69" },
  { taskId: "TASK-5445838", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445838 - DANIELA GONZALEZ (assigneeUserId 11769) - IN_PROGRESS - RECEIVE - start 2026-12-11 22:50 - receipt(s): RN-5011857 (IN_PROGRESS) - customer ORG-655875 - door DOCK69",
    assignee: "DANIELA GONZALEZ", door: "DOCK69" },
];
