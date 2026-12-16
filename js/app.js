(function () {
  "use strict";

  const { parseQuery, formatLocation, formatTimezone } = window.IPUtils;
  const { getTheme } = window.LocationThemes;
  const API_KEY = "at_bsIBIbnqmF3twPAbsVkUrnwCKU0oV";
  const ZOOM = 13;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /*  DOM */
  const header = document.querySelector(".header");
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  const button = form.querySelector(".search__button");
  const errorEl = document.getElementById("search-error");
  const statusEl = document.getElementById("status");
  const resultsEl = document.getElementById("results");
  const out = {
    ip: document.getElementById("ip"),
    location: document.getElementById("location"),
    timezone: document.getElementById("timezone"),
    isp: document.getElementById("isp"),
  };
