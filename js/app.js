
"use strict";

// Settings 

const API_KEY = "at_bsIBIbnqmF3twPAbsVkUrnwCKU0oV";
const CARTO_KEY = "cb1_5rap_1_6b4d01309f72b6df6af035df";
const API_URL = "https://geo.ipify.org/api/v2/country,city";
const MAP_ZOOM = 13;

// Page elements

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const button = form.querySelector(".search__button");
const errorText = document.getElementById("search-error");
const statusText = document.getElementById("status");
const resultsCard = document.getElementById("results");

const ipText = document.getElementById("ip");
const locationText = document.getElementById("location");
const timezoneText = document.getElementById("timezone");
const ispText = document.getElementById("isp");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Map (Leaflet)

// Start on a default view; moves as soon as the first lookup finishes.
const map = L.map("map", { zoomControl: false }).setView([40.6782, -73.9442], MAP_ZOOM);

// The results card covers the top-left corner, so put the zoom buttons bottom-right.
L.control.zoom({ position: "bottomright" }).addTo(map);

L.tileLayer(`https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5rap_1_6b4d01309f72b6df6af035df`, {
  maxZoom: 19,
  subdomains: "abcd",
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors ' +
    '&copy; <a href="https://carto.com/attributions">CARTO</a>',
}).addTo(map);

const locationIcon = L.icon({
  iconUrl: "./images/icon-location.svg",
  iconSize: [46, 56],
  iconAnchor: [23, 56], // the tip of the pin sits on the location
});

let marker = null;

function showOnMap(lat, lng) {
  if (marker) {
    marker.setLatLng([lat, lng]);
  } else {
    marker = L.marker([lat, lng], { icon: locationIcon, keyboard: false, interactive: false }).addTo(map);
  }
  map.setView([lat, lng], MAP_ZOOM, { animate: !reduceMotion.matches });
}

// Checking typed input by the user 

function isIPv4(value) {
// Four numbers from 0 to 255, separated by dots, e.g. 192.212.174.101
  return /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/.test(value);
}

function isIPv6(value) {
  // e.g. 2001:4860:4860::8888. The browser's URL parser checks the format for us.
  if (!value.includes(":")) return false;
  try {
    new URL(`http://[${value}]/`);
    return true;
  } catch {
    return false;
  }
}

function isDomain(value) {
// Letters, numbers and hyphens, with at least one dot, e.g. google.com
  return /^(?!-)([a-z0-9-]{1,63}(?<!-)\.)+[a-z]{2,63}$/i.test(value);
}

// Formatting the results to match the design

// IPify returns US states as full names ("New York") this converts the names into their two-letter postal codes.
const US_STATES = {
  Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA", Colorado: "CO",
  Connecticut: "CT", Delaware: "DE", "District of Columbia": "DC", Florida: "FL", Georgia: "GA",
  Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA", Kansas: "KS", Kentucky: "KY",
  Louisiana: "LA", Maine: "ME", Maryland: "MD", Massachusetts: "MA", Michigan: "MI", Minnesota: "MN",
  Mississippi: "MS", Missouri: "MO", Montana: "MT", Nebraska: "NE", Nevada: "NV", "New Hampshire": "NH",
  "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY", "North Carolina": "NC", "North Dakota": "ND",
  Ohio: "OH", Oklahoma: "OK", Oregon: "OR", Pennsylvania: "PA", "Rhode Island": "RI",
  "South Carolina": "SC", "South Dakota": "SD", Tennessee: "TN", Texas: "TX", Utah: "UT", Vermont: "VT",
  Virginia: "VA", Washington: "WA", "West Virginia": "WV", Wisconsin: "WI", Wyoming: "WY",
};

// "Brooklyn", "New York", "10001", "US"  →  "Brooklyn, NY 10001"
function formatLocation(location) {
  let region = location.region;
  if (location.country === "US" && US_STATES[region]) region = US_STATES[region];
  if (region === location.city) region = ""; // avoid "Tokyo, Tokyo"

  const place = [location.city, region].filter(Boolean).join(", ");
  return [place, location.postalCode].filter(Boolean).join(" ") || location.country || "Unknown";
}

// "-05:00"  →  "UTC -05:00"
function formatTimezone(offset) {
  return offset ? `UTC ${offset}` : "Unknown";
}

// Getting the data from IPify

// query is { ip: "8.8.8.8" }, { domain: "google.com" }, or {} for the visitor's own IP.
async function fetchLocation(query) {
  const params = new URLSearchParams({ apiKey: API_KEY });
  if (query.ip) params.set("ipAddress", query.ip);
  if (query.domain) params.set("domain", query.domain);

  const response = await fetch(`${API_URL}?${params}`);

  if (!response.ok) {
    const error = new Error(`IPify request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

function errorMessage(error) {
  if (error.status === 401 || error.status === 403) return "The API key is missing or invalid.";
  if (error.status === 429) return "Too many requests. Please wait a moment and try again.";
  if (error.status === 400 || error.status === 422) return "No results for that IP address or domain.";
  if (error instanceof TypeError) return "Couldn't reach the location service. Check your connection.";
  return "Something went wrong. Please try again.";
}
