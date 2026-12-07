export type Agency = "mta" | "metro_north" | "njtransit";
export type FeedKind = "static" | "realtime";
export type Product = "schedule" | "trip_updates" | "vehicles" | "alerts";
export type Auth = "none" | "mta_bus" | "njt_rail" | "njt_bus";

export interface Feed {
  id: string;
  dataset: string;
  name: string;
  kind: FeedKind;
  url: string;
  auth: Auth;
  products: Product[];
}

export const AGENCY: Agency = "njtransit";

const njtFeeds = (mode: "rail" | "bus"): Feed[] => {
  const base =
    mode === "rail" ? "https://raildata.njtransit.com/api/GTFSRT" : "https://pcsdata.njtransit.com/api/GTFSG2";
  return [
    // The current authenticated API serves both schedule archives and protobuf data.
    {
      id: mode,
      dataset: mode,
      name: `NJ Transit ${mode} schedules`,
      kind: "static",
      url: `${base}/getGTFS`,
      auth: `njt_${mode}`,
      products: ["schedule"],
    },
    ...(
      [
        ["trip_updates", "getTripUpdates"],
        ["vehicles", "getVehiclePositions"],
        ["alerts", "getAlerts"],
      ] as const
    ).map(
      ([product, method]): Feed => ({
        id: `${mode}_${product}`,
        dataset: mode,
        name: `NJ Transit ${mode} ${product}`,
        kind: "realtime",
        url: `${base}/${method}`,
        auth: `njt_${mode}`,
        products: [product],
      }),
    ),
  ];
};

export const FEEDS: Feed[] = [...njtFeeds("rail"), ...njtFeeds("bus")];

export function getFeed(provider: Agency, id: string, product?: Product): Feed {
  if (provider !== AGENCY) throw new Error(`This worker serves ${AGENCY}, not ${provider}`);
  const feed = FEEDS.find((f) => f.id === id);
  if (!feed) throw new Error(`Unknown ${provider} feed; use ${provider}.main.feeds to list valid feed IDs`);
  if (product && !feed.products.includes(product))
    throw new Error(`Feed ${id} does not supply ${product}; use feeds to choose a compatible feed`);
  return feed;
}

/** Explicit operator configuration, also used by the offline HTTP fixture suite. */
export function endpoint(provider: Agency, feed: Feed): string {
  return process.env[`${provider}_${feed.id}_URL`.toUpperCase()] || feed.url;
}
