/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-14T17:55:52.535Z (2026-12-14 9:55:52 AM PT).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   Surfaces: /wms/wms-location/search-by-paging (one `name` query per door, all 23 DOCKs);
 *   /wms-bam/outbound/load-task + /wms-bam/inbound/receive-task search-by-paging (NEW /
 *   IN_PROGRESS / EXCEPTION facility-wide, 53 LOAD + 96 RECEIVE rows, then filtered to the 23
 *   DOCK location ids); /wms-bam/entry-ticket/search-by-paging (status "Window Checked In",
 *   paged in full - all 46,704 rows of that status were scanned across 47 pages at 1,000 rows,
 *   3,034 of them on the 23 Bay-4 doors); /wms-bam/appointment/search-by-paging
 *   (appointmentTimePeriod 2026-12-14 PT, plus 2026-12-13, 2026-12-12 and 2026-12-11 for context,
 *   and 2026-12-15 for the forward-context note; receipt / load statuses read off each
 *   appointmentAction); /wms-bam/outbound/order/search-by-paging (PLANNED, GURUNANDA);
 *   closed-task sweep on both task endpoints via endTimeFrom / endTimeTo and endTimePeriod.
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
 *     AT THIS SNAPSHOT: 7 of 23 doors occupied (DOCK51, DOCK53, DOCK55, DOCK58, DOCK64, DOCK65, DOCK69). The flag
 *     reads OCCUPIED on 11 doors, only 3 of which carry live work (DOCK58, DOCK64, DOCK65);
 *     4 live-occupied doors (DOCK51, DOCK53, DOCK55, DOCK69) are not flagged OCCUPIED.
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (2 at this snapshot - DOCK50, DOCK54); Available = everything else, including
 *     doors whose flag still reads OCCUPIED with no live job (flagged anomaly = true rather than
 *     reported as occupied).
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 10 active =
 *     7 RECEIVE + 3 LOAD on 8 doors.
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry NO
 *     dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time, measured as
 *     real elapsed time (each PT wall-clock stamp resolved with its own UTC offset before
 *     subtraction - see the DOCK69 note).
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 7 of 23 = 30.4%
 *     (DOCK51, DOCK53, DOCK55, DOCK58, DOCK64, DOCK65, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 11 of 23 (2 doors at RESERVED).
 *   - Active Bay-4 tasks: 10 = 7 RECEIVE + 3 LOAD on 8 doors.
 *     GURUNANDA scope 5; ORG-585450 (KARAKA, LLC) 5.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 5 = ARNULFO MUNGUIA 3, Jorge Antonio Franco 1,
 *     daira gonzalez 1.
 *   - Assignments by assignee, all customers: 10 = ARNULFO MUNGUIA 7, daira gonzalez 1,
 *     Jorge Antonio Franco 1, julian rios 1.
 *   - Appointments 2026-12-14 PT (facility-wide): 142 rows, 1 CANCEL-led excluded -> 141 =
 *     29 INBOUND + 112 OUTBOUND.
 *     A Monday; this pull lands at 2026-12-14 9:55:52 AM PT, roughly 1.5 h into the shift, so both
 *     schedule rates are in-progress figures, not results.
 *     GURUNANDA subset: 25 = 5 IN + 20 OUT.
 *   - % scheduled inbounds received: 0 of 29 = 0.0%
 *     (incl. IN_PROGRESS: 15 of 29 = 51.7%).
 *   - % scheduled outbounds loaded: 11 of 112 = 9.8% (load statuses
 *     {"NEW": 89, "LOADED": 2, "LOADING": 8, "SHIPPED": 9, "WINDOW_CHECKIN_DONE": 4}; numerator = loads at SHIPPED or LOADED).
 *   - GURUNANDA: inbounds received 0 of 5; outbounds loaded
 *     3 of 20 = 15.0%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried): 119.
 *   - Bay-4 tasks closed on 2026-12-14 PT: 8 = 5 LOAD + 3 RECEIVE (all GURUNANDA). The sweep used the
 *     server-side end-time filter on both task endpoints - endTimeFrom / endTimeTo on load-task and
 *     endTimePeriod on receive-task - so these closures are today's, on these 23 doors:
 *     LOAD TASK-5446693 (DOCK56, 09:30), TASK-5446675 (DOCK51, 09:45), TASK-5446600 (DOCK53, 09:49),
 *     TASK-5445734 (DOCK52, 09:33), TASK-5445265 (DOCK54, 08:51); RECEIVE TASK-5445838 (DOCK69,
 *     09:25), TASK-5445794 (DOCK67, 08:20), TASK-5443625 (DOCK61, 08:56).
 *     NOTE: these two endpoints do NOT accept the same parameter - load-task ignores endTimePeriod
 *     and receive-task ignores endTimeFrom / endTimeTo - so each endpoint was queried with the
 *     filter it actually honours.
 *   - PULL TIMING: 2026-12-14 9:55 AM PT, ~1.5 h into the operating day, so both schedule rates are
 *     in-progress figures. 2026-12-11 PT (the last completed day that carried a scheduled OUTBOUND
 *     set) is published as priorOperatingDaySchedule for comparison: inbounds 6 of 29
 *     (20.7%), outbounds 98 of 109 (89.9%).
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped at 6,200 rows per task type); prior reconciliation figures carried
 *     forward, rederived: false.
 *   - The appointment list's own date filter is a no-op, but `appointmentTimePeriod` IS honoured
 *     and was used to read each day directly (142 / 1 / 3 / 138 rows).
 *   - The entry-ticket endpoint accepts no dock filter (dockId / dockIds / locationId / locationIds /
 *     dockName are all ignored and still return all 46,704 rows - re-tested on this pull), so the
 *     full "Window Checked In" population was paged 47 times at 1,000 rows and filtered client side
 *     on each ticket's own dock field. Paging is driven by `currentPage` - `pageNum`, `pageIndex`,
 *     `page` and `pageNo` are silently ignored. The scan stopped only once the rows collected
 *     covered the endpoint's own totalCount, so it is complete.
 *
 * RE-CHECKED IN THIS PULL (2026-12-14 9:55 AM PT)
 *   - CROSS-CHECK against the previous snapshot of 2026-12-13 2:38:29 PM PT: the door-level reading
 *     MOVED on this pull, and every movement is explained by work that closed or opened in WISE
 *     between the two reads - nothing was carried forward. Occupancy 7 of 23 (was 10):
 *     DOCK52, DOCK54 and DOCK67 fell out because their live tasks closed at 09:33, 08:51 and 08:20
 *     today, DOCK64 joined because TASK-5446733 checked in at 09:03 today, and DOCK51, DOCK53,
 *     DOCK55, DOCK58, DOCK65, DOCK69 are still live on their own unchanged tickets. Active tasks
 *     10 (was 12): the 8 closures above left the floor, and the new live work is
 *     TASK-5446598, TASK-5446754 (both DOCK55) and TASK-5446733 (DOCK64).
 *   - The SAME 2026-12-11 PT day re-read today yields inbounds 6 of 29
 *     (20.7%, was 5 of 29 = 17.2% at the 12-13 read) and outbounds 98 of 109
 *     (89.9%, was 98 of 111 = 88.3%). It is therefore NOT byte-identical this time, and
 *     the drift is in the source records, not in the filter: that day's receipts now read
 *     {"IMPORTED": 11, "IN_PROGRESS": 10, "CLOSED": 5, "TASK_COMPLETED": 1, "OPEN": 2} (was {"IMPORTED":13,"CLOSED":4,"IN_PROGRESS":8,"TASK_COMPLETED":1,"OPEN":3})
 *     and its outbound load set is 109 rows (was 111) reading
 *     {"SHIPPED": 81, "WINDOW_CHECKIN_DONE": 2, "LOADED": 17, "NEW": 9}, with no CANCELLED row left in the action lists.
 *     Receipt and load objects are live WMS records that keep moving after the appointment day
 *     closes, so a same-day re-read three days later is expected to differ. The definitions used
 *     are the ones documented above and were not changed to chase the number.
 *   - DURATION RE-DERIVED, NOT CARRIED: every occupied door's duration is recomputed from its own
 *     earliest qualifying ticket window check-in -> this snapshot (2026-12-14 9:55:52 AM PT) as
 *     REAL elapsed time: each PT wall-clock stamp is resolved to its actual instant with its own
 *     UTC offset, then subtracted. DOCK69 still crosses the 2026-11-01 PT fall-back - its
 *     check-in 2026-09-30 10:46:50 is -07:00 PDT while this snapshot is -08:00 PST, so one hour
 *     repeats and the true elapsed time is 75d 0h 9m; subtracting the two PT wall-clock strings
 *     instead gives 74d 23h 9m, exactly 1h short, and that naive figure must not be used for this
 *     door. No door's occupancy age was hardcoded or incremented by an assumed interval.
 *   - "Guru live out / in assign to Arnulfo" filter re-verified: NOT a stored WISE task name (no WMS
 *     field carries YMS task names). It remains a documented OPERATIONAL filter - customer
 *     GURUNANDA (ORG-655875) + assignee ARNULFO MUNGUIA (userId 89), LOAD (live out) / RECEIVE
 *     (live in) at DOCK50-DOCK72 - and every count it produces is listed in namedTaskResolution.
 *     Arnulfo's live Bay-4 work this pull is 3 GURUNANDA LOAD and 0 GURUNANDA RECEIVE; his other
 *     four live Bay-4 tasks belong to KARAKA, LLC (ORG-585450) and sit outside the GURUNANDA scope.
 *   - All 23 dock locations re-read one by one from `wms/wms-location/search-by-paging`, which is
 *     the ONLY endpoint found that populates `dockStatus` / `spaceStatus` / `occupiedCustomerIds`.
 *     `/wms-bam/location/dock/search-by-paging` returns the dock rows without those fields (they
 *     read undefined), so it can NOT be used for the flag rule. Read here: 11 OCCUPIED + 2 RESERVED
 *     + 10 AVAILABLE = 23. The 2 RESERVED doors are DOCK50, DOCK54.
 *   - A ticket counts as registered to a door only when the ticket's OWN dock field matches. The
 *     dock-master `entryId` link is wrong on DOCK57 (-> DOCK59's ticket ET-1192638) and DOCK71
 *     (-> DOCK63's ticket ET-1182729); those doors were read from their own tickets instead. The
 *     DOCK50 and DOCK56 dock-master entryId (both ET-1193011), and DOCK53's (ET-1192954) and
 *     DOCK58's (ET-1192489), are not among those doors' currently checked-in tickets (checked out),
 *     so the link points at nothing live. DOCK51 (ET-1192987), DOCK65 (ET-1190622) and DOCK69
 *     (ET-1192740) point at their own door's tickets, but at ones whose work is already closed
 *     rather than at the live ticket; the live ticket is what sets the duration.
 *   - Load status casing is mixed in WISE ("Shipped" / "SHIPPED", "Loaded" / "LOADED"), so every
 *     status comparison is upper-cased before matching.
 *
 * KNOWN ANOMALIES (kept visible, never excluded from a count; 13 doors flagged:
 *   DOCK50, DOCK51, DOCK53, DOCK55, DOCK57, DOCK59, DOCK60, DOCK62, DOCK63, DOCK69, DOCK70, DOCK71, DOCK72)
 *   - Flag OCCUPIED with no live job (8): DOCK57, DOCK59, DOCK60, DOCK62, DOCK63, DOCK70, DOCK71, DOCK72.
 *   - Live-occupied while the flag is not OCCUPIED (4): DOCK51, DOCK53, DOCK55, DOCK69 (all AVAILABLE).
 *   - Open work with no checked-in ticket: DOCK50 (TASK-5090739, whose own entryId ET-1027622 is not
 *     in "Window Checked In"; the dock-master entryId ET-1193011 is not among this door's
 *     checked-in tickets either) - the door is NOT counted occupied.
 *   - dock-master entryId registered to another door's ticket (2): DOCK57, DOCK71.
 *   - More than one live ticket on one door: DOCK55 (ET-1192576, ET-1192950, ET-1193040), which is
 *     why that door carries three open tasks at once.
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
  utc: "2026-12-14T17:55:52.535Z",
  localPT: "2026-12-14 9:55:52 AM PT",
  dayPT: "2026-12-14",
  source: "live read-only WISE/WMS pull",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 119;
export const plannedGurunandaOrderCountRederived = true;

// Door Utilisation - all 23 doors. Occupied 7 - Reserved 2 - Available 14 - stale-ticket doors
// 16 (every non-occupied door carries only ticket-open/work-closed tickets) - clear 0. Durations run
// from each occupied door's earliest live ticket window check-in to the snapshot; doors without
// live occupancy carry no duration. "N stale tickets" counts this door's "Window Checked In"
// tickets whose work is already closed; the door's live ticket(s) are counted separately.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Reserved", assignee: "daira gonzalez (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5090739"],
    duration: "No live occupancy (ticket open / work closed) - dock RESERVED, space OCCUPIED - 1 open task: TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - 174 stale tickets - dock-master entryId ET-1193011 is not among this door's currently checked-in tickets (checked out) - ANOMALY: open work with no checked-in ticket",
    anomaly: true },
  { door: "DOCK51", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445095"],
    duration: "3d 0h 43m occupied (entry ET-1192251 window check-in 2026-12-11 09:12 PT - dock AVAILABLE, space OCCUPIED - 1 open task: TASK-5445095 ARNULFO MUNGUIA LOAD IN_PROGRESS - 171 stale tickets - dock-master entryId ET-1192987 points at a ticket whose work is already closed, not the live ticket - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK52", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 216 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5445709"],
    duration: "2d 18h 11m occupied (entry ET-1192590 window check-in 2026-12-11 15:44 PT - dock AVAILABLE, space OCCUPIED - 1 open task: TASK-5445709 ARNULFO MUNGUIA LOAD IN_PROGRESS - 210 stale tickets - dock-master entryId ET-1192954 is not among this door's currently checked-in tickets (checked out) - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK54", status: "Reserved", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock RESERVED, space OCCUPIED - 0 open task(s) - 238 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Occupied", assignee: "ARNULFO MUNGUIA (LOAD IN_PROGRESS) + ARNULFO MUNGUIA (RECEIVE IN_PROGRESS) + ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)", customer: "GURUNANDA, LLC + KARAKA, LLC", taskIds: ["TASK-5445706", "TASK-5446598", "TASK-5446754"],
    duration: "2d 18h 20m occupied (entries ET-1192576 window check-in 2026-12-11 15:34 PT, ET-1192950 window check-in 2026-12-14 07:28 PT, ET-1193040 window check-in 2026-12-14 09:11 PT - dock AVAILABLE, space OCCUPIED - 3 open tasks: TASK-5445706 ARNULFO MUNGUIA LOAD IN_PROGRESS; TASK-5446598 ARNULFO MUNGUIA RECEIVE IN_PROGRESS; TASK-5446754 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 240 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE; 3 live tickets on one door",
    anomaly: true },
  { door: "DOCK56", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 218 stale tickets - dock-master entryId ET-1193011 is not among this door's currently checked-in tickets (checked out)",
    anomaly: false },
  { door: "DOCK57", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 186 stale tickets - dock-master entryId ET-1192638 is registered to DOCK59, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId ET-1192638 on another door's ticket",
    anomaly: true },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5438792"],
    duration: "10d 1h 10m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT - dock OCCUPIED, space OCCUPIED - 1 open task: TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 141 stale tickets - dock-master entryId ET-1192489 is not among this door's currently checked-in tickets (checked out)",
    anomaly: false },
  { door: "DOCK59", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 124 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 90 stale tickets",
    anomaly: false },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 99 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 98 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK64", status: "Occupied", assignee: "ARNULFO MUNGUIA (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5446733"],
    duration: "52m occupied (entry ET-1193032 window check-in 2026-12-14 09:03 PT - dock OCCUPIED, space EMPTY - 1 open task: TASK-5446733 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 104 stale tickets",
    anomaly: false },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios (RECEIVE IN_PROGRESS)", customer: "KARAKA, LLC", taskIds: ["TASK-5429183"],
    duration: "20d 0h 19m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT - dock OCCUPIED, space EMPTY - 1 open task: TASK-5429183 julian rios RECEIVE IN_PROGRESS - 119 stale tickets - dock-master entryId ET-1190622 points at a ticket whose work is already closed, not the live ticket",
    anomaly: false },
  { door: "DOCK66", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 101 stale tickets",
    anomaly: false },
  { door: "DOCK67", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 105 stale tickets",
    anomaly: false },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 84 stale tickets",
    anomaly: false },
  { door: "DOCK69", status: "Occupied", assignee: "Jorge Antonio Franco (RECEIVE NEW)", customer: "GURUNANDA, LLC", taskIds: ["TASK-5381972"],
    duration: "75d 0h 9m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT - dock AVAILABLE, space EMPTY - 1 open task: TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 70 stale tickets - dock-master entryId ET-1192740 points at a ticket whose work is already closed, not the live ticket - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK70", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 63 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK71", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 44 stale tickets - dock-master entryId ET-1182729 is registered to DOCK63, not this door - ANOMALY: flag OCCUPIED with no live job; dock-master entryId ET-1182729 on another door's ticket",
    anomaly: true },
  { door: "DOCK72", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 31 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

export const kpiMetrics: KpiMetric[] = [
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 30.4 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 34.8 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 60.9 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 56.5 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 11; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 2; // `dockStatus` = RESERVED, flag only (DOCK50, DOCK54)
export const dockFlagMatchingLive = 3; // flagged OCCUPIED and live: DOCK58, DOCK64, DOCK65
export const doorsOccupiedLive = 7;
// Every non-occupied door (23 - 7 = 16) carries only tickets whose work is already closed.
export const doorsTicketOpenWorkClosed = 16;
export const doorsOpenTaskNoTicket = 1; // DOCK50
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 10 total = 7 RECEIVE + 3 LOAD on 8 doors (DOCK50, DOCK51, DOCK53, DOCK55,
// DOCK58, DOCK64, DOCK65, DOCK69). GURUNANDA scope 5; ORG-585450 (KARAKA, LLC) 5.
export const bay4AllCustomerActiveTaskCount = 10;
export const bay4AllCustomerActiveReceiveCount = 7;
export const bay4AllCustomerActiveLoadCount = 3;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 5. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged.
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 10 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 7 },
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-14 PT: 29 inbound : 112 outbound
// of 141 appointments that are NOT CANCEL (1 CANCEL-led, of 142 rows pulled). Appointment-level and
// facility-wide by necessity - appointments carry no dock/bay field, so no Bay-4-scoped version
// exists. Labels stay exactly "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 112, total: 141 },
  { label: "Inbound", count: 29, total: 141 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 20, total: 25 },
  { label: "Inbound", count: 5, total: 25 },
];

// Surrounding days, re-read by this pull (CANCEL-led rows excluded).
export const appointmentDayContext = {
  dayPT: "2026-12-14",
  day: { inbound: 29, outbound: 112, total: 141 },
  carriedForward: {
    "2026-12-13": { inbound: 1, outbound: 0, total: 1 },
    "2026-12-12": { inbound: 3, outbound: 0, total: 3 },
  },
  note: "2026-12-13 (1 row) and 2026-12-12 (3 rows) were re-read by this pull, not carried forward. 2026-12-14 PT is a Monday and the pull lands at 2026-12-14 9:55 AM PT, so the outbound side of the day is still almost entirely ahead of the shift: 29 inbound and 112 outbound appointments are booked, of which 11 loads are already SHIPPED or LOADED and 0 of the 29 scheduled receipts has reached RECEIVED / CLOSED / TASK_COMPLETED. The weekend carried no OUTBOUND appointments at all (0 on 2026-12-12 and 0 on 2026-12-13), which is why no weekend outbound rate exists; 2026-12-15 was read for forward context (85 rows = 16 IN + 69 OUT) and is not used for any rate on this page.",
} as const;

// Mix of the 10 ACTIVE Bay-4 tasks (door-scoped, physical): 3 LOAD (outbound) + 7 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 3, total: 10 },
  { label: "Inbound", count: 7, total: 10 },
];

// Schedule Data - facility-wide, 2026-12-14 PT. Denominators are the day's appointment counts
// (CANCEL-led excluded), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 29 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is 29, so the rate is computed and published as 0 of 29.";
export const outboundScheduleAvailable = true; // 112 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 29;
export const scheduledInboundReceived = 0;
export const scheduledOutboundOrders = 112;
export const scheduledOutboundLoaded = 11;
export const pctScheduledInboundReceived = 0.0;
// 11 of 112: the numerator counts loads at SHIPPED or LOADED; the remaining
// 101 sit at {"NEW": 89, "LOADED": 2, "LOADING": 8, "SHIPPED": 9, "WINDOW_CHECKIN_DONE": 4}. This is an in-progress figure
// for 2026-12-14 PT (09:55 AM), not a result for the day. The last completed day that carried an
// outbound set (2026-12-11) is published separately in priorOperatingDaySchedule and is never
// substituted into today's KPI.
export const pctScheduledOutboundLoaded = 9.8;
// Receipts at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 15;
export const pctScheduledInboundReceivedIncludingInProgress = 51.7;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 5;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 20;
export const gurunandaScheduledOutboundLoaded = 3;
export const pctGurunandaScheduledOutboundLoaded = 15.0;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-13 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate. A Sunday: 1 inbound appointment carrying
// exactly one receipt, still {"IMPORTED": 1}, so the strict inbound rate is 0 of 1 = 0.0%; and ZERO scheduled
// outbound appointments, so pctOutboundLoaded has no denominator and is published as null rather
// than as a 0% result. 2026-12-11 (the last completed day that carried a scheduled outbound set)
// is in priorOperatingDaySchedule and is never merged into this object.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-13",
  inboundOrders: 1,
  inboundReceived: 0,
  pctInboundReceived: 0.0,
  inboundStatusBreakdown: {"IMPORTED": 1},
  outboundOrders: 0,
  outboundLoaded: 0,
  pctOutboundLoaded: null,
  note: "re-read on 2026-12-14 9:55 AM PT - inbound 0 of 1 = 0.0% strict (0 of 1 = 0.0% including IN_PROGRESS); the day's single inbound appointment still carries one receipt at IMPORTED, i.e. the scheduled inbound truck was never received; outbound 0 of 0 - the day carried no scheduled OUTBOUND appointment at all, so no outbound rate is published for it",
} as const;
export const lastBookedDayScheduleRederived = true;

// Last completed operating day that actually carried a scheduled OUTBOUND set (2026-12-11 PT) -
// re-read by this pull, kept in its own object so the 89.9% outbound figure can never be read as
// today's or as last night's result. The strict inbound count is 6 of 29: the 29 inbound
// appointments carry {"IMPORTED": 11, "IN_PROGRESS": 10, "CLOSED": 5, "TASK_COMPLETED": 1, "OPEN": 2}. The outbound side is
// 98 of 109 loads at SHIPPED or LOADED ({"SHIPPED": 81, "WINDOW_CHECKIN_DONE": 2, "LOADED": 17, "NEW": 9}).
export const priorOperatingDaySchedule = {
  dayPT: "2026-12-11",
  inboundOrders: 29,
  inboundReceived: 6,
  pctInboundReceived: 20.7,
  inboundStatusBreakdown: {"IMPORTED": 11, "IN_PROGRESS": 10, "CLOSED": 5, "TASK_COMPLETED": 1, "OPEN": 2},
  outboundOrders: 109,
  outboundLoaded: 98,
  pctOutboundLoaded: 89.9,
  note: "re-read on 2026-12-14 9:55 AM PT; inbound 6 of 29 = 20.7% strict (16 of 29 = 55.2% including IN_PROGRESS), outbound 98 of 109 = 89.9%. This is NOT byte-identical to the 2026-12-13 read of the same day (5 of 29 and 98 of 111): that day's receipts and loads are live WMS records and have moved since, as documented in the file header. The filter and the status sets are unchanged",
} as const;
export const priorOperatingDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 2026-12-14 PT carries 112 scheduled OUTBOUND loads facility-wide, so the loaded rate is computed and published as 11 of 112 = 9.8% (numerator = loads at SHIPPED or LOADED). It is an in-progress figure at 09:55 AM PT, not a result for the day.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 29 inbound appointments' receipts: {"IN_PROGRESS": 15, "IMPORTED": 10, "OPEN": 4}.
// Load status mix across the 112 outbound loads: {"NEW": 89, "LOADED": 2, "LOADING": 8, "SHIPPED": 9, "WINDOW_CHECKIN_DONE": 4}.
export const facilityWideReceiptsCreated = 29; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 0; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 112; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 11; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-14T00:00:00", "2026-12-14T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 142, inbound: 29, outbound: 113, cancelLed: 1 },
  // status mixes below are the published (CANCEL-led excluded) set
  statusBreakdown: {
    inbound: {"IN_PROGRESS": 15, "IMPORTED": 10, "OPEN": 4},
    outbound: {"NEW": 89, "LOADED": 2, "LOADING": 8, "SHIPPED": 9, "WINDOW_CHECKIN_DONE": 4},
  },
  gurunanda: { appointments: 25, inbound: 5, outbound: 20 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks. Three LOAD tasks started and all
// three closed today (TASK-5446693 DOCK56, TASK-5446675 DOCK51, TASK-5446600 DOCK53); three RECEIVE
// tasks started today (TASK-5446733 DOCK64, TASK-5446598 and TASK-5446754 DOCK55) and none has
// closed yet. Both sides therefore carry a real denominator at this snapshot.
const loadStartedToday = 3;
const loadStartedTodayClosed = 3;
const receiveStartedToday = 3;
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
    reason: "three receive tasks started on 2026-12-14 PT and all three are still IN_PROGRESS at this 9:55 AM PT snapshot, so 0.0% is a live in-progress reading, not a day result",
  },
  reason: "2026-12-14 PT is a working Monday: three LOAD and three RECEIVE tasks have started on these 23 doors by 9:55 AM PT; the three LOADs closed and the three RECEIVEs have not, so both rates are published with real denominators",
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
  liveOut: 3,
  liveIn: 0,
  liveOutTaskIds: ["TASK-5445709", "TASK-5445706", "TASK-5445095"],
  liveInTaskIds: [],
  closedToday: 3,
  closedTodayOut: 3,
  closedTodayIn: 0,
  closedTodayTaskIds: ["TASK-5446675", "TASK-5445734", "TASK-5445265"],
  transactionsToday: 6,
  arnulfoLiveBay4Tasks: 7,
  arnulfoLiveBay4Gurunanda: 3,
  arnulfoLiveBay4OtherCustomers: 4,
  gurunandaLiveBay4Load: 3,
  gurunandaLiveBay4Receive: 2,
  gurunandaLiveBay4Total: 5,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's four other live Bay-4 RECEIVE tasks (TASK-5446754, TASK-5446598 both DOCK55, TASK-5446733 DOCK64, TASK-5438792 DOCK58) all belong to KARAKA, LLC (ORG-585450) and sit outside the GURUNANDA scope. Three GURUNANDA LOAD tasks assigned to Arnulfo closed on 2026-12-14 PT before this 9:55 AM PT snapshot (TASK-5445265 DOCK54 08:51, TASK-5445734 DOCK52 09:33, TASK-5446675 DOCK51 09:45), so the named filter's transaction count for the day is 3 live out + 0 live in + 3 closed out = 6.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (7 of 7). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 10 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-14 9:55 AM PT: 3 LOAD + 7
// RECEIVE (5 GURUNANDA + 5 other customer). Anomalies on these rows are kept in place and flagged,
// never dropped or reassigned.
export const assignments: TaskRecord[] = [
  { taskId: "TASK-5090739", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5090739 - daira gonzalez (assigneeUserId 1948070158297014492) - IN_PROGRESS - RECEIVE - start 2025-10-21 13:21 - receipt(s): RN-5002143 (CLOSED) - customer ORG-655875 - door DOCK50",
    assignee: "daira gonzalez", door: "DOCK50" },
  { taskId: "TASK-5381972", dns: "RECEIVE", customer: "GURUNANDA, LLC",
    pieces: "TASK-5381972 - Jorge Antonio Franco (assigneeUserId 2060441422549078018) - NEW - RECEIVE - start no startTime - receipt(s): RN-5010583 (IMPORTED) - customer ORG-655875 - door DOCK69",
    assignee: "Jorge Antonio Franco", door: "DOCK69" },
  { taskId: "TASK-5429183", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5429183 - julian rios (assigneeUserId 1988318610789830658) - IN_PROGRESS - RECEIVE - start 2026-11-25 06:20 - receipt(s): RN-195876, RN-195671 (IN_PROGRESS) - customer ORG-585450 - door DOCK65",
    assignee: "julian rios", door: "DOCK65" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07 10:27 - receipt(s): RN-194357 (IN_PROGRESS) - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5445095", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445095 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 15:58 - load(s): LOAD-5046661 (all LOADED) - customer ORG-655875 - door DOCK51",
    assignee: "ARNULFO MUNGUIA", door: "DOCK51" },
  { taskId: "TASK-5445706", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445706 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 17:53 - load(s): LOAD-5046660 (all LOADED) - customer ORG-655875 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
  { taskId: "TASK-5445709", dns: "LOAD", customer: "GURUNANDA, LLC",
    pieces: "TASK-5445709 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - start 2026-12-11 15:46 - load(s): LOAD-5046663 (all LOADED) - customer ORG-655875 - door DOCK53",
    assignee: "ARNULFO MUNGUIA", door: "DOCK53" },
  { taskId: "TASK-5446598", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5446598 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-14 09:05 - receipt(s): RN-197207 (IN_PROGRESS) - customer ORG-585450 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
  { taskId: "TASK-5446733", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5446733 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-14 09:28 - receipt(s): RN-196771 (IN_PROGRESS) - customer ORG-585450 - door DOCK64",
    assignee: "ARNULFO MUNGUIA", door: "DOCK64" },
  { taskId: "TASK-5446754", dns: "RECEIVE", customer: "KARAKA, LLC",
    pieces: "TASK-5446754 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-14 09:35 - receipt(s): RN-196651, RN-196650 (IN_PROGRESS) - customer ORG-585450 - door DOCK55",
    assignee: "ARNULFO MUNGUIA", door: "DOCK55" },
];
