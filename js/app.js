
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

