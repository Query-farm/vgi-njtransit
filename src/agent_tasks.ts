// Public feed-discovery questions; SQL graders are private.
export const AGENT_TASKS = [
  {
    name: "feeds",
    prompt:
      "List every official NJ Transit feed_id and kind from the feed directory, ordered by feed_id. Do not limit the number of rows. This directory requires no network access.",
  },
  {
    name: "agencies",
    prompt:
      "Using the bundled synthetic schedule (source sample:schedule, feed rail), return agency_id, agency_name and agency_timezone, ordered by agency_id.",
  },
  {
    name: "stops",
    prompt:
      "Using the bundled synthetic schedule (source sample:schedule, feed rail), return stop_id, stop_name, stop_lat and stop_lon, ordered by stop_id.",
  },
  {
    name: "routes",
    prompt:
      "Using the bundled synthetic schedule (source sample:schedule, feed rail), return route_id, route_short_name and route_long_name, ordered by route_id.",
  },
  {
    name: "trips",
    prompt:
      "Using the bundled synthetic schedule (source sample:schedule, feed rail), return trip_id, route_id, service_id and trip_headsign, ordered by trip_id.",
  },
  {
    name: "stop_times",
    prompt:
      "Using the bundled synthetic schedule (source sample:schedule, feed rail), return trip_id, stop_id, stop_sequence and arrival_time, ordered by trip_id and stop_sequence. Preserve service-day times beyond midnight as text.",
  },
  {
    name: "calendar",
    prompt:
      "How many weekly service-calendar rows are in the bundled synthetic schedule (source sample:schedule, feed rail)? Return one row with a count named service_calendars, including a zero count when the optional file is absent.",
  },
  {
    name: "calendar_dates",
    prompt:
      "Using the bundled synthetic schedule (source sample:schedule, feed rail), return service_id, date and exception_type, ordered by service_id and date.",
  },
  {
    name: "trip_updates",
    prompt:
      "Using the bundled synthetic realtime snapshot (source sample:realtime, feed rail_trip_updates), return trip_id, route_id, trip_relationship and delay, ordered by trip_id. Include cancelled trips.",
  },
  {
    name: "arrivals",
    prompt:
      "Using the bundled synthetic realtime snapshot (source sample:realtime, feed rail_trip_updates), return trip_id, stop_id, arrival_time and arrival_delay, ordered by trip_id and stop_id. Preserve unknown predictions as NULL and reported zero delays as zero.",
  },
  {
    name: "vehicles",
    prompt:
      "Using the bundled synthetic realtime snapshot (source sample:realtime, feed rail_vehicles), return vehicle_id, route_id, latitude and longitude, ordered by vehicle_id. Include vehicles without a reported position.",
  },
  {
    name: "alerts",
    prompt:
      "Using the bundled synthetic realtime snapshot (source sample:realtime, feed rail_alerts), return entity_id, header_text and effect, ordered by entity_id.",
  },
];
