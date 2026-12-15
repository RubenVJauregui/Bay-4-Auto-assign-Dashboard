/**
 * Bay 4 Assignments - Authoritative Operational Data
 * Valley View Warehouse (LT_F1), DOCK50-DOCK72 (23 doors, inclusive)
 *
 * AUTHORITATIVE SNAPSHOT: 2026-12-15T22:54:57.448Z (2026-12-15 2:54:57 PM PT).
 *   Live read-only WISE/WMS pull; no WMS/WISE record was created, changed or deleted.
 *   This snapshot instant is the occupancy/duration instant: it is the moment the entry-ticket
 *   population scan began, and every door duration below is measured to it.
 *
 * READ INSTANTS (all 2026-12-15 PT; each surface is noted because a live day moves):
 *   - door + space flags (/wms-bam/wms-location/search, names=[DOCK50..DOCK72]) ......... 22:59:01Z
 *   - entry-ticket population (/wms-bam/entry-ticket/search-by-paging,
 *     statuses=["Window Checked In"], NO date floor, pages 1-47 @ 1,000, 46,878 rows read,
 *     46,877 unique ids after de-dup on ticket id, 3,060 of them on the 23 doors) ...... 22:54:57Z -> 22:57:19Z
 *   - open tasks (/wms-bam/tasks/search, dockId per door, LOAD/RECEIVE/TRANSLOAD_*,
 *     NEW/IN_PROGRESS/EXCEPTION, paginated to exhaustion) ............................. 22:57:34Z -> 22:58:27Z
 *   - appointments (/wms-bam/appointment/search-by-paging, appointmentTimePeriod per PT
 *     day, 2026-12-11 .. 2026-12-16) .................................................. 23:00Z
 *   - planned GURUNANDA orders (/wms-bam/outbound/order/search-by-paging,
 *     statuses=[PLANNED]) ............................................................. 23:03:33Z
 *   - CONFIRMATION READ of the open-task set + today's closures ....................... 23:03:24Z
 *     Result: the 12-task open set and the 15 closed-today tasks are IDENTICAL to the
 *     22:57/22:58Z read - no task opened or closed in between. Two things did move on this
 *     later read and are published from it: planned GURUNANDA orders 191 -> 190 (one order
 *     left PLANNED) and today's load-status mix (LOADED/LOADING churn, loaded total
 *     unchanged at 53 of 88).
 *
 * TIMESTAMP SEMANTICS: with the `item-time-zone: America/Los_Angeles` header (what
 *   src/lib/wms-loader.ts sends) WISE returns FACILITY-LOCAL (PT) wall-clock strings with no
 *   offset. Every timestamp below was normalised explicitly and is printed as PT - do NOT apply
 *   another zone shift.
 *
 * DEFINITIONS IN FORCE (unchanged from the previous snapshot):
 *   DOOR OCCUPANCY - a door is OCCUPIED when an entry ticket whose OWN dock field is that door is
 *     still "Window Checked In" AND the work behind it is still open (NEW / IN_PROGRESS /
 *     EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an
 *     open task on the same door naming the ticket's entry id or carrying one of its receipt /
 *     load numbers. A ticket whose referencing tasks are all CLOSED / FORCE_CLOSED is "ticket
 *     open / work closed", NOT occupancy. An open task that has NO checked-in ticket of its own
 *     is reported separately as doorsOpenTaskNoTicket and flagged, not counted as occupancy.
 *     The dock-master `dockStatus` flag is NOT used for the KPI because it is stale;
 *     disagreements are flagged as anomalies and the flag count is published separately as
 *     dockFlagOccupiedCount. Both readings are published, neither is substituted.
 *     AT THIS SNAPSHOT: 9 of 23 doors occupied (DOCK52, DOCK53, DOCK54, DOCK55, DOCK57,
 *     DOCK58, DOCK59, DOCK65, DOCK69).
 *     The flag reads OCCUPIED on 12 doors, 5 of which carry live work; 7 flagged doors carry no
 *     live job and 4 live-occupied doors are not flagged OCCUPIED (DOCK57, DOCK58 and DOCK69
 *     read AVAILABLE and DOCK53 reads RESERVED).
 *   DOOR STATUS: Occupied = the live rule; Reserved = dockStatus RESERVED and not live-occupied
 *     (2 at this snapshot - DOCK50 and DOCK51, neither with a live ticket of its own);
 *     Available = everything else, including doors whose flag still reads OCCUPIED with no live
 *     job (flagged anomaly rather than reported as occupied). Occupied 9 + Reserved 2 +
 *     Available 12 = 23.
 *   ACTIVE TASK: status in (NEW, IN_PROGRESS, EXCEPTION) on a Bay-4 dock. 12 active =
 *     4 LOAD + 8 RECEIVE on 10 doors (DOCK53 carries three of them).
 *   APPOINTMENT MIX / RATES: facility-wide, GURUNANDA subset also published. Appointments carry
 *     NO dock/bay field, so a Bay-4-scoped appointment rate is NOT COMPUTABLE and none is
 *     displayed.
 *   DURATION: the door's earliest live ticket window check-in time -> snapshot time, measured as
 *     real elapsed time (each PT wall-clock stamp resolved with its own UTC offset before
 *     subtraction).
 *
 * PAGING RULES LEARNED THIS PULL (carried forward as operational requirements)
 *   - The entry-ticket `windowCheckInTimeFrom/To` filter is UNSAFE IN BOTH DIRECTIONS: it
 *     truncated older still-open tickets (DOCK69's 2026-09-30 ticket vanished and the door read
 *     "not occupied") AND silently dropped 239 Bay-4 tickets whose check-in was inside the
 *     requested range. The population must therefore be paged in full and filtered client side
 *     on each ticket's own dock field - exactly what this pull does.
 *   - "/wms-bam/yms/entry-ticket/search" fails for every body shape ("Cannot create a string
 *     longer than 0x1fffffe8 characters"); /wms-bam/entry-ticket/search-by-paging is the working
 *     endpoint.
 *   - /wms-bam/tasks/search ignores `keyword` and `entryId` at this facility, so Bay-4 scoping is
 *     dockId-scoped with client-side joins.
 *   - The two typed task endpoints and the unified one agree: at one instant
 *     (22:57:34Z-22:58:27Z) /wms-bam/tasks/search returned the same 12 ids as
 *     /wms-bam/outbound/load-task/search-by-paging (4 LOAD) union
 *     /wms-bam/inbound/receive-task/search-by-paging (8 RECEIVE). Empty symmetric difference.
 *
 * VERIFIED LIVE
 *   - Total doors occupied (live rule): 9 of 23 = 39.1%
 *     (DOCK52, DOCK53, DOCK54, DOCK55, DOCK57, DOCK58, DOCK59, DOCK65, DOCK69).
 *   - Total doors occupied (dock-master flag rule): 12 of 23 (12 flagged OCCUPIED; 3 flagged
 *     RESERVED - DOCK50, DOCK51, DOCK53 - of which only DOCK53 carries live work).
 *   - Open work with no checked-in ticket of its own: 1 door (DOCK50, TASK-5090739, whose entry
 *     ET-1027622 is not "Window Checked In"). This is a DOOR-level measure.
 *   - Active Bay-4 tasks: 12 = 4 LOAD + 8 RECEIVE on 10 doors.
 *     GURUNANDA scope 7; ORG-585450 (KARAKA, LLC) 4; ORG-685351 (MAMMA CHIA) 1.
 *   - Assignments by assignee, GURUNANDA (ORG-655875): 7 = ARNULFO MUNGUIA 3, DANIEL BELTRAN 1,
 *     DANIELA GONZALEZ 1, Jorge Antonio Franco 1, daira gonzalez 1.
 *   - Assignments by assignee, all customers: 12 = ARNULFO MUNGUIA 6, DANIEL BELTRAN 1,
 *     DANIELA GONZALEZ 1, Gonzalo Rangel 1, Jorge Antonio Franco 1, daira gonzalez 1,
 *     julian rios 1.
 *   - Appointments 2026-12-15 PT (facility-wide): 115 rows pulled (25 IN + 90 OUT), 2 CANCEL-led
 *     OUTBOUND rows excluded -> 25 inbound; 0 outbound rows lack a load object, so the outbound
 *     denominator is 88 (90 rows - 2 CANCEL-led). Published mix: 25 INBOUND + 88 OUTBOUND = 113.
 *     A Tuesday; this pull lands at 2026-12-15 2:54:57 PM PT, mid-shift, so both schedule rates
 *     are in-progress figures, not results. The denominator itself moved intraday
 *     (87 at 22:49Z -> 88 at 23:00Z) because same-day booking continues; the published
 *     percentage is stamped to its read instant.
 *     GURUNANDA subset: 24 = 3 IN + 21 OUT (after the same CANCEL-led exclusion).
 *   - % scheduled inbounds received: 1 of 25 = 4.0%
 *     (incl. IN_PROGRESS: 13 of 25 = 52.0%).
 *     Receipt status mix: {"IMPORTED": 7, "OPEN": 3, "IN_PROGRESS": 12, "FORCE_CLOSED": 2,
 *     "CLOSED": 1} (25 receipts behind 25 inbound appointments).
 *   - % scheduled outbounds loaded: 53 of 88 = 60.2%
 *     (load statuses at the 23:03:33Z read {"NEW": 27, "SHIPPED": 37, "LOADED": 16,
 *     "LOADING": 8}; numerator = loads at SHIPPED or LOADED = 37 + 16).
 *   - GURUNANDA: inbounds received 0 of 3; outbounds loaded 15 of 21 = 71.4%.
 *   - Planned GURUNANDA outbound orders (status PLANNED, re-queried 23:03:33Z): 190.
 *   - Bay-4 tasks closed on 2026-12-15 PT: 15 (10 LOAD + 5 RECEIVE) - unchanged between the
 *     22:48Z and 23:03Z reads (same 15 ids). By assignee: DANIEL BELTRAN 6 LOAD,
 *     Fatima ponce 3 RECEIVE, ARNULFO MUNGUIA 3 LOAD, BARTOLO RAMIREZ 1 LOAD,
 *     CANDY MENDEZ 1 RECEIVE, DANIELA GONZALEZ 1 RECEIVE.
 *   - Door-scoped completion: 10 LOAD + 4 RECEIVE tasks started on these doors on 2026-12-15 PT;
 *     7 LOAD and 2 RECEIVE have closed, 3 LOAD and 2 RECEIVE are still open.
 *   - PULL TIMING: 2026-12-15 2:54:57 PM PT, so both schedule rates are in-progress figures.
 *     2026-12-14 PT (the last completed day, which carried both a scheduled INBOUND and a
 *     scheduled OUTBOUND set) is published as priorOperatingDaySchedule: inbounds 8 of 30
 *     (26.7%), outbounds 88 of 106 (83.0%).
 *
 * NOT COMPUTABLE HERE (reported, not substituted)
 *   - Bay-4-scoped appointment rates: appointments carry no dock/bay field.
 *   - Closed GURUNANDA tasks at Bay-4 docks, ALL TIME: not rebuilt (the reachable closed-task
 *     window is capped at 6,200 rows per task type); prior reconciliation figures carried
 *     forward, rederived: false.
 *   - The entry-ticket endpoint accepts no dock filter, so the full "Window Checked In"
 *     population was paged and filtered client side on each ticket's own dock field.
 *   - "Not live and not stale" tickets: 717 tickets on these doors carry no referencing Bay-4
 *     task at all, so they are classifiable as neither live nor stale and are not counted in
 *     either published number.
 *
 * RE-DERIVED IN THIS PULL (2026-12-15 2:54:57 PM PT)
 *   - Every door's duration is recomputed from its own earliest live ticket window check-in ->
 *     this snapshot as REAL elapsed time (each PT wall-clock stamp resolved to its actual instant
 *     with its own UTC offset, then subtracted). No duration was incremented by an assumed
 *     interval.
 *     DOCK69 crosses the 2026-11-01 PT fall-back: its check-in (2026-09-30 10:46:50 PT) is PDT
 *     (UTC-7) while this snapshot is PST, so it resolves at UTC-7 - 76d 5h 8m true. No other live
 *     interval spans the boundary.
 *   - Stale-ticket counts are from the FULL population and are consequently far larger than the
 *     22:48Z attempt (which used a date floor): 2,333 stale tickets across the 23 doors, and all
 *     23 doors carry at least one.
 *   - Door turnover since the 2026-12-15 1:03:20 PM PT snapshot: DOCK50, DOCK51 and DOCK53's
 *     earlier ticket fell back to "ticket open / work closed" or were superseded, while
 *     DOCK52, DOCK54, DOCK55, DOCK59 and DOCK69 are live-occupied now (DOCK69's occupancy was
 *     only visible once the full ticket population was read). Net: 7 -> 9 occupied doors,
 *     9 -> 12 active tasks, 12 -> 11 anomalies. No count below was carried over.
 *   - Prior-day cross-check (2026-12-14 PT): inbound 8 of 30 = 26.7% (strict; 12 of 30 = 40.0%
 *     including IN_PROGRESS) and outbound 88 of 106 = 83.0%. The previous snapshot published
 *     8 of 30 and 85 of 109. Receipts and loads are live WMS records and kept moving, but part of
 *     the difference is a counting definition: the former 109 counted the day's 2 CANCEL-led
 *     INBOUND rows as orders and counted the 1 outbound row that carries no load object. The
 *     re-read is 139 rows = 30 inbound after exclusion + 107 outbound rows - 1 without a load
 *     object = 106. Re-read twice (22:49Z and 23:00Z) with identical results: no record change.
 *   - 2026-12-11 PT baseline re-reads as inbounds 15 of 29 (51.7%) and outbounds 103 of 109
 *     (94.5%). Unchanged.
 *   - "Guru live out / in assign to Arnulfo" filter re-verified: NOT a stored WISE task name (no
 *     WMS field carries YMS task names). It remains a documented OPERATIONAL filter - customer
 *     GURUNANDA (ORG-655875) + assignee ARNULFO MUNGUIA (userId 89), LOAD (live out) / RECEIVE
 *     (live in) at DOCK50-DOCK72 - and every count it produces is listed in namedTaskResolution.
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
  utc: "2026-12-15T22:54:57.448Z",
  localPT: "2026-12-15 2:54:57 PM PT",
  dayPT: "2026-12-15",
  source: "live read-only WISE/WMS pull",
} as const;

// Read instants for the surfaces that were read at a slightly different moment than the
// occupancy instant, so no reader has to assume they are simultaneous.
export const pullReadInstants = {
  ticketPopulation: "2026-12-15T22:54:57.448Z -> 22:57:19.085Z (pages 1-47, 46,878 rows, 46,877 unique ids)",
  doorFlags: "2026-12-15T22:59:01Z",
  openTasks: "2026-12-15T22:57:34Z -> 22:58:27Z",
  appointments: "2026-12-15T23:00Z",
  plannedOrders: "2026-12-15T23:03:33Z",
  confirmationRead: "2026-12-15T23:03:24Z (open-task set and today's closures identical to the 22:57/22:58Z read)",
} as const;

export const doorOccupancyRule =
  "OCCUPIED = an entry ticket whose own dock field is the door is still in status 'Window Checked In' AND the work behind that ticket is still open (NEW / IN_PROGRESS / EXCEPTION) - the ticket's own loadTask / receiveTask when WISE returns one, otherwise an open task on the same door naming the ticket's entry id or carrying one of its receipt / load numbers. The dock-master dockStatus flag alone is NOT used for the KPI because it is stale; flag-vs-live disagreements are flagged as anomalies and the flag count is published separately as dockFlagOccupiedCount.";

// Section 1 renders live from the WMS loader (loadInYardFullEquipment in src/lib/wms-loader.ts),
// so this static array stays empty rather than duplicating or estimating the live result.
export const inYardFullEquipment: InYardEquipmentRecord[] = [];

export const plannedGurunandaOrderCount = 190;
export const plannedGurunandaOrderCountRederived = true;


// Door Utilisation - all 23 doors. Occupied 9 - Reserved 2 - Available 12 - clear 0.
// The 9 live "Window Checked In" tickets are the occupancy evidence for the occupied doors; the
// remaining tickets sitting on these doors (2,333 of them) carry no live work behind them and are
// counted as "stale" per door below. Durations run from each occupied door's earliest live ticket
// window check-in to the snapshot; doors without live occupancy carry no duration. No Bay-4 door
// other than DOCK50 carries open work with no checked-in ticket at this snapshot (DOCK50's
// TASK-5090739 references ET-1027622, which is not "Window Checked In"), so DOCK50 is published as
// doorsOpenTaskNoTicket = 1 and is NOT counted as occupancy.
export const doors: DoorRecord[] = [
  { door: "DOCK50", status: "Reserved", assignee: "daira gonzalez RECEIVE IN_PROGRESS", customer: "ORG-655875", taskIds: ["TASK-5090739"],
    duration: "No live occupancy (open task, no checked-in ticket) - dock RESERVED, space OCCUPIED - 1 open task(s): TASK-5090739 daira gonzalez RECEIVE IN_PROGRESS - 153 stale tickets - published as doorsOpenTaskNoTicket, not as occupancy",
    anomaly: false },
  { door: "DOCK51", status: "Reserved", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock RESERVED, space OCCUPIED - 0 open task(s) - 161 stale tickets",
    anomaly: false },
  { door: "DOCK52", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD NEW", customer: "ORG-655875", taskIds: ["TASK-5448363"],
    duration: "1h 14m occupied (entry ET-1194022 window check-in 2026-12-15 13:41 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5448363 ARNULFO MUNGUIA LOAD NEW - 195 stale tickets",
    anomaly: false },
  { door: "DOCK53", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS / ARNULFO MUNGUIA RECEIVE NEW / ARNULFO MUNGUIA RECEIVE IN_PROGRESS", customer: "ORG-655875 / ORG-585450", taskIds: ["TASK-5448218", "TASK-5448362", "TASK-5447825"],
    duration: "3h 10m occupied (entry ET-1193937 window check-in 2026-12-15 11:45 PT; a second live ticket ET-1193706 checked in 13:40 PT - dock RESERVED, space OCCUPIED - 3 open task(s): TASK-5448218 ARNULFO MUNGUIA LOAD IN_PROGRESS - TASK-5448362 ARNULFO MUNGUIA RECEIVE NEW - TASK-5447825 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 187 stale tickets - ANOMALY: live occupancy while dockStatus reads RESERVED",
    anomaly: true },
  { door: "DOCK54", status: "Occupied", assignee: "ARNULFO MUNGUIA LOAD IN_PROGRESS", customer: "ORG-655875", taskIds: ["TASK-5448364"],
    duration: "1h 12m occupied (entry ET-1194023 window check-in 2026-12-15 13:42 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5448364 ARNULFO MUNGUIA LOAD IN_PROGRESS - 215 stale tickets",
    anomaly: false },
  { door: "DOCK55", status: "Occupied", assignee: "DANIEL BELTRAN LOAD IN_PROGRESS", customer: "ORG-655875", taskIds: ["TASK-5448417"],
    duration: "3m occupied (entry ET-1194072 window check-in 2026-12-15 14:51 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5448417 DANIEL BELTRAN LOAD IN_PROGRESS - 216 stale tickets",
    anomaly: false },
  { door: "DOCK56", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 209 stale tickets",
    anomaly: false },
  { door: "DOCK57", status: "Occupied", assignee: "Gonzalo Rangel RECEIVE IN_PROGRESS", customer: "ORG-685351", taskIds: ["TASK-5447729"],
    duration: "6h 34m occupied (entry ET-1193713 window check-in 2026-12-15 08:20 PT - dock AVAILABLE, space OCCUPIED - 1 open task(s): TASK-5447729 Gonzalo Rangel RECEIVE IN_PROGRESS - 162 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK58", status: "Occupied", assignee: "ARNULFO MUNGUIA RECEIVE IN_PROGRESS", customer: "ORG-585450", taskIds: ["TASK-5438792"],
    duration: "11d 6h 10m occupied (entry ET-1188647 window check-in 2026-12-04 08:45 PT - dock AVAILABLE, space EMPTY - 1 open task(s): TASK-5438792 ARNULFO MUNGUIA RECEIVE IN_PROGRESS - 117 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK59", status: "Occupied", assignee: "DANIELA GONZALEZ RECEIVE NEW", customer: "ORG-655875", taskIds: ["TASK-5448419"],
    duration: "0m occupied (29s - entry ET-1194073 window check-in 2026-12-15 14:54 PT - dock OCCUPIED, space EMPTY - 1 open task(s): TASK-5448419 DANIELA GONZALEZ RECEIVE NEW - 86 stale tickets",
    anomaly: false },
  { door: "DOCK60", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 95 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK61", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space OCCUPIED - 0 open task(s) - 59 stale tickets",
    anomaly: false },
  { door: "DOCK62", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 68 stale tickets",
    anomaly: false },
  { door: "DOCK63", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 48 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK64", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 63 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK65", status: "Occupied", assignee: "julian rios RECEIVE IN_PROGRESS", customer: "ORG-585450", taskIds: ["TASK-5429183"],
    duration: "21d 5h 18m occupied (entry ET-1185386 window check-in 2026-11-24 09:36 PT - dock OCCUPIED, space OCCUPIED - 1 open task(s): TASK-5429183 julian rios RECEIVE IN_PROGRESS - 55 stale tickets",
    anomaly: false },
  { door: "DOCK66", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 46 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK67", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 53 stale tickets",
    anomaly: false },
  { door: "DOCK68", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock AVAILABLE, space EMPTY - 0 open task(s) - 51 stale tickets",
    anomaly: false },
  { door: "DOCK69", status: "Occupied", assignee: "Jorge Antonio Franco RECEIVE NEW", customer: "ORG-655875", taskIds: ["TASK-5381972"],
    duration: "76d 5h 8m occupied (entry ET-1162686 window check-in 2026-09-30 10:46 PT, resolved at UTC-7 because it precedes the 2026-11-01 fall-back - dock AVAILABLE, space EMPTY - 1 open task(s): TASK-5381972 Jorge Antonio Franco RECEIVE NEW - 36 stale tickets - ANOMALY: live occupancy while dockStatus reads AVAILABLE",
    anomaly: true },
  { door: "DOCK70", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 29 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK71", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space OCCUPIED - 0 open task(s) - 16 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
  { door: "DOCK72", status: "Available", assignee: null, customer: null, taskIds: [],
    duration: "No live occupancy (ticket open / work closed) - dock OCCUPIED, space EMPTY - 0 open task(s) - 13 stale tickets - ANOMALY: flag OCCUPIED with no live job",
    anomaly: true },
];

const occupied = doors.filter((d) => d.status === "Occupied").length;
const reserved = doors.filter((d) => d.status === "Reserved").length;
const doorsWithTasks = doors.filter((d) => d.taskIds.length > 0).length;
const anomalyDoors = doors.filter((d) => d.anomaly).length;
const available = doors.filter((d) => d.status === "Available").length;

export const kpiMetrics: KpiMetric[] = [
  { label: "Doors Occupied", value: `${occupied}/23`, numerator: occupied, denominator: 23, percentage: 39.1 },
  { label: "Doors w/ Active Tasks", value: `${doorsWithTasks}`, numerator: doorsWithTasks, denominator: 23, percentage: 43.5 },
  { label: "Doors Available", value: `${available}`, numerator: available, denominator: 23, percentage: 52.2 },
  { label: "Anomalies", value: `${anomalyDoors}`, numerator: anomalyDoors, denominator: 23, percentage: 47.8 },
];

export const reservedDoorCount = reserved;

export const dockFlagOccupiedCount = 12; // `dockStatus` = OCCUPIED, flag only
export const dockFlagReservedCount = 3; // `dockStatus` = RESERVED, flag only (DOCK50, DOCK51, DOCK53)
export const dockFlagMatchingLive = 5; // flagged OCCUPIED and live: DOCK52, DOCK54, DOCK55, DOCK59, DOCK65
export const doorsOccupiedLive = 9;
// Every door without a live ticket (14 = 14); all 23 doors still carry stale tickets.
export const doorsTicketOpenWorkClosed = 14;
export const doorsOpenTaskNoTicket = 1; // DOCK50 - TASK-5090739, entry ET-1027622 not checked in
export const doorsGateCheckedOut = 0;
export const doorsClear = 0;

// BAY 4 ACTIVE TASKS: 12 total = 8 RECEIVE + 4 LOAD on 10 doors
// (DOCK50, DOCK52, DOCK53, DOCK54, DOCK55, DOCK57, DOCK58, DOCK59, DOCK65, DOCK69).
// GURUNANDA scope 7; ORG-585450 (KARAKA, LLC) 4; ORG-685351 (MAMMA CHIA) 1. DOCK53 carries three
// open tasks (TASK-5448218 LOAD IN_PROGRESS, TASK-5448362 RECEIVE NEW and TASK-5447825 RECEIVE
// IN_PROGRESS), which is why 12 tasks sit on 10 doors.
export const bay4AllCustomerActiveTaskCount = 12;
export const bay4AllCustomerActiveReceiveCount = 8;
export const bay4AllCustomerActiveLoadCount = 4;

// Assignments by assignee - GURUNANDA scope (ORG-655875), the scope this panel has always
// published. Live open tasks at the snapshot = 7. Names reproduced exactly as WISE returns them in
// assigneeUserName; no two assignees are merged (DANIEL BELTRAN and DANIELA GONZALEZ are distinct
// users, u1932077596691410945 and u11769).
export const assigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 3 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
];

// Same measure across ALL customers at Bay-4 doors = 12 tasks.
export const allCustomerAssigneeSummaries: AssigneeSummary[] = [
  { name: "ARNULFO MUNGUIA", taskCount: 6 },
  { name: "DANIEL BELTRAN", taskCount: 1 },
  { name: "DANIELA GONZALEZ", taskCount: 1 },
  { name: "Gonzalo Rangel", taskCount: 1 },
  { name: "Jorge Antonio Franco", taskCount: 1 },
  { name: "daira gonzalez", taskCount: 1 },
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

// Inbound vs outbound mix - FACILITY-WIDE APPOINTMENTS, 2026-12-15 PT: 25 inbound : 88 outbound
// of 113 appointments that are NOT excluded (115 rows pulled, 2 CANCEL-led OUTBOUND rows removed;
// no outbound row lacks a load object). Appointment-level and facility-wide by necessity -
// appointments carry no dock/bay field, so no Bay-4-scoped version exists. Labels stay exactly
// "Outbound"/"Inbound"; OperationalMetrics.tsx keys colours off them.
export const inboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 88, total: 113 },
  { label: "Inbound", count: 25, total: 113 },
];
export const appointmentMixAvailable = true;

export const gurunandaInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 21, total: 24 },
  { label: "Inbound", count: 3, total: 24 },
];

// Surrounding days, re-read by this pull (excluded rows removed).
export const appointmentDayContext = {
  dayPT: "2026-12-15",
  day: { inbound: 25, outbound: 88, total: 113 },
  carriedForward: {
    "2026-12-14": { inbound: 30, outbound: 106, total: 136 },
    "2026-12-13": { inbound: 1, outbound: 0, total: 1 },
    "2026-12-12": { inbound: 3, outbound: 0, total: 3 },
  },
  note: "2026-12-14, 2026-12-13 and 2026-12-12 were re-read by this pull, not carried forward. 2026-12-15 PT is a Tuesday and the pull lands at 2026-12-15 2:54:57 PM PT, mid-shift: 25 inbound and 88 outbound appointments are booked for the day, of which 53 outbound loads have reached SHIPPED or LOADED and 1 of the 25 scheduled receipts has reached RECEIVED / CLOSED / TASK_COMPLETED. The weekend carried no OUTBOUND appointments at all (0 on 2026-12-12 and 0 on 2026-12-13), which is why no weekend outbound rate exists; 2026-12-16 was read for forward context (22 IN + 62 OUT) and is not used for any rate on this page.",
} as const;

// Mix of the 12 ACTIVE Bay-4 tasks (door-scoped, physical): 4 LOAD (outbound) + 8 RECEIVE (inbound).
export const activeInboundOutboundMix: MixMetric[] = [
  { label: "Outbound", count: 4, total: 12 },
  { label: "Inbound", count: 8, total: 12 },
];

// Schedule Data - facility-wide, 2026-12-15 PT. Denominators are the day's appointment counts
// (excluded rows removed), because the door cannot be joined to an appointment any other way.
export const scheduleScope = "facility-wide" as const;
export const scheduleAvailable = true; // 25 scheduled INBOUND appointments today
export const scheduleNotComputableReason =
  "Not applicable at this snapshot: the inbound denominator is 25, so the rate is computed and published as 1 of 25.";
export const outboundScheduleAvailable = true; // 88 scheduled OUTBOUND appointments today
export const scheduledInboundOrders = 25;
export const scheduledInboundReceived = 1;
export const scheduledOutboundOrders = 88;
export const scheduledOutboundLoaded = 53;
export const pctScheduledInboundReceived = 4.0;
// 53 of 88: the numerator counts loads at SHIPPED or LOADED; the other 35 of the day's 88 load
// objects sit at {"NEW": 27, "LOADING": 8} at the 23:03:33Z read. This is an in-progress figure
// for 2026-12-15 PT (2026-12-15 2:54:57 PM PT), not a result for the day. The last completed day
// (2026-12-14) is published separately in priorOperatingDaySchedule and is never substituted into
// today's KPI.
export const pctScheduledOutboundLoaded = 60.2;
// Receipts at IN_PROGRESS etc. counted as reached (separate, additive measure).
export const scheduledInboundReceivedIncludingInProgress = 13;
export const pctScheduledInboundReceivedIncludingInProgress = 52.0;
// GURUNANDA (ORG-655875) subset of the same two rates.
export const gurunandaScheduledInboundOrders = 3;
export const gurunandaScheduledInboundReceived = 0;
export const pctGurunandaScheduledInboundReceived = 0.0;
export const gurunandaScheduledOutboundOrders = 21;
export const gurunandaScheduledOutboundLoaded = 15;
export const pctGurunandaScheduledOutboundLoaded = 71.4;
export const bay4ScopedScheduleRateComputable = false;
export const bay4ScopedScheduleRateNote =
  "Not computable: appointments carry no dock/bay field, and preCheckNo -> entry ticket -> dockId resolves only a handful of rows. No Bay-4 percentage is asserted.";

// Last completed operating day (2026-12-14 PT) - re-read by this pull. Its own object so it can
// never be mistaken for today's rate. A Monday that carried BOTH sides: 30 scheduled inbound
// appointments (32 rows - 2 CANCEL-led inbound rows excluded) with 8 at RECEIVED / CLOSED /
// TASK_COMPLETED (26.7%), and 106 scheduled outbound appointments carrying a load object (107
// rows - 1 row with no load object), 88 at SHIPPED / LOADED (83.0%).
// At this snapshot the most recent completed day is also the last one that carried a scheduled
// OUTBOUND set, so lastBookedDaySchedule and priorOperatingDaySchedule describe the same day;
// each stays in its own object so neither can be misread as today's figure.
export const lastBookedDaySchedule = {
  dayPT: "2026-12-14",
  inboundOrders: 30,
  inboundReceived: 8,
  pctInboundReceived: 26.7,
  inboundStatusBreakdown: {"CLOSED": 8, "IMPORTED": 7, "FORCE_CLOSED": 9, "IN_PROGRESS": 4, "EXCEPTION": 2},
  outboundOrders: 106,
  outboundLoaded: 88,
  pctOutboundLoaded: 83.0,
  note: "re-read on 2026-12-15 2:54:57 PM PT - inbound 8 of 30 = 26.7% strict (12 of 30 = 40.0% including IN_PROGRESS); outbound 88 of 106 = 83.0%. 139 appointment rows were pulled for the day: 32 inbound rows (2 CANCEL-led excluded -> 30) and 107 outbound rows (0 CANCEL-led, 1 without a load object -> 106). The prior snapshot published 109 as the outbound denominator because it counted the 2 CANCEL-led inbound rows as orders and counted the row with no load object; the row counts themselves did not change - the same 139 rows read identically at 22:49Z and 23:00Z",
} as const;
export const lastBookedDayScheduleRederived = true;

// Last completed operating day that actually carried a scheduled OUTBOUND set (2026-12-14 PT) -
// re-read by this pull, kept in its own object so the 83.0% outbound figure can never be read as
// today's or as last night's result. The strict inbound count is 8 of 30: the 30 inbound
// appointments carry {"CLOSED": 8, "IMPORTED": 7, "FORCE_CLOSED": 9, "IN_PROGRESS": 4, "EXCEPTION": 2}. The outbound side is
// 88 of 106 loads at SHIPPED or LOADED ({"SHIPPED": 75, "LOADED": 13, "NEW": 16, "LOADING": 1, "CANCELLED": 1}).
export const priorOperatingDaySchedule = {
  dayPT: "2026-12-14",
  inboundOrders: 30,
  inboundReceived: 8,
  pctInboundReceived: 26.7,
  inboundStatusBreakdown: {"CLOSED": 8, "IMPORTED": 7, "FORCE_CLOSED": 9, "IN_PROGRESS": 4, "EXCEPTION": 2},
  outboundOrders: 106,
  outboundLoaded: 88,
  pctOutboundLoaded: 83.0,
  note: "re-read on 2026-12-15 2:54:57 PM PT; inbound 8 of 30 = 26.7% strict (12 of 30 = 40.0% including IN_PROGRESS), outbound 88 of 106 = 83.0%. Receipts and loads are live WMS records and keep moving after the appointment day closes, so this day differs from the reading taken on 2026-12-15 1:03:20 PM PT (8 of 30 / 85 of 109): three more 2026-12-14 loads have reached SHIPPED / LOADED, and the denominator is now the documented 106 (107 outbound rows minus the 1 carrying no load object; the 2 CANCEL-led rows on this day were inbound, so they never belonged in an outbound denominator). The filter and the status sets are unchanged",
} as const;
export const priorOperatingDayScheduleRederived = true;

export const outboundScheduleNotComputableReason =
  "Not applicable at this snapshot: 2026-12-15 PT carries 88 scheduled OUTBOUND appointments facility-wide, so the loaded rate is computed and published as 53 of 88 = 60.2% (numerator = loads at SHIPPED or LOADED). It is an in-progress figure at 2026-12-15 2:54:57 PM PT, not a result for the day.";
// Historic gate-check-out reading from the 2026-12-02 reconciliation pull - kept for history only.
export const reconciliationOutboundGateProxy = {
  loaded: 22,
  scheduled: 110,
  pct: 20.0,
  reproducible: false,
  note: "gate-check-out proxy from the 2026-12-02 18:54 PST reconciliation pull; kept for history only and not refreshed",
};

// Facility context for the day, measured from the appointment payloads.
// Receipt status mix across the 25 inbound appointments' receipts: {"IMPORTED": 7, "OPEN": 3,
// "IN_PROGRESS": 12, "FORCE_CLOSED": 2, "CLOSED": 1}.
// Load status mix across the 88 outbound loads (23:03:33Z read): {"NEW": 27, "SHIPPED": 37,
// "LOADED": 16, "LOADING": 8}.
export const facilityWideReceiptsCreated = 25; // inbound appointments scheduled (receipts behind them)
export const facilityWideReceiptsReceived = 1; // receipts reached RECEIVED / CLOSED / TASK_COMPLETED
export const facilityWideLoadsCreated = 88; // outbound appointments scheduled (loads behind them)
export const facilityWideLoadsShipped = 53; // load objects at status SHIPPED / LOADED
export const facilityWideContextRederived = true;

export const appointmentCrossCheck = {
  window: ["2026-12-15T00:00:00", "2026-12-15T23:59:59"],
  scope: "facility-wide",
  facilityWide: { appointments: 115, inbound: 25, outbound: 90, cancelLed: 2, noAppointmentActions: 0 },
  // status mixes below are the published (excluded rows removed) set
  statusBreakdown: {
    inbound: {"IMPORTED": 7, "OPEN": 3, "IN_PROGRESS": 12, "FORCE_CLOSED": 2, "CLOSED": 1},
    outbound: {"NEW": 27, "SHIPPED": 37, "LOADED": 16, "LOADING": 8},
  },
  gurunanda: { appointments: 24, inbound: 3, outbound: 21 },
  // An appointment cannot be attributed to a Bay-4 door, so no Bay-4 subset is published.
  bay4SubsetAvailable: false,
};

// Door-scoped completion: tasks that STARTED today at Bay-4 docks (startTime on 2026-12-15 PT;
// NEW tasks carry no startTime and are not counted as started). Ten LOAD and four RECEIVE tasks
// started on 2026-12-15 PT; seven LOAD and two RECEIVE have already closed, so both percentages
// are published on a non-zero denominator.
export const doorScopedCompletion = {
  scope: "Bay-4 docks (DOCK50-DOCK72)",
  published: true,
  load: {
    startedToday: 10,
    closed: 7,
    inProgress: 3,
    pctClosed: 70.0,
  },
  receive: {
    published: true,
    startedToday: 4,
    closed: 2,
    inProgress: 2,
    pctClosed: 50.0,
    reason: "4 receive tasks have started on 2026-12-15 PT by this snapshot; 2 are closed (TASK-5446938, TASK-5447787) and 2 are IN_PROGRESS (TASK-5447729, TASK-5447825)",
  },
  reason: "10 LOAD and 4 RECEIVE tasks started on these 23 doors on 2026-12-15 PT by 2026-12-15 2:54:57 PM PT; 7 LOAD and 2 RECEIVE have closed, so both completion rates are published on a non-zero denominator. Four NEW tasks carry no startTime and are excluded from the started count by definition",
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
  liveOutTaskIds: ["TASK-5448218", "TASK-5448363", "TASK-5448364"],
  liveInTaskIds: [],
  closedToday: 3,
  closedTodayOut: 3,
  closedTodayIn: 0,
  closedTodayTaskIds: ["TASK-5447042", "TASK-5447254", "TASK-5447429"],
  transactionsToday: 6,
  arnulfoLiveBay4Tasks: 6,
  arnulfoLiveBay4Gurunanda: 3,
  arnulfoLiveBay4OtherCustomers: 3,
  gurunandaLiveBay4Load: 4,
  gurunandaLiveBay4Receive: 3,
  gurunandaLiveBay4Total: 7,
  note: "No WMS field stores a YMS task name, so no count is asserted against the literal name. The filter above is the documented interpretation and every row it matches is listed by task id. Arnulfo's 3 other live Bay-4 task(s) (TASK-5448362 DOCK53 ORG-585450, TASK-5447825 DOCK53 ORG-585450, TASK-5438792 DOCK58 ORG-585450) sit outside the GURUNANDA scope. All 3 of his live GURUNANDA tasks are LOAD/PRE_LOAD on DOCK52, DOCK53 and DOCK54 - he has no live GURUNANDA RECEIVE today. The 15 Bay-4 closures on 2026-12-15 PT belong to DANIEL BELTRAN (6 LOAD), Fatima ponce (3 RECEIVE), ARNULFO MUNGUIA (3 LOAD), BARTOLO RAMIREZ (1 LOAD), CANDY MENDEZ (1 RECEIVE) and DANIELA GONZALEZ (1 RECEIVE), so the named filter's transaction count for the day is 3 live out + 0 live in + 3 closed out + 0 closed in = 6. A wider 'any timestamp today' read of the same filter returns 14 rows (5 of which started or closed today); that broader figure is not the published measure here and is not substituted for it.",
};

// Door occupancy duration is available for every live-occupied door that carries a checked-in entry
// ticket (9 of 9). Ticket-open/work-closed doors carry no occupancy duration.
export const doorDurationsAvailable = true;

// All 12 active Bay-4 task records (DOCK50-DOCK72) read at 2026-12-15 2:54:57 PM PT: 4 LOAD +
// 8 RECEIVE (7 GURUNANDA + 4 ORG-585450 + 1 ORG-685351). Anomalies on these rows are kept in place
// and flagged, never dropped or reassigned.
export const assignments: TaskRecord[] = [
  { taskId: "TASK-5090739", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5090739 - daira gonzalez (assigneeUserId 1948070158297014492) - IN_PROGRESS - RECEIVE - start 2025-10-21T13:21:14 - entry ET-1027622 - receipt(s): RN-5002143 - customer ORG-655875 - door DOCK50",
    assignee: "daira gonzalez", door: "DOCK50" },
  { taskId: "TASK-5381972", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5381972 - Jorge Antonio Franco (assigneeUserId 2060441422549078018) - NEW - RECEIVE - start no startTime - entry ET-1162686 - receipt(s): RN-5010583 - customer ORG-655875 - door DOCK69",
    assignee: "Jorge Antonio Franco", door: "DOCK69" },
  { taskId: "TASK-5429183", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5429183 - julian rios (assigneeUserId 1988318610789830658) - IN_PROGRESS - RECEIVE - start 2026-11-25T06:20:56 - entry ET-1185386 - receipt(s): RN-195876, RN-195671 - customer ORG-585450 - door DOCK65",
    assignee: "julian rios", door: "DOCK65" },
  { taskId: "TASK-5438792", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5438792 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-07T10:27:04 - entry ET-1188647 - receipt(s): RN-194357 - customer ORG-585450 - door DOCK58",
    assignee: "ARNULFO MUNGUIA", door: "DOCK58" },
  { taskId: "TASK-5447729", dns: "RECEIVE", customer: "ORG-685351",
    pieces: "TASK-5447729 - Gonzalo Rangel (assigneeUserId 2000828853478170980) - IN_PROGRESS - RECEIVE - start 2026-12-15T13:24:57 - entry ET-1193713 - receipt(s): RN-197110 - customer ORG-685351 - door DOCK57",
    assignee: "Gonzalo Rangel", door: "DOCK57" },
  { taskId: "TASK-5447825", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5447825 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - RECEIVE - start 2026-12-15T09:16:48 - entry ET-1193781 - receipt(s): RN-5012136 - customer ORG-585450 - door DOCK53",
    assignee: "ARNULFO MUNGUIA", door: "DOCK53" },
  { taskId: "TASK-5448218", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5448218 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - PRE_LOAD - start 2026-12-15T12:02:49 - entry ET-1193937 - load(s): LOAD-5046904, LOAD-5046897, LOAD-5046821 - customer ORG-655875 - door DOCK53",
    assignee: "ARNULFO MUNGUIA", door: "DOCK53" },
  { taskId: "TASK-5448362", dns: "RECEIVE", customer: "ORG-585450",
    pieces: "TASK-5448362 - ARNULFO MUNGUIA (assigneeUserId 89) - NEW - RECEIVE - start no startTime - entry ET-1193706 - receipt(s): RN-197083 - customer ORG-585450 - door DOCK53",
    assignee: "ARNULFO MUNGUIA", door: "DOCK53" },
  { taskId: "TASK-5448363", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5448363 - ARNULFO MUNGUIA (assigneeUserId 89) - NEW - LOAD - PRE_LOAD - start no startTime - entry ET-1194022 - load(s): LOAD-5046903 - customer ORG-655875 - door DOCK52",
    assignee: "ARNULFO MUNGUIA", door: "DOCK52" },
  { taskId: "TASK-5448364", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5448364 - ARNULFO MUNGUIA (assigneeUserId 89) - IN_PROGRESS - LOAD - PRE_LOAD - start 2026-12-15T14:11:30 - entry ET-1194023 - load(s): LOAD-5046942 - customer ORG-655875 - door DOCK54",
    assignee: "ARNULFO MUNGUIA", door: "DOCK54" },
  { taskId: "TASK-5448417", dns: "LOAD", customer: "ORG-655875",
    pieces: "TASK-5448417 - DANIEL BELTRAN (assigneeUserId 1932077596691410945) - IN_PROGRESS - LOAD - LIVE_LOAD - start 2026-12-15T14:57:35 - entry ET-1194072 - load(s): LOAD-5046742 - customer ORG-655875 - door DOCK55",
    assignee: "DANIEL BELTRAN", door: "DOCK55" },
  { taskId: "TASK-5448419", dns: "RECEIVE", customer: "ORG-655875",
    pieces: "TASK-5448419 - DANIELA GONZALEZ (assigneeUserId 11769) - NEW - RECEIVE - start no startTime - entry ET-1194073 - receipt(s): RN-5012128 - customer ORG-655875 - door DOCK59",
    assignee: "DANIELA GONZALEZ", door: "DOCK59" },
];
