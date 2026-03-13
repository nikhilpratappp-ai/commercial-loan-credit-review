function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
import { c as _c } from "react/compiler-runtime";
import { useState, useMemo, useRef, useEffect } from "react";

// ─── MOODY'S 21-POINT SCALE ───────────────────────────────────────────────────
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
var MOODYS = [{
  r: "Aaa",
  n: 1,
  c: "#0F6E56",
  l: "Exceptional"
}, {
  r: "Aa1",
  n: 2,
  c: "#1D9E75",
  l: "Excellent"
}, {
  r: "Aa2",
  n: 3,
  c: "#1D9E75",
  l: "Excellent"
}, {
  r: "Aa3",
  n: 4,
  c: "#3B6D11",
  l: "Very Strong"
}, {
  r: "A1",
  n: 5,
  c: "#639922",
  l: "Strong"
}, {
  r: "A2",
  n: 6,
  c: "#639922",
  l: "Strong"
}, {
  r: "A3",
  n: 7,
  c: "#639922",
  l: "Strong"
}, {
  r: "Baa1",
  n: 8,
  c: "#BA7517",
  l: "Adequate"
}, {
  r: "Baa2",
  n: 9,
  c: "#BA7517",
  l: "Adequate"
}, {
  r: "Baa3",
  n: 10,
  c: "#EF9F27",
  l: "Adequate"
}, {
  r: "Ba1",
  n: 11,
  c: "#E24B4A",
  l: "Speculative"
}, {
  r: "Ba2",
  n: 12,
  c: "#E24B4A",
  l: "Speculative"
}, {
  r: "Ba3",
  n: 13,
  c: "#E24B4A",
  l: "Speculative"
}, {
  r: "B1",
  n: 14,
  c: "#A32D2D",
  l: "Highly Spec."
}, {
  r: "B2",
  n: 15,
  c: "#A32D2D",
  l: "Highly Spec."
}, {
  r: "B3",
  n: 16,
  c: "#A32D2D",
  l: "Highly Spec."
}, {
  r: "Caa1",
  n: 17,
  c: "#791F1F",
  l: "Poor Stand."
}, {
  r: "Caa2",
  n: 18,
  c: "#791F1F",
  l: "Poor Stand."
}, {
  r: "Caa3",
  n: 19,
  c: "#501313",
  l: "Very Poor"
}, {
  r: "Ca",
  n: 20,
  c: "#501313",
  l: "Near Default"
}, {
  r: "C",
  n: 21,
  c: "#2C2C2A",
  l: "Default"
}];
var LGD = [{
  band: "LGD1",
  range: "0–10%",
  mid: 0.05
}, {
  band: "LGD2",
  range: "10–30%",
  mid: 0.20
}, {
  band: "LGD3",
  range: "30–50%",
  mid: 0.40
}, {
  band: "LGD4",
  range: "50–70%",
  mid: 0.60
}, {
  band: "LGD5",
  range: "70–90%",
  mid: 0.80
}, {
  band: "LGD6",
  range: "90–100%",
  mid: 0.95
}];
var IND_COLORS = ["#1D9E75", "#639922", "#BA7517", "#E24B4A", "#378ADD", "#7F77DD", "#D85A30", "#5F5E5A", "#0F6E56", "#A32D2D"];

// ─── DEMO DATA ─────────────────────────────────────────────────────────────────
var DEMO = [{
  id: "CL-001",
  borrower: "Apex Manufacturing Co.",
  industry: "Manufacturing",
  amount: 12500000,
  dscr: 1.42,
  ltv: 0.68,
  dti: 0.38,
  fico: 710,
  revenue: 28000000,
  debtService: 1200000,
  collateral: "Equipment + RE",
  humanRatings: [8, 9, 8, 10],
  status: "Active",
  dpd: 0
}, {
  id: "CL-002",
  borrower: "Ridgeline Hospitality LLC",
  industry: "Hospitality",
  amount: 8750000,
  dscr: 1.10,
  ltv: 0.89,
  dti: 0.52,
  fico: 640,
  revenue: 5200000,
  debtService: 890000,
  collateral: "Real Estate",
  humanRatings: [13, 14, 15, 12],
  status: "Watch",
  dpd: 30
}, {
  id: "CL-003",
  borrower: "NovaTech Solutions Inc.",
  industry: "Technology",
  amount: 3200000,
  dscr: 2.10,
  ltv: 0.45,
  dti: 0.22,
  fico: 780,
  revenue: 18000000,
  debtService: 420000,
  collateral: "A/R + Equipment",
  humanRatings: [4, 5, 4, 5],
  status: "Active",
  dpd: 0
}, {
  id: "CL-004",
  borrower: "Coastal Retail Partners",
  industry: "Retail",
  amount: 5600000,
  dscr: 0.98,
  ltv: 0.94,
  dti: 0.61,
  fico: 590,
  revenue: 9100000,
  debtService: 750000,
  collateral: "Inventory + RE",
  humanRatings: [17, 18, 16, 19],
  status: "Criticized",
  dpd: 60
}, {
  id: "CL-005",
  borrower: "GreenFields Agriculture",
  industry: "Agriculture",
  amount: 2800000,
  dscr: 1.78,
  ltv: 0.56,
  dti: 0.31,
  fico: 720,
  revenue: 11500000,
  debtService: 310000,
  collateral: "Land + Equipment",
  humanRatings: [7, 7, 8, 6],
  status: "Active",
  dpd: 0
}, {
  id: "CL-006",
  borrower: "Meridian Healthcare Group",
  industry: "Healthcare",
  amount: 15000000,
  dscr: 1.55,
  ltv: 0.72,
  dti: 0.35,
  fico: 745,
  revenue: 42000000,
  debtService: 1800000,
  collateral: "Real Estate",
  humanRatings: [6, 6, 7, 5],
  status: "Active",
  dpd: 0
}, {
  id: "CL-007",
  borrower: "Stonebridge Construction",
  industry: "Construction",
  amount: 4100000,
  dscr: 1.22,
  ltv: 0.81,
  dti: 0.47,
  fico: 665,
  revenue: 14000000,
  debtService: 520000,
  collateral: "Equipment",
  humanRatings: [11, 12, 10, 13],
  status: "Watch",
  dpd: 0
}, {
  id: "CL-008",
  borrower: "Pacific Logistics Corp.",
  industry: "Transportation",
  amount: 9300000,
  dscr: 1.34,
  ltv: 0.63,
  dti: 0.40,
  fico: 700,
  revenue: 31000000,
  debtService: 980000,
  collateral: "Fleet + RE",
  humanRatings: [9, 10, 9, 11],
  status: "Active",
  dpd: 0
}];

// ─── CSV PARSER ───────────────────────────────────────────────────────────────
function parseCSV(text) {
  var clean = text.replace(/^\uFEFF/, "").trim();
  var lines = clean.split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  var headers = lines[0].split(",").map(function (h) {
    return h.trim().toLowerCase().replace(/\s+/g, "_");
  });
  var ALIASES = {
    loan_amount: "amount",
    loan_size: "amount",
    principal: "amount",
    debt_service_coverage: "dscr",
    dscr_ratio: "dscr",
    loan_to_value: "ltv",
    ltv_ratio: "ltv",
    debt_to_income: "dti",
    dti_ratio: "dti",
    credit_score: "fico",
    fico_score: "fico",
    annual_revenue: "revenue",
    total_revenue: "revenue",
    annual_debt_service: "debtService",
    debt_service: "debtService",
    collateral_type: "collateral",
    days_past_due: "dpd",
    loan_status: "status",
    credit_status: "status",
    company_name: "borrower",
    borrower_name: "borrower",
    entity_name: "borrower",
    sector: "industry",
    business_type: "industry"
  };
  return lines.slice(1).map(function (line, idx) {
    var cols = line.split(",");
    var obj = {
      id: "CSV-" + String(idx + 1).padStart(3, "0"),
      humanRatings: []
    };
    headers.forEach(function (h, i) {
      var key = ALIASES[h] || h;
      obj[key] = (cols[i] || "").trim();
    });
    ["amount", "dscr", "ltv", "dti", "fico", "revenue", "debtService", "dpd"].forEach(function (k) {
      if (obj[k] !== undefined) {
        var n = Number(String(obj[k]).replace(/[$,%]/g, ""));
        if (Number.isFinite(n)) obj[k] = n;
      }
    });
    if (!obj.debtService && obj.dscr && obj.revenue) obj.debtService = Number(obj.revenue) / (Number(obj.dscr) * 12) || 0;
    if (!obj.status) obj.status = "Active";
    if (!obj.dpd) obj.dpd = 0;
    if (!obj.collateral) obj.collateral = "Unspecified";
    return obj;
  });
}

// ─── DETERMINISTIC AGENTS (1, 2, 4) ──────────────────────────────────────────
function agentIntake(loan) {
  var required = ["borrower", "industry", "amount", "dscr", "ltv", "dti", "fico", "revenue", "debtService", "collateral"];
  var missing = required.filter(function (k) {
    return loan[k] === undefined || loan[k] === null || loan[k] === "";
  });
  var nd = _objectSpread(_objectSpread({}, loan), {}, {
    amount: +loan.amount,
    dscr: +loan.dscr,
    ltv: +loan.ltv,
    dti: +loan.dti,
    fico: +loan.fico,
    timestamp: new Date().toISOString()
  });
  var flags = [];
  if (nd.dscr < 1.0) flags.push("DSCR below 1.0 — negative cash flow coverage");
  if (nd.ltv > 0.95) flags.push("LTV exceeds 95% — critically undercollateralized");
  if (nd.fico < 600) flags.push("FICO below 600 — subprime credit profile");
  if (nd.dti > 0.55) flags.push("DTI exceeds 55% — excessive debt burden");
  return {
    isValid: missing.length === 0,
    nd: nd,
    missing: missing,
    flags: flags
  };
}
function agentCompliance(intake, loan) {
  var d = intake.nd;
  var notes = [];
  var score = 100;
  if (d.dscr < 1.25) {
    score -= 25;
    notes.push("DSCR " + d.dscr.toFixed(2) + " below policy minimum 1.25 — POLICY BREACH");
  }
  if (d.ltv > 0.85 && loan.industry === "Retail") {
    score -= 15;
    notes.push("Retail LTV > 85% breaches sector concentration limit");
  }
  if (d.dti > 0.50) {
    score -= 20;
    notes.push("DTI " + (d.dti * 100).toFixed(0) + "% exceeds 50% threshold");
  }
  if (d.fico < 650) {
    score -= 20;
    notes.push("FICO " + d.fico + " below minimum 650");
  }
  if (+loan.dpd >= 60) {
    score -= 25;
    notes.push(loan.dpd + "DPD — requires credit committee review");
  }
  if (loan.status === "Criticized") {
    score -= 15;
    notes.push("Classified as Criticized — enhanced monitoring required");
  }
  intake.flags.forEach(function (f) {
    score -= 10;
    notes.push(f);
  });
  score = Math.max(0, score);
  var cap = score < 40 ? 17 : score < 60 ? 14 : score < 75 ? 11 : score < 90 ? 8 : 21;
  var breaches = notes.filter(function (n) {
    return n.includes("BREACH") || n.includes("POLICY");
  });
  return {
    score: score,
    cap: cap,
    notes: notes,
    breaches: breaches
  };
}
function agentConsistency(ratingNum, loan) {
  var hr = loan.humanRatings || [];
  if (!hr.length) return {
    hasData: false
  };
  var mean = hr.reduce(function (a, b) {
    return a + b;
  }, 0) / hr.length;
  var std = Math.sqrt(hr.map(function (r) {
    return Math.pow(r - mean, 2);
  }).reduce(function (a, b) {
    return a + b;
  }, 0) / hr.length);
  var dev = Math.abs(ratingNum - mean);
  var sig = dev > 1.5;
  var dir = ratingNum > mean + 1.5 ? "AI is MORE conservative than human reviewers" : ratingNum < mean - 1.5 ? "AI is MORE lenient than human reviewers" : "AI aligns with human consensus";
  return {
    hasData: true,
    mean: mean,
    std: std,
    dev: dev,
    sig: sig,
    dir: dir,
    flag: sig ? "Deviation of " + dev.toFixed(1) + " notches — escalate for committee review" : null
  };
}

// fallback deterministic reasoning (used if API fails)
function deterministicReasoning(intake, compliance) {
  var d = intake.nd;
  var baseDP = d.dscr < 1.0 ? 0.35 : d.dscr < 1.15 ? 0.18 : d.dscr < 1.25 ? 0.10 : d.dscr < 1.5 ? 0.05 : d.dscr < 2.0 ? 0.02 : 0.01;
  var pd = Math.max(0.005, Math.min(0.80, baseDP + (750 - d.fico) / 1000 + (d.ltv - 0.65) * 0.15 + (d.dti - 0.35) * 0.20));
  var lgdVal = d.ltv > 0.90 ? 0.65 : d.ltv > 0.80 ? 0.55 : d.ltv > 0.70 ? 0.45 : d.ltv > 0.60 ? 0.35 : d.ltv > 0.50 ? 0.25 : 0.15;
  var lgdBand = LGD.find(function (s) {
    return Math.abs(lgdVal - s.mid) < 0.12;
  }) || LGD[Math.min(5, Math.floor(lgdVal * 6))];
  var el = pd * lgdVal;
  var raw = el < 0.001 ? 1 : el < 0.003 ? 3 : el < 0.008 ? 5 : el < 0.015 ? 7 : el < 0.025 ? 9 : el < 0.05 ? 11 : el < 0.10 ? 13 : el < 0.18 ? 15 : el < 0.30 ? 17 : el < 0.50 ? 19 : el < 0.75 ? 20 : 21;
  var num = Math.min(raw, compliance.cap + Math.max(0, Math.min(3, raw - compliance.cap)));
  var m = MOODYS[Math.min(20, num - 1)];
  var outlook = +d.dpd > 30 || d.status === "Watch" || d.status === "Criticized" ? "Negative" : d.dscr > 1.8 && d.ltv < 0.60 ? "Positive" : "Stable";
  return {
    pd: pd,
    lgdVal: lgdVal,
    lgdBand: lgdBand,
    el: el,
    num: num,
    cfr: m.r,
    color: m.c,
    label: m.l,
    outlook: outlook,
    dscr: d.dscr,
    ltv: d.ltv,
    liq: d.revenue / ((d.debtService || 1) * 12)
  };
}

// ─── REAL AI REASONING AGENT (Anthropic API) ──────────────────────────────────
function callAIReasoning(_x, _x2, _x3, _x4, _x5) {
  return _callAIReasoning.apply(this, arguments);
} // ─── SURVEILLANCE HELPERS ──────────────────────────────────────────────────────
function _callAIReasoning() {
  _callAIReasoning = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(loan, intake, compliance, onChunk, abortSignal) {
    var d, systemPrompt, userPrompt, deterministicBase, reader, response, errText, decoder, fullText, buffer, _yield$reader$read, done, value, lines, _iterator, _step, line, data, _parsed$delta, _parsed, jsonMatch, parsed;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          d = intake.nd;
          systemPrompt = "You are a senior credit analyst at a top-tier investment bank. You reason using Moody's rating methodology.\n\nMOODY'S 21-POINT SCALE: Aaa(1) Aa1(2) Aa2(3) Aa3(4) A1(5) A2(6) A3(7) Baa1(8) Baa2(9) Baa3(10) Ba1(11) Ba2(12) Ba3(13) B1(14) B2(15) B3(16) Caa1(17) Caa2(18) Caa3(19) Ca(20) C(21)\n\nLGD SCALE: LGD1=0-10% loss | LGD2=10-30% | LGD3=30-50% | LGD4=50-70% | LGD5=70-90% | LGD6=90-100%\n\nPOLICY FLOORS: DSCR minimum 1.25x | LTV maximum 85% (80% for Retail) | DTI maximum 50% | FICO minimum 650\n\nRATING LOGIC: Expected Loss = PD \xD7 LGD. Map to Moody's scale. Compliance breaches cap the rating ceiling.\n\nYou must respond ONLY with valid JSON \u2014 no markdown, no extra text. Use this exact structure:\n{\n  \"chainOfThought\": [\"step 1 reasoning\", \"step 2 reasoning\", \"step 3 reasoning\", \"step 4 reasoning\", \"step 5 reasoning\", \"step 6 reasoning\", \"step 7 final rating\"],\n  \"pd\": 0.05,\n  \"lgdValue\": 0.40,\n  \"lgdBand\": \"LGD3\",\n  \"lgdRange\": \"30-50%\",\n  \"expectedLoss\": 0.02,\n  \"rawRatingNum\": 9,\n  \"finalRatingNum\": 9,\n  \"finalRating\": \"Baa2\",\n  \"ratingLabel\": \"Adequate\",\n  \"outlook\": \"Stable\",\n  \"outlookRationale\": \"one sentence\",\n  \"executiveSummary\": \"2-3 sentence summary for credit committee\",\n  \"financialNarrative\": \"2-3 sentence financial analysis\",\n  \"recommendation\": \"Approve / Conditional / Refer to committee / Decline \u2014 with rationale\"\n}";
          userPrompt = "Analyse this commercial loan application and return your credit assessment as JSON:\n\nBORROWER: ".concat(loan.borrower, "\nINDUSTRY: ").concat(loan.industry, "\nLOAN AMOUNT: $").concat((+loan.amount / 1e6).toFixed(2), "M\nSTATUS: ").concat(loan.status, " | DAYS PAST DUE: ").concat(loan.dpd, "\n\nFINANCIAL METRICS:\n- DSCR: ").concat(d.dscr.toFixed(3), " (policy floor: 1.25x)\n- LTV: ").concat((d.ltv * 100).toFixed(1), "% (policy max: 85%)\n- DTI: ").concat((d.dti * 100).toFixed(1), "% (policy max: 50%)\n- FICO: ").concat(d.fico, " (minimum: 650)\n- Annual Revenue: $").concat((+loan.revenue / 1e6).toFixed(2), "M\n- Annual Debt Service: $").concat((+loan.debtService / 1e6).toFixed(2), "M\n- Collateral: ").concat(loan.collateral, "\n\nCOMPLIANCE AGENT OUTPUT:\n- Compliance Score: ").concat(compliance.score, "/100\n- Rating Ceiling from Compliance: ").concat(MOODYS[Math.min(20, compliance.cap - 1)].r, " (notch ").concat(compliance.cap, ")\n- Policy Breaches: ").concat(compliance.breaches.length > 0 ? compliance.breaches.join("; ") : "None", "\n- All Flags: ").concat(compliance.notes.length > 0 ? compliance.notes.join("; ") : "None", "\n\nApply Moody's Expected Loss methodology. Respect the compliance rating ceiling. Return only the JSON object."); // Always use deterministic PD/EL for consistency — AI provides narrative only
          deterministicBase = deterministicReasoning(intake, compliance);
          reader = null;
          _context2.prev = 5;
          if (onChunk) onChunk("Connecting to AI reasoning engine…");
          _context2.next = 9;
          return fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            signal: abortSignal,
            body: JSON.stringify({
              model: "claude-sonnet-4-20250514",
              max_tokens: 1000,
              stream: true,
              messages: [{
                role: "user",
                content: userPrompt
              }],
              system: systemPrompt
            })
          });
        case 9:
          response = _context2.sent;
          if (response.ok) {
            _context2.next = 15;
            break;
          }
          _context2.next = 13;
          return response.text()["catch"](function () {
            return "";
          });
        case 13:
          errText = _context2.sent;
          throw new Error("HTTP " + response.status + (errText ? ": " + errText.slice(0, 120) : ""));
        case 15:
          reader = response.body.getReader();
          decoder = new TextDecoder();
          fullText = "";
          buffer = "";
        case 19:
          if (!true) {
            _context2.next = 55;
            break;
          }
          if (!(abortSignal !== null && abortSignal !== void 0 && abortSignal.aborted)) {
            _context2.next = 22;
            break;
          }
          throw new Error("aborted");
        case 22:
          _context2.next = 24;
          return reader.read();
        case 24:
          _yield$reader$read = _context2.sent;
          done = _yield$reader$read.done;
          value = _yield$reader$read.value;
          if (!done) {
            _context2.next = 29;
            break;
          }
          return _context2.abrupt("break", 55);
        case 29:
          buffer += decoder.decode(value, {
            stream: true
          });
          lines = buffer.split("\n");
          buffer = lines.pop(); // keep incomplete last line
          _iterator = _createForOfIteratorHelper(lines);
          _context2.prev = 33;
          _iterator.s();
        case 35:
          if ((_step = _iterator.n()).done) {
            _context2.next = 45;
            break;
          }
          line = _step.value;
          if (line.startsWith("data: ")) {
            _context2.next = 39;
            break;
          }
          return _context2.abrupt("continue", 43);
        case 39:
          data = line.slice(6).trim();
          if (!(data === "[DONE]")) {
            _context2.next = 42;
            break;
          }
          return _context2.abrupt("continue", 43);
        case 42:
          try {
            _parsed = JSON.parse(data);
            if (_parsed.type === "content_block_delta" && ((_parsed$delta = _parsed.delta) === null || _parsed$delta === void 0 ? void 0 : _parsed$delta.type) === "text_delta") {
              fullText += _parsed.delta.text;
              if (onChunk) onChunk(fullText);
            }
          } catch (_unused2) {}
        case 43:
          _context2.next = 35;
          break;
        case 45:
          _context2.next = 50;
          break;
        case 47:
          _context2.prev = 47;
          _context2.t0 = _context2["catch"](33);
          _iterator.e(_context2.t0);
        case 50:
          _context2.prev = 50;
          _iterator.f();
          return _context2.finish(50);
        case 53:
          _context2.next = 19;
          break;
        case 55:
          // Release the reader so the connection is fully closed
          reader.releaseLock();
          reader = null;
          if (!(!fullText || fullText.trim().length < 10)) {
            _context2.next = 59;
            break;
          }
          throw new Error("Empty response from API");
        case 59:
          jsonMatch = fullText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            _context2.next = 62;
            break;
          }
          throw new Error("No JSON in response");
        case 62:
          parsed = JSON.parse(jsonMatch[0]);
          return _context2.abrupt("return", _objectSpread(_objectSpread({}, deterministicBase), {}, {
            chainOfThought: parsed.chainOfThought || [],
            executiveSummary: parsed.executiveSummary || "",
            financialNarrative: parsed.financialNarrative || "",
            recommendation: parsed.recommendation || "",
            outlookRationale: parsed.outlookRationale || "",
            aiPowered: true
          }));
        case 66:
          _context2.prev = 66;
          _context2.t1 = _context2["catch"](5);
          // Always release the reader on any error so the connection closes
          if (reader) {
            try {
              reader.cancel();
              reader.releaseLock();
            } catch (_unused3) {}
            reader = null;
          }
          if (!(abortSignal !== null && abortSignal !== void 0 && abortSignal.aborted || _context2.t1.message === "aborted")) {
            _context2.next = 71;
            break;
          }
          return _context2.abrupt("return", _objectSpread(_objectSpread({}, deterministicBase), {}, {
            aiPowered: false,
            fallbackReason: "cancelled"
          }));
        case 71:
          if (onChunk) onChunk("❌ AI call failed: " + _context2.t1.message + "\n\nUsing deterministic Moody's logic…");
          _context2.next = 74;
          return new Promise(function (r) {
            return setTimeout(r, 1000);
          });
        case 74:
          return _context2.abrupt("return", _objectSpread(_objectSpread({}, deterministicBase), {}, {
            aiPowered: false,
            fallbackReason: _context2.t1.message
          }));
        case 75:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[5, 66], [33, 47, 50, 53]]);
  }));
  return _callAIReasoning.apply(this, arguments);
}
function buildAlerts(portfolio, reviews) {
  var out = [];
  portfolio.forEach(function (loan, i) {
    var _r$consist;
    var r = reviews[i];
    if (!(r !== null && r !== void 0 && r.reasoning)) return;
    if (+loan.dpd >= 60) out.push({
      level: "critical",
      id: loan.id,
      borrower: loan.borrower,
      type: "Payment",
      msg: loan.dpd + " days past due — immediate action required"
    });else if (+loan.dpd >= 30) out.push({
      level: "high",
      id: loan.id,
      borrower: loan.borrower,
      type: "Payment",
      msg: "30+ DPD — initiate borrower contact"
    });
    if (r.reasoning.dscr < 1.0) out.push({
      level: "critical",
      id: loan.id,
      borrower: loan.borrower,
      type: "Covenant",
      msg: "DSCR " + r.reasoning.dscr.toFixed(2) + " — below 1.0x, negative coverage"
    });else if (r.reasoning.dscr < 1.25) out.push({
      level: "high",
      id: loan.id,
      borrower: loan.borrower,
      type: "Covenant",
      msg: "DSCR " + r.reasoning.dscr.toFixed(2) + " — below 1.25x policy floor"
    });
    if (r.reasoning.ltv > 0.90) out.push({
      level: "high",
      id: loan.id,
      borrower: loan.borrower,
      type: "Collateral",
      msg: "LTV " + (r.reasoning.ltv * 100).toFixed(0) + "% — critically thin coverage"
    });
    if (r.reasoning.num >= 17) out.push({
      level: "critical",
      id: loan.id,
      borrower: loan.borrower,
      type: "Rating",
      msg: "Rated " + r.reasoning.cfr + " — Caa or below, poor standing"
    });else if (r.reasoning.num >= 14) out.push({
      level: "high",
      id: loan.id,
      borrower: loan.borrower,
      type: "Rating",
      msg: "Rated " + r.reasoning.cfr + " — highly speculative"
    });
    if ((_r$consist = r.consist) !== null && _r$consist !== void 0 && _r$consist.sig) out.push({
      level: "medium",
      id: loan.id,
      borrower: loan.borrower,
      type: "Consistency",
      msg: "Reviewer gap: AI deviates " + r.consist.dev.toFixed(1) + " notches from human mean"
    });
  });
  var rank = {
    critical: 0,
    high: 1,
    medium: 2
  };
  return out.sort(function (a, b) {
    return rank[a.level] - rank[b.level];
  });
}
function buildExposure(portfolio) {
  var map = {};
  portfolio.forEach(function (l) {
    if (!map[l.industry]) map[l.industry] = {
      count: 0,
      exposure: 0
    };
    map[l.industry].count++;
    map[l.industry].exposure += +l.amount || 0;
  });
  return Object.entries(map).map(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      ind = _ref2[0],
      v = _ref2[1];
    return _objectSpread({
      ind: ind
    }, v);
  }).sort(function (a, b) {
    return b.exposure - a.exposure;
  });
}

// ─── UI ATOMS ─────────────────────────────────────────────────────────────────
var SC = {
  Active: {
    bg: "#EAF3DE",
    text: "#3B6D11",
    border: "#639922"
  },
  Watch: {
    bg: "#FAEEDA",
    text: "#854F0B",
    border: "#EF9F27"
  },
  Criticized: {
    bg: "#FCEBEB",
    text: "#A32D2D",
    border: "#E24B4A"
  }
};
var AC = {
  critical: {
    bg: "#FCEBEB",
    text: "#A32D2D",
    border: "#E24B4A",
    dot: "#E24B4A"
  },
  high: {
    bg: "#FAEEDA",
    text: "#854F0B",
    border: "#EF9F27",
    dot: "#EF9F27"
  },
  medium: {
    bg: "#E6F1FB",
    text: "#185FA5",
    border: "#378ADD",
    dot: "#378ADD"
  }
};
var OI = {
  Positive: "↑",
  Negative: "↓",
  Stable: "→"
};
function Chip(t0) {
  var $ = _c(7);
  var label = t0.label,
    c = t0.c;
  var t1 = "0.5px solid " + c.border;
  var t2;
  if ($[0] !== c.bg || $[1] !== c.text || $[2] !== t1) {
    t2 = {
      background: c.bg,
      color: c.text,
      border: t1,
      borderRadius: 4,
      padding: "2px 8px",
      fontSize: 11,
      fontWeight: 500
    };
    $[0] = c.bg;
    $[1] = c.text;
    $[2] = t1;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  var t3;
  if ($[4] !== label || $[5] !== t2) {
    t3 = /*#__PURE__*/_jsx("span", {
      style: t2,
      children: label
    });
    $[4] = label;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function KPI(t0) {
  var $ = _c(15);
  var label = t0.label,
    value = t0.value,
    sub = t0.sub,
    accent = t0.accent;
  var t1;
  var t2;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = {
      background: "var(--color-background-secondary)",
      borderRadius: "var(--border-radius-md)",
      padding: "12px 16px",
      minWidth: 0
    };
    t2 = {
      fontSize: 11,
      color: "var(--color-text-secondary)",
      marginBottom: 4
    };
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  var t3;
  if ($[2] !== label) {
    t3 = /*#__PURE__*/_jsx("div", {
      style: t2,
      children: label
    });
    $[2] = label;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  var t4 = accent || "var(--color-text-primary)";
  var t5;
  if ($[4] !== t4) {
    t5 = {
      fontSize: 22,
      fontWeight: 500,
      color: t4
    };
    $[4] = t4;
    $[5] = t5;
  } else {
    t5 = $[5];
  }
  var t6;
  if ($[6] !== t5 || $[7] !== value) {
    t6 = /*#__PURE__*/_jsx("div", {
      style: t5,
      children: value
    });
    $[6] = t5;
    $[7] = value;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  var t7;
  if ($[9] !== sub) {
    t7 = sub && /*#__PURE__*/_jsx("div", {
      style: {
        fontSize: 11,
        color: "var(--color-text-secondary)",
        marginTop: 2
      },
      children: sub
    });
    $[9] = sub;
    $[10] = t7;
  } else {
    t7 = $[10];
  }
  var t8;
  if ($[11] !== t3 || $[12] !== t6 || $[13] !== t7) {
    t8 = /*#__PURE__*/_jsxs("div", {
      style: t1,
      children: [t3, t6, t7]
    });
    $[11] = t3;
    $[12] = t6;
    $[13] = t7;
    $[14] = t8;
  } else {
    t8 = $[14];
  }
  return t8;
}
function Dot(t0) {
  var $ = _c(20);
  var n = t0.n,
    label = t0.label,
    sub = t0.sub,
    done = t0.done;
  var t1;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = {
      display: "flex",
      alignItems: "center",
      gap: 8
    };
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  var t2 = done ? "#EAF3DE" : "var(--color-background-secondary)";
  var t3 = "0.5px solid " + (done ? "#639922" : "var(--color-border-tertiary)");
  var t4 = done ? "#3B6D11" : "var(--color-text-secondary)";
  var t5;
  if ($[1] !== t2 || $[2] !== t3 || $[3] !== t4) {
    t5 = {
      width: 28,
      height: 28,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: t2,
      border: t3,
      fontSize: 13,
      color: t4,
      flexShrink: 0
    };
    $[1] = t2;
    $[2] = t3;
    $[3] = t4;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  var t6 = done ? "\u2713" : n;
  var t7;
  if ($[5] !== t5 || $[6] !== t6) {
    t7 = /*#__PURE__*/_jsx("div", {
      style: t5,
      children: t6
    });
    $[5] = t5;
    $[6] = t6;
    $[7] = t7;
  } else {
    t7 = $[7];
  }
  var t8;
  if ($[8] === Symbol["for"]("react.memo_cache_sentinel")) {
    t8 = {
      fontSize: 12,
      fontWeight: 500,
      color: "var(--color-text-primary)"
    };
    $[8] = t8;
  } else {
    t8 = $[8];
  }
  var t9;
  if ($[9] !== label) {
    t9 = /*#__PURE__*/_jsx("div", {
      style: t8,
      children: label
    });
    $[9] = label;
    $[10] = t9;
  } else {
    t9 = $[10];
  }
  var t10;
  if ($[11] === Symbol["for"]("react.memo_cache_sentinel")) {
    t10 = {
      fontSize: 10,
      color: "var(--color-text-secondary)"
    };
    $[11] = t10;
  } else {
    t10 = $[11];
  }
  var t11;
  if ($[12] !== sub) {
    t11 = /*#__PURE__*/_jsx("div", {
      style: t10,
      children: sub
    });
    $[12] = sub;
    $[13] = t11;
  } else {
    t11 = $[13];
  }
  var t12;
  if ($[14] !== t11 || $[15] !== t9) {
    t12 = /*#__PURE__*/_jsxs("div", {
      children: [t9, t11]
    });
    $[14] = t11;
    $[15] = t9;
    $[16] = t12;
  } else {
    t12 = $[16];
  }
  var t13;
  if ($[17] !== t12 || $[18] !== t7) {
    t13 = /*#__PURE__*/_jsxs("div", {
      style: t1,
      children: [t7, t12]
    });
    $[17] = t12;
    $[18] = t7;
    $[19] = t13;
  } else {
    t13 = $[19];
  }
  return t13;
}

// ─── UPLOAD MODAL ──────────────────────────────────────────────────────────────
function UploadModal(t0) {
  var $ = _c(16);
  var onData = t0.onData,
    onClose = t0.onClose;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    drag = _useState2[0],
    setDrag = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    err = _useState4[0],
    setErr = _useState4[1];
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    preview = _useState6[0],
    setPreview = _useState6[1];
  var ref = useRef();
  var t1;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = function process(file) {
      if (!file) {
        return;
      }
      if (!file.name.endsWith(".csv")) {
        setErr("Please upload a .csv file.");
        return;
      }
      file.text().then(function (txt) {
        setErr("");
        try {
          var rows = parseCSV(txt);
          if (!rows.length) {
            setErr("File appears empty.");
            return;
          }
          var keys = Object.keys(rows[0]);
          var missing = ["borrower", "amount", "dscr", "ltv", "industry"].filter(function (k) {
            return !keys.some(function (k2) {
              return k2.toLowerCase().includes(k);
            });
          });
          if (missing.length) {
            setErr("Missing columns: " + missing.join(", "));
            return;
          }
          setPreview(rows);
        } catch (_unused) {
          setErr("Could not parse CSV.");
        }
      })["catch"](function () {
        return setErr("Could not read file.");
      });
    };
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  var process = t1;
  var t2;
  var t3;
  var t4;
  var t5;
  if ($[1] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.4)",
      zIndex: 200,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    };
    t3 = {
      background: "var(--color-background-primary)",
      borderRadius: "var(--border-radius-lg)",
      border: "0.5px solid var(--color-border-tertiary)",
      width: "min(600px,94vw)",
      maxHeight: "88vh",
      overflowY: "auto",
      padding: 24
    };
    t4 = {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18
    };
    t5 = /*#__PURE__*/_jsx("div", {
      style: {
        fontSize: 16,
        fontWeight: 500
      },
      children: "Upload bank loan data"
    });
    $[1] = t2;
    $[2] = t3;
    $[3] = t4;
    $[4] = t5;
  } else {
    t2 = $[1];
    t3 = $[2];
    t4 = $[3];
    t5 = $[4];
  }
  var t6;
  if ($[5] === Symbol["for"]("react.memo_cache_sentinel")) {
    t6 = {
      background: "none",
      border: "none",
      fontSize: 22,
      cursor: "pointer",
      color: "var(--color-text-secondary)",
      lineHeight: 1
    };
    $[5] = t6;
  } else {
    t6 = $[5];
  }
  var t7;
  if ($[6] !== onClose) {
    t7 = /*#__PURE__*/_jsxs("div", {
      style: t4,
      children: [t5, /*#__PURE__*/_jsx("button", {
        onClick: onClose,
        style: t6,
        children: "\xD7"
      })]
    });
    $[6] = onClose;
    $[7] = t7;
  } else {
    t7 = $[7];
  }
  var t8;
  if ($[8] !== drag || $[9] !== err || $[10] !== onData || $[11] !== preview) {
    t8 = !preview ? /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsxs("div", {
        onDragOver: function onDragOver(e) {
          e.preventDefault();
          setDrag(true);
        },
        onDragLeave: function onDragLeave() {
          return setDrag(false);
        },
        onDrop: function onDrop(e_0) {
          e_0.preventDefault();
          setDrag(false);
          process(e_0.dataTransfer.files[0]);
        },
        onClick: function onClick() {
          return ref.current && ref.current.click();
        },
        style: {
          border: "1.5px dashed " + (drag ? "#1D9E75" : "var(--color-border-secondary)"),
          borderRadius: "var(--border-radius-lg)",
          padding: "36px 24px",
          textAlign: "center",
          cursor: "pointer",
          background: drag ? "#EAF3DE" : "transparent",
          marginBottom: 16
        },
        children: [/*#__PURE__*/_jsx("div", {
          style: {
            fontSize: 32,
            marginBottom: 8
          },
          children: "\uD83D\uDCC2"
        }), /*#__PURE__*/_jsx("div", {
          style: {
            fontWeight: 500,
            marginBottom: 4
          },
          children: "Drop CSV here or click to browse"
        }), /*#__PURE__*/_jsx("div", {
          style: {
            fontSize: 12,
            color: "var(--color-text-secondary)"
          },
          children: "One row per commercial loan"
        }), /*#__PURE__*/_jsx("input", {
          ref: ref,
          type: "file",
          accept: ".csv",
          style: {
            display: "none"
          },
          onChange: function onChange(e_1) {
            return process(e_1.target.files && e_1.target.files[0]);
          }
        })]
      }), err && /*#__PURE__*/_jsx("div", {
        style: {
          background: "#FCEBEB",
          border: "0.5px solid #E24B4A",
          borderRadius: "var(--border-radius-md)",
          padding: "10px 14px",
          fontSize: 12,
          color: "#A32D2D",
          marginBottom: 12
        },
        children: err
      }), /*#__PURE__*/_jsxs("div", {
        style: {
          background: "var(--color-background-secondary)",
          borderRadius: "var(--border-radius-md)",
          padding: "14px 16px",
          fontSize: 11
        },
        children: [/*#__PURE__*/_jsx("div", {
          style: {
            fontWeight: 500,
            fontSize: 12,
            marginBottom: 8
          },
          children: "Required columns (aliases auto-detected)"
        }), /*#__PURE__*/_jsx("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4px 20px"
          },
          children: [["borrower / company_name", "Borrower name"], ["industry / sector", "Sector"], ["amount / loan_amount", "Loan amount ($)"], ["dscr", "Debt service coverage"], ["ltv / loan_to_value", "Loan-to-value (0\u20131)"], ["dti", "Debt-to-income (0\u20131)"], ["fico / credit_score", "FICO score"], ["revenue", "Annual revenue ($)"], ["debtService", "Annual debt service ($)"], ["collateral", "Collateral description"], ["status", "Active/Watch/Criticized"], ["dpd", "Days past due (optional)"]].map(_temp)
        })]
      })]
    }) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsxs("div", {
        style: {
          background: "#EAF3DE",
          border: "0.5px solid #639922",
          borderRadius: "var(--border-radius-md)",
          padding: "10px 14px",
          fontSize: 12,
          color: "#3B6D11",
          marginBottom: 12
        },
        children: [preview.length, " loans \xB7 ", _toConsumableArray(new Set(preview.map(_temp2).filter(Boolean))).length, " industries detected"]
      }), /*#__PURE__*/_jsx("div", {
        style: {
          overflowX: "auto",
          marginBottom: 16,
          border: "0.5px solid var(--color-border-tertiary)",
          borderRadius: "var(--border-radius-md)"
        },
        children: /*#__PURE__*/_jsxs("table", {
          style: {
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 11
          },
          children: [/*#__PURE__*/_jsx("thead", {
            children: /*#__PURE__*/_jsx("tr", {
              style: {
                background: "var(--color-background-secondary)"
              },
              children: ["Borrower", "Industry", "Amount", "DSCR", "LTV", "Status"].map(_temp3)
            })
          }), /*#__PURE__*/_jsxs("tbody", {
            children: [preview.slice(0, 5).map(_temp4), preview.length > 5 && /*#__PURE__*/_jsx("tr", {
              children: /*#__PURE__*/_jsxs("td", {
                colSpan: 6,
                style: {
                  padding: "7px 10px",
                  color: "var(--color-text-secondary)"
                },
                children: ["\u2026and ", preview.length - 5, " more rows"]
              })
            })]
          })]
        })
      }), /*#__PURE__*/_jsxs("div", {
        style: {
          display: "flex",
          gap: 8
        },
        children: [/*#__PURE__*/_jsx("button", {
          onClick: function onClick() {
            return setPreview(null);
          },
          style: {
            flex: 1,
            padding: "10px",
            border: "0.5px solid var(--color-border-secondary)",
            borderRadius: "var(--border-radius-md)",
            background: "transparent",
            cursor: "pointer",
            fontSize: 13
          },
          children: "Back"
        }), /*#__PURE__*/_jsxs("button", {
          onClick: function onClick() {
            return onData(preview);
          },
          style: {
            flex: 2,
            padding: "10px",
            border: "none",
            borderRadius: "var(--border-radius-md)",
            background: "#0F6E56",
            color: "#fff",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 500
          },
          children: ["Load ", preview.length, " loans into dashboard"]
        })]
      })]
    });
    $[8] = drag;
    $[9] = err;
    $[10] = onData;
    $[11] = preview;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  var t9;
  if ($[13] !== t7 || $[14] !== t8) {
    t9 = /*#__PURE__*/_jsx("div", {
      style: t2,
      children: /*#__PURE__*/_jsxs("div", {
        style: t3,
        children: [t7, t8]
      })
    });
    $[13] = t7;
    $[14] = t8;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  return t9;
}

// ─── PORTFOLIO VIEW ────────────────────────────────────────────────────────────
function _temp4(r_0, i) {
  return /*#__PURE__*/_jsxs("tr", {
    style: {
      borderTop: "0.5px solid var(--color-border-tertiary)"
    },
    children: [/*#__PURE__*/_jsx("td", {
      style: {
        padding: "7px 10px"
      },
      children: r_0.borrower || "\u2014"
    }), /*#__PURE__*/_jsx("td", {
      style: {
        padding: "7px 10px",
        color: "var(--color-text-secondary)"
      },
      children: r_0.industry || "\u2014"
    }), /*#__PURE__*/_jsx("td", {
      style: {
        padding: "7px 10px"
      },
      children: r_0.amount ? "$" + (+r_0.amount / 1000000).toFixed(1) + "M" : "\u2014"
    }), /*#__PURE__*/_jsx("td", {
      style: {
        padding: "7px 10px",
        color: +r_0.dscr < 1.25 ? "#E24B4A" : "#3B6D11",
        fontWeight: 500
      },
      children: (+r_0.dscr).toFixed(2)
    }), /*#__PURE__*/_jsx("td", {
      style: {
        padding: "7px 10px"
      },
      children: r_0.ltv ? (+r_0.ltv * 100).toFixed(0) + "%" : "\u2014"
    }), /*#__PURE__*/_jsx("td", {
      style: {
        padding: "7px 10px"
      },
      children: r_0.status || "Active"
    })]
  }, i);
}
function _temp3(h) {
  return /*#__PURE__*/_jsx("th", {
    style: {
      padding: "8px 10px",
      textAlign: "left",
      fontWeight: 500,
      color: "var(--color-text-secondary)"
    },
    children: h
  }, h);
}
function _temp2(r) {
  return r.industry;
}
function _temp(t0) {
  var _t = _slicedToArray(t0, 2),
    col = _t[0],
    desc = _t[1];
  return /*#__PURE__*/_jsxs("div", {
    style: {
      display: "flex",
      gap: 6
    },
    children: [/*#__PURE__*/_jsx("span", {
      style: {
        color: "#1D9E75",
        fontFamily: "var(--font-mono)",
        minWidth: 100
      },
      children: col
    }), /*#__PURE__*/_jsx("span", {
      style: {
        color: "var(--color-text-secondary)"
      },
      children: desc
    })]
  }, col);
}
function PortfolioView(t0) {
  var $ = _c(66);
  var portfolio = t0.portfolio,
    reviews = t0.reviews,
    usingCustom = t0.usingCustom,
    onStartReview = t0.onStartReview,
    onUpload = t0.onUpload,
    onReset = t0.onReset,
    onNewReview = t0.onNewReview;
  var _useState7 = useState("All"),
    _useState8 = _slicedToArray(_useState7, 2),
    filter = _useState8[0],
    setFilter = _useState8[1];
  var t1;
  if ($[0] !== filter || $[1] !== portfolio) {
    t1 = filter === "All" ? portfolio : portfolio.filter(function (l) {
      return l.status === filter;
    });
    $[0] = filter;
    $[1] = portfolio;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  var filtered = t1;
  var totalExp = portfolio.reduce(_temp5, 0);
  var t2;
  if ($[3] !== reviews) {
    t2 = reviews.filter(_temp6);
    $[3] = reviews;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  var highRisk = t2.length;
  var t3;
  if ($[5] !== reviews) {
    t3 = reviews.filter(_temp7).reduce(_temp8, 0);
    $[5] = reviews;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  var t4;
  if ($[7] !== reviews) {
    t4 = reviews.filter(_temp9).length || 1;
    $[7] = reviews;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  var avgNum = t3 / t4;
  var t5;
  if ($[9] === Symbol["for"]("react.memo_cache_sentinel")) {
    t5 = {
      display: "grid",
      gridTemplateColumns: "repeat(4,minmax(0,1fr))",
      gap: 12,
      marginBottom: 20
    };
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  var t6 = usingCustom ? "Uploaded data" : "Demo data";
  var t7;
  if ($[10] !== portfolio.length || $[11] !== t6) {
    t7 = /*#__PURE__*/_jsx(KPI, {
      label: "Total loans",
      value: portfolio.length,
      sub: t6
    });
    $[10] = portfolio.length;
    $[11] = t6;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  var t8 = "$" + (totalExp / 1000000).toFixed(0) + "M";
  var t9;
  if ($[13] !== t8) {
    t9 = /*#__PURE__*/_jsx(KPI, {
      label: "Portfolio exposure",
      value: t8,
      sub: "Total commercial book"
    });
    $[13] = t8;
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  var t10 = MOODYS[Math.min(20, Math.round(avgNum) - 1)];
  var t11 = avgNum.toFixed(1) + " avg notch";
  var t12 = MOODYS[Math.min(20, Math.round(avgNum) - 1)];
  var t13;
  if ($[15] !== t10.r || $[16] !== t11 || $[17] !== t12.c) {
    t13 = /*#__PURE__*/_jsx(KPI, {
      label: "Avg Moody's rating",
      value: t10.r,
      sub: t11,
      accent: t12.c
    });
    $[15] = t10.r;
    $[16] = t11;
    $[17] = t12.c;
    $[18] = t13;
  } else {
    t13 = $[18];
  }
  var t14 = highRisk > 2 ? "#E24B4A" : "var(--color-text-primary)";
  var t15;
  if ($[19] !== highRisk || $[20] !== t14) {
    t15 = /*#__PURE__*/_jsx(KPI, {
      label: "High-risk credits",
      value: highRisk,
      sub: "B1 or below",
      accent: t14
    });
    $[19] = highRisk;
    $[20] = t14;
    $[21] = t15;
  } else {
    t15 = $[21];
  }
  var t16;
  if ($[22] !== t13 || $[23] !== t15 || $[24] !== t7 || $[25] !== t9) {
    t16 = /*#__PURE__*/_jsxs("div", {
      style: t5,
      children: [t7, t9, t13, t15]
    });
    $[22] = t13;
    $[23] = t15;
    $[24] = t7;
    $[25] = t9;
    $[26] = t16;
  } else {
    t16 = $[26];
  }
  var t17;
  var t18;
  var t19;
  if ($[27] === Symbol["for"]("react.memo_cache_sentinel")) {
    t17 = {
      display: "flex",
      gap: 8,
      marginBottom: 14,
      alignItems: "center",
      flexWrap: "wrap"
    };
    t18 = /*#__PURE__*/_jsx("span", {
      style: {
        fontSize: 12,
        color: "var(--color-text-secondary)"
      },
      children: "Filter:"
    });
    t19 = ["All", "Active", "Watch", "Criticized"];
    $[27] = t17;
    $[28] = t18;
    $[29] = t19;
  } else {
    t17 = $[27];
    t18 = $[28];
    t19 = $[29];
  }
  var t20;
  if ($[30] !== filter) {
    t20 = t19.map(function (s_1) {
      return /*#__PURE__*/_jsx("button", {
        onClick: function onClick() {
          return setFilter(s_1);
        },
        style: {
          fontSize: 12,
          padding: "4px 12px",
          borderRadius: "var(--border-radius-md)",
          border: "0.5px solid var(--color-border-secondary)",
          background: filter === s_1 ? "var(--color-background-secondary)" : "transparent",
          color: "var(--color-text-primary)",
          cursor: "pointer"
        },
        children: s_1
      }, s_1);
    });
    $[30] = filter;
    $[31] = t20;
  } else {
    t20 = $[31];
  }
  var t21;
  if ($[32] === Symbol["for"]("react.memo_cache_sentinel")) {
    t21 = {
      marginLeft: "auto",
      display: "flex",
      gap: 8
    };
    $[32] = t21;
  } else {
    t21 = $[32];
  }
  var t22;
  if ($[33] === Symbol["for"]("react.memo_cache_sentinel")) {
    t22 = {
      fontSize: 12,
      padding: "6px 16px",
      borderRadius: "var(--border-radius-md)",
      border: "0.5px solid #1D9E75",
      color: "#1D9E75",
      background: "transparent",
      cursor: "pointer"
    };
    $[33] = t22;
  } else {
    t22 = $[33];
  }
  var t23;
  if ($[34] !== onUpload) {
    t23 = /*#__PURE__*/_jsx("button", {
      onClick: onUpload,
      style: t22,
      children: "Upload bank data \u2191"
    });
    $[34] = onUpload;
    $[35] = t23;
  } else {
    t23 = $[35];
  }
  var t24;
  if ($[36] === Symbol["for"]("react.memo_cache_sentinel")) {
    t24 = {
      fontSize: 12,
      padding: "6px 16px",
      borderRadius: "var(--border-radius-md)",
      border: "0.5px solid var(--color-border-secondary)",
      background: "transparent",
      cursor: "pointer"
    };
    $[36] = t24;
  } else {
    t24 = $[36];
  }
  var t25;
  if ($[37] !== onNewReview) {
    t25 = /*#__PURE__*/_jsx("button", {
      onClick: onNewReview,
      style: t24,
      children: "+ New review"
    });
    $[37] = onNewReview;
    $[38] = t25;
  } else {
    t25 = $[38];
  }
  var t26;
  if ($[39] !== t23 || $[40] !== t25) {
    t26 = /*#__PURE__*/_jsxs("div", {
      style: t21,
      children: [t23, t25]
    });
    $[39] = t23;
    $[40] = t25;
    $[41] = t26;
  } else {
    t26 = $[41];
  }
  var t27;
  if ($[42] !== t20 || $[43] !== t26) {
    t27 = /*#__PURE__*/_jsxs("div", {
      style: t17,
      children: [t18, t20, t26]
    });
    $[42] = t20;
    $[43] = t26;
    $[44] = t27;
  } else {
    t27 = $[44];
  }
  var t28;
  if ($[45] !== onReset || $[46] !== portfolio.length || $[47] !== usingCustom) {
    t28 = usingCustom && /*#__PURE__*/_jsxs("div", {
      style: {
        background: "#E6F1FB",
        border: "0.5px solid #378ADD",
        borderRadius: "var(--border-radius-md)",
        padding: "8px 14px",
        fontSize: 12,
        color: "#185FA5",
        marginBottom: 12,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      },
      children: ["Showing ", portfolio.length, " loans from your uploaded file.", /*#__PURE__*/_jsx("button", {
        onClick: onReset,
        style: {
          fontSize: 11,
          background: "none",
          border: "0.5px solid #378ADD",
          borderRadius: 4,
          padding: "2px 8px",
          color: "#185FA5",
          cursor: "pointer"
        },
        children: "Reset to demo"
      })]
    });
    $[45] = onReset;
    $[46] = portfolio.length;
    $[47] = usingCustom;
    $[48] = t28;
  } else {
    t28 = $[48];
  }
  var t29;
  var t30;
  var t31;
  if ($[49] === Symbol["for"]("react.memo_cache_sentinel")) {
    t29 = {
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--border-radius-lg)",
      overflow: "hidden"
    };
    t30 = {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: 13
    };
    t31 = /*#__PURE__*/_jsx("thead", {
      children: /*#__PURE__*/_jsx("tr", {
        style: {
          background: "var(--color-background-secondary)",
          borderBottom: "0.5px solid var(--color-border-tertiary)"
        },
        children: ["Loan ID", "Borrower", "Industry", "Amount", "DSCR", "LTV", "AI Rating", "Outlook", "Status", ""].map(_temp10)
      })
    });
    $[49] = t29;
    $[50] = t30;
    $[51] = t31;
  } else {
    t29 = $[49];
    t30 = $[50];
    t31 = $[51];
  }
  var t32;
  if ($[52] !== filtered || $[53] !== onStartReview || $[54] !== reviews) {
    var _t2;
    if ($[56] !== onStartReview || $[57] !== reviews) {
      _t2 = function _t2(loan, i) {
        var r_3 = reviews.find(function (rv) {
          return rv.loan.id === loan.id;
        });
        var rn = r_3 && r_3.reasoning;
        return /*#__PURE__*/_jsxs("tr", {
          style: {
            borderBottom: "0.5px solid var(--color-border-tertiary)",
            background: i % 2 === 0 ? "transparent" : "var(--color-background-secondary)"
          },
          children: [/*#__PURE__*/_jsx("td", {
            style: {
              padding: "10px 14px",
              fontFamily: "var(--font-mono)",
              fontSize: 11
            },
            children: loan.id
          }), /*#__PURE__*/_jsx("td", {
            style: {
              padding: "10px 14px",
              fontWeight: 500
            },
            children: loan.borrower || "\u2014"
          }), /*#__PURE__*/_jsx("td", {
            style: {
              padding: "10px 14px",
              color: "var(--color-text-secondary)"
            },
            children: loan.industry || "\u2014"
          }), /*#__PURE__*/_jsxs("td", {
            style: {
              padding: "10px 14px"
            },
            children: ["$", ((+loan.amount || 0) / 1000000).toFixed(1), "M"]
          }), /*#__PURE__*/_jsxs("td", {
            style: {
              padding: "10px 14px",
              color: +loan.dscr < 1.25 ? "#E24B4A" : "#3B6D11",
              fontWeight: 500
            },
            children: [(+loan.dscr).toFixed(2), "x"]
          }), /*#__PURE__*/_jsxs("td", {
            style: {
              padding: "10px 14px",
              color: +loan.ltv > 0.85 ? "#E24B4A" : "var(--color-text-primary)"
            },
            children: [(+loan.ltv * 100).toFixed(0), "%"]
          }), /*#__PURE__*/_jsx("td", {
            style: {
              padding: "10px 14px"
            },
            children: rn ? /*#__PURE__*/_jsx("span", {
              style: {
                fontWeight: 500,
                color: rn.color,
                fontSize: 14
              },
              children: rn.cfr
            }) : /*#__PURE__*/_jsx("span", {
              style: {
                color: "var(--color-text-secondary)",
                fontSize: 11
              },
              children: "pending"
            })
          }), /*#__PURE__*/_jsx("td", {
            style: {
              padding: "10px 14px",
              color: "var(--color-text-secondary)"
            },
            children: rn ? (OI[rn.outlook] || "\u2192") + " " + rn.outlook : "\u2014"
          }), /*#__PURE__*/_jsx("td", {
            style: {
              padding: "10px 14px"
            },
            children: /*#__PURE__*/_jsx(Chip, {
              label: loan.status || "Active",
              c: SC[loan.status] || SC.Active
            })
          }), /*#__PURE__*/_jsx("td", {
            style: {
              padding: "10px 14px"
            },
            children: /*#__PURE__*/_jsx("button", {
              onClick: function onClick() {
                return onStartReview(loan);
              },
              style: {
                fontSize: 11,
                padding: "4px 12px",
                borderRadius: "var(--border-radius-md)",
                border: "0.5px solid var(--color-border-secondary)",
                background: "transparent",
                cursor: "pointer"
              },
              children: "Review \u2197"
            })
          })]
        }, loan.id || i);
      };
      $[56] = onStartReview;
      $[57] = reviews;
      $[58] = _t2;
    } else {
      _t2 = $[58];
    }
    t32 = filtered.map(_t2);
    $[52] = filtered;
    $[53] = onStartReview;
    $[54] = reviews;
    $[55] = t32;
  } else {
    t32 = $[55];
  }
  var t33;
  if ($[59] !== t32) {
    t33 = /*#__PURE__*/_jsx("div", {
      style: t29,
      children: /*#__PURE__*/_jsxs("table", {
        style: t30,
        children: [t31, /*#__PURE__*/_jsx("tbody", {
          children: t32
        })]
      })
    });
    $[59] = t32;
    $[60] = t33;
  } else {
    t33 = $[60];
  }
  var t34;
  if ($[61] !== t16 || $[62] !== t27 || $[63] !== t28 || $[64] !== t33) {
    t34 = /*#__PURE__*/_jsxs("div", {
      children: [t16, t27, t28, t33]
    });
    $[61] = t16;
    $[62] = t27;
    $[63] = t28;
    $[64] = t33;
    $[65] = t34;
  } else {
    t34 = $[65];
  }
  return t34;
}

// ─── REVIEW VIEW ───────────────────────────────────────────────────────────────
// ─── AI WAIT PANEL — shows live elapsed time so user knows it's working ────────
function _temp10(h) {
  return /*#__PURE__*/_jsx("th", {
    style: {
      padding: "10px 14px",
      textAlign: "left",
      fontWeight: 500,
      fontSize: 11,
      color: "var(--color-text-secondary)"
    },
    children: h
  }, h);
}
function _temp9(r_2) {
  return r_2.reasoning;
}
function _temp8(s_0, r_1) {
  return s_0 + r_1.reasoning.num;
}
function _temp7(r_0) {
  return r_0.reasoning;
}
function _temp6(r) {
  return r.reasoning && r.reasoning.num >= 14;
}
function _temp5(s, l_0) {
  return s + (+l_0.amount || 0);
}
function AIWaitPanel(t0) {
  var $ = _c(32);
  var streamText = t0.streamText;
  var _useState9 = useState(0),
    _useState10 = _slicedToArray(_useState9, 2),
    elapsed = _useState10[0],
    setElapsed = _useState10[1];
  var t1;
  var t2;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = function t1() {
      var t = setInterval(function () {
        return setElapsed(_temp11);
      }, 1000);
      return function () {
        return clearInterval(t);
      };
    };
    t2 = [];
    $[0] = t1;
    $[1] = t2;
  } else {
    t1 = $[0];
    t2 = $[1];
  }
  useEffect(t1, t2);
  var t3;
  if ($[2] !== streamText) {
    t3 = streamText && streamText.startsWith("\u274C");
    $[2] = streamText;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  var isError = t3;
  var isWarning = streamText && (streamText.startsWith("\u2699\uFE0F") || streamText.startsWith("\uD83D\uDD0D"));
  var borderCol = isError ? "#E24B4A" : "#639922";
  var textCol = isError ? "#A32D2D" : isWarning ? "#854F0B" : "#2C5A3E";
  var bgHead = isError ? "#FCEBEB" : "#EAF3DE";
  var t4;
  if ($[4] === Symbol["for"]("react.memo_cache_sentinel")) {
    t4 = {
      width: "100%",
      maxWidth: 480
    };
    $[4] = t4;
  } else {
    t4 = $[4];
  }
  var t5 = "0.5px solid " + borderCol;
  var t6;
  if ($[5] !== bgHead || $[6] !== t5 || $[7] !== textCol) {
    t6 = {
      fontSize: 11,
      fontFamily: "var(--font-mono)",
      background: bgHead,
      padding: "8px 14px",
      borderRadius: "var(--border-radius-md) var(--border-radius-md) 0 0",
      borderBottom: t5,
      display: "flex",
      justifyContent: "space-between",
      color: textCol
    };
    $[5] = bgHead;
    $[6] = t5;
    $[7] = textCol;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  var t7 = isError ? "\u274C AI call failed" : "AI Reasoning Engine";
  var t8;
  if ($[9] !== t7) {
    t8 = /*#__PURE__*/_jsx("span", {
      children: t7
    });
    $[9] = t7;
    $[10] = t8;
  } else {
    t8 = $[10];
  }
  var t9;
  if ($[11] === Symbol["for"]("react.memo_cache_sentinel")) {
    t9 = {
      opacity: 0.7
    };
    $[11] = t9;
  } else {
    t9 = $[11];
  }
  var t10 = elapsed < 15 && !isError ? "\xB7 up to 15s" : "";
  var t11;
  if ($[12] !== elapsed || $[13] !== t10) {
    t11 = /*#__PURE__*/_jsxs("span", {
      style: t9,
      children: [elapsed, "s elapsed ", t10]
    });
    $[12] = elapsed;
    $[13] = t10;
    $[14] = t11;
  } else {
    t11 = $[14];
  }
  var t12;
  if ($[15] !== t11 || $[16] !== t6 || $[17] !== t8) {
    t12 = /*#__PURE__*/_jsxs("div", {
      style: t6,
      children: [t8, t11]
    });
    $[15] = t11;
    $[16] = t6;
    $[17] = t8;
    $[18] = t12;
  } else {
    t12 = $[18];
  }
  var t13 = "0.5px solid " + borderCol;
  var t14;
  if ($[19] !== t13 || $[20] !== textCol) {
    t14 = {
      background: "#F4FBF8",
      border: t13,
      borderTop: "none",
      borderRadius: "0 0 var(--border-radius-md) var(--border-radius-md)",
      padding: "12px 14px",
      fontSize: 11,
      fontFamily: "var(--font-mono)",
      color: textCol,
      lineHeight: 1.7,
      minHeight: 80,
      maxHeight: 180,
      overflowY: "auto",
      whiteSpace: "pre-wrap",
      wordBreak: "break-word"
    };
    $[19] = t13;
    $[20] = textCol;
    $[21] = t14;
  } else {
    t14 = $[21];
  }
  var t15 = streamText || "Contacting Anthropic API\u2026";
  var t16;
  if ($[22] !== isError) {
    t16 = !isError && /*#__PURE__*/_jsx("span", {
      style: {
        display: "inline-block",
        width: 6,
        height: 11,
        background: "#1D9E75",
        marginLeft: 3,
        verticalAlign: "middle",
        animation: "blink 0.8s infinite"
      }
    });
    $[22] = isError;
    $[23] = t16;
  } else {
    t16 = $[23];
  }
  var t17;
  if ($[24] === Symbol["for"]("react.memo_cache_sentinel")) {
    t17 = /*#__PURE__*/_jsx("style", {
      children: "@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}"
    });
    $[24] = t17;
  } else {
    t17 = $[24];
  }
  var t18;
  if ($[25] !== t14 || $[26] !== t15 || $[27] !== t16) {
    t18 = /*#__PURE__*/_jsxs("div", {
      style: t14,
      children: [t15, t16, t17]
    });
    $[25] = t14;
    $[26] = t15;
    $[27] = t16;
    $[28] = t18;
  } else {
    t18 = $[28];
  }
  var t19;
  if ($[29] !== t12 || $[30] !== t18) {
    t19 = /*#__PURE__*/_jsxs("div", {
      style: t4,
      children: [t12, t18]
    });
    $[29] = t12;
    $[30] = t18;
    $[31] = t19;
  } else {
    t19 = $[31];
  }
  return t19;
}
function _temp11(e) {
  return e + 1;
}
function ReviewView(t0) {
  var $ = _c(34);
  var loan = t0.loan,
    reviewing = t0.reviewing,
    activeAgent = t0.activeAgent,
    agentLogs = t0.agentLogs,
    streamText = t0.streamText,
    result = t0.result,
    section = t0.section,
    onSection = t0.onSection,
    onBack = t0.onBack;
  if (!loan && !reviewing && !result) {
    var _t3;
    var _t4;
    if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
      _t3 = {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: 280,
        gap: 12
      };
      _t4 = /*#__PURE__*/_jsx("div", {
        style: {
          color: "var(--color-text-secondary)",
          fontSize: 13
        },
        children: "Select a loan from the portfolio to run an AI-powered review."
      });
      $[0] = _t3;
      $[1] = _t4;
    } else {
      _t3 = $[0];
      _t4 = $[1];
    }
    var _t5;
    if ($[2] === Symbol["for"]("react.memo_cache_sentinel")) {
      _t5 = {
        fontSize: 12,
        padding: "8px 20px",
        borderRadius: "var(--border-radius-md)",
        border: "0.5px solid var(--color-border-secondary)",
        background: "transparent",
        cursor: "pointer"
      };
      $[2] = _t5;
    } else {
      _t5 = $[2];
    }
    var _t6;
    if ($[3] !== onBack) {
      _t6 = /*#__PURE__*/_jsxs("div", {
        style: _t3,
        children: [_t4, /*#__PURE__*/_jsx("button", {
          onClick: onBack,
          style: _t5,
          children: "\u2190 Portfolio overview"
        })]
      });
      $[3] = onBack;
      $[4] = _t6;
    } else {
      _t6 = $[4];
    }
    return _t6;
  }
  var t1;
  if ($[5] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = [["1", "Data intake", "Validates & normalizes"], ["2", "Compliance", "Policy & covenant checks"], ["3", "AI Reasoning", "Live Moody's analysis"], ["4", "Consistency", "Reviewer deviation check"], ["5", "Report", "Explainability output"]];
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  var STEPS = t1;
  var t2;
  var t3;
  var t4;
  if ($[6] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = {
      display: "grid",
      gridTemplateColumns: "220px 1fr",
      gap: 20
    };
    t3 = /*#__PURE__*/_jsx("div", {
      style: {
        fontSize: 11,
        fontWeight: 500,
        color: "var(--color-text-secondary)",
        marginBottom: 12,
        textTransform: "uppercase",
        letterSpacing: "0.05em"
      },
      children: "Agent pipeline"
    });
    t4 = {
      display: "flex",
      flexDirection: "column",
      gap: 12
    };
    $[6] = t2;
    $[7] = t3;
    $[8] = t4;
  } else {
    t2 = $[6];
    t3 = $[7];
    t4 = $[8];
  }
  var t5;
  if ($[9] !== activeAgent || $[10] !== streamText) {
    t5 = /*#__PURE__*/_jsx("div", {
      style: t4,
      children: STEPS.map(function (t6, i) {
        var _t7 = _slicedToArray(t6, 3),
          n = _t7[0],
          label = _t7[1],
          sub = _t7[2];
        return /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx(Dot, {
            n: n,
            label: label,
            sub: sub,
            done: activeAgent > i
          }), i === 2 && activeAgent === 3 && streamText && /*#__PURE__*/_jsxs("div", {
            style: {
              marginLeft: 36,
              marginTop: 6,
              padding: "10px 12px",
              background: "#EAF3DE",
              borderRadius: "var(--border-radius-md)",
              fontSize: 10,
              fontFamily: "var(--font-mono)",
              color: streamText.startsWith("\u274C") ? "#A32D2D" : streamText.startsWith("\u26A1") || streamText.startsWith("Stream") ? "#854F0B" : "#3B6D11",
              lineHeight: 1.6,
              maxHeight: 120,
              overflowY: "auto",
              wordBreak: "break-word",
              whiteSpace: "pre-wrap",
              border: "0.5px solid " + (streamText.startsWith("\u274C") ? "#E24B4A" : streamText.startsWith("\u26A1") || streamText.startsWith("Stream") ? "#EF9F27" : "#639922")
            },
            children: [streamText, !streamText.startsWith("\u274C") && /*#__PURE__*/_jsx("span", {
              style: {
                display: "inline-block",
                width: 6,
                height: 10,
                background: "#1D9E75",
                marginLeft: 2,
                verticalAlign: "middle",
                animation: "blink 0.8s infinite"
              }
            }), /*#__PURE__*/_jsx("style", {
              children: "@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}"
            })]
          })]
        }, i);
      })
    });
    $[9] = activeAgent;
    $[10] = streamText;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  var t6;
  if ($[12] !== activeAgent || $[13] !== agentLogs || $[14] !== reviewing) {
    t6 = (reviewing || agentLogs.length > 0) && /*#__PURE__*/_jsxs("div", {
      style: {
        marginTop: 16,
        padding: "10px 12px",
        background: "var(--color-background-secondary)",
        borderRadius: "var(--border-radius-md)",
        fontSize: 11,
        color: "var(--color-text-secondary)"
      },
      children: [agentLogs.map(_temp12), reviewing && /*#__PURE__*/_jsxs("div", {
        style: {
          color: "#BA7517"
        },
        children: ["Running agent ", activeAgent + 1, "\u2026"]
      })]
    });
    $[12] = activeAgent;
    $[13] = agentLogs;
    $[14] = reviewing;
    $[15] = t6;
  } else {
    t6 = $[15];
  }
  var t7;
  if ($[16] !== t5 || $[17] !== t6) {
    t7 = /*#__PURE__*/_jsxs("div", {
      children: [t3, t5, t6]
    });
    $[16] = t5;
    $[17] = t6;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  var t8;
  if ($[19] !== activeAgent || $[20] !== result || $[21] !== reviewing || $[22] !== streamText) {
    t8 = reviewing && !result && /*#__PURE__*/_jsxs("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: 280,
        gap: 12
      },
      children: [/*#__PURE__*/_jsx("div", {
        style: {
          fontSize: 13,
          color: "var(--color-text-secondary)"
        },
        children: activeAgent === 3 ? "AI Reasoning Agent is analysing this loan\u2026" : ["", "Data Intake", "Compliance", "AI Reasoning", "Consistency", "Explainability"][activeAgent] + " complete\u2026"
      }), activeAgent === 3 && /*#__PURE__*/_jsx(AIWaitPanel, {
        streamText: streamText
      })]
    });
    $[19] = activeAgent;
    $[20] = result;
    $[21] = reviewing;
    $[22] = streamText;
    $[23] = t8;
  } else {
    t8 = $[23];
  }
  var t9;
  if ($[24] !== onSection || $[25] !== result || $[26] !== section) {
    var _result$report, _result$report2, _result$report3, _result$report4, _result$report5, _result$report6;
    t9 = result && /*#__PURE__*/_jsxs("div", {
      children: [/*#__PURE__*/_jsxs("div", {
        style: {
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 16
        },
        children: [/*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("div", {
            style: {
              fontSize: 18,
              fontWeight: 500
            },
            children: result.loan.borrower
          }), /*#__PURE__*/_jsxs("div", {
            style: {
              fontSize: 12,
              color: "var(--color-text-secondary)"
            },
            children: [result.loan.industry, " \xB7 ", result.loan.id, " \xB7 $", ((+result.loan.amount || 0) / 1000000).toFixed(1), "M"]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          style: {
            display: "flex",
            gap: 8,
            alignItems: "center"
          },
          children: [result.reasoning.aiPowered && /*#__PURE__*/_jsx("span", {
            style: {
              fontSize: 10,
              background: "#EAF3DE",
              color: "#3B6D11",
              border: "0.5px solid #639922",
              borderRadius: 4,
              padding: "2px 8px"
            },
            children: "AI-powered"
          }), result.reasoning.aiPowered === false && /*#__PURE__*/_jsx("span", {
            style: {
              fontSize: 10,
              background: "#FAEEDA",
              color: "#854F0B",
              border: "0.5px solid #EF9F27",
              borderRadius: 4,
              padding: "2px 8px"
            },
            children: "Logic fallback"
          }), /*#__PURE__*/_jsx(Chip, {
            label: result.loan.status || "Active",
            c: SC[result.loan.status] || SC.Active
          })]
        })]
      }), /*#__PURE__*/_jsxs("div", {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(5,minmax(0,1fr))",
          gap: 10,
          marginBottom: 20
        },
        children: [/*#__PURE__*/_jsxs("div", {
          style: {
            background: "var(--color-background-secondary)",
            borderRadius: "var(--border-radius-md)",
            padding: "12px 16px"
          },
          children: [/*#__PURE__*/_jsx("div", {
            style: {
              fontSize: 11,
              color: "var(--color-text-secondary)",
              marginBottom: 6
            },
            children: "Moody's CFR"
          }), /*#__PURE__*/_jsx("div", {
            style: {
              fontSize: 32,
              fontWeight: 500,
              color: result.reasoning.color
            },
            children: result.reasoning.cfr
          }), /*#__PURE__*/_jsx("div", {
            style: {
              height: 6,
              background: "var(--color-border-tertiary)",
              borderRadius: 3,
              margin: "8px 0 4px"
            },
            children: /*#__PURE__*/_jsx("div", {
              style: {
                height: "100%",
                width: (21 - result.reasoning.num) / 20 * 100 + "%",
                background: result.reasoning.color,
                borderRadius: 3
              }
            })
          }), /*#__PURE__*/_jsxs("div", {
            style: {
              fontSize: 10,
              color: "var(--color-text-secondary)"
            },
            children: [result.reasoning.label, " \xB7 ", OI[result.reasoning.outlook] || "\u2192", " ", result.reasoning.outlook]
          })]
        }), /*#__PURE__*/_jsx(KPI, {
          label: "DSCR",
          value: result.reasoning.dscr.toFixed(2) + "x",
          sub: result.reasoning.dscr >= 1.25 ? "Meets floor" : "BELOW FLOOR",
          accent: result.reasoning.dscr >= 1.25 ? "#3B6D11" : "#E24B4A"
        }), /*#__PURE__*/_jsx(KPI, {
          label: "LTV",
          value: (result.reasoning.ltv * 100).toFixed(0) + "%",
          sub: result.reasoning.ltv < 0.8 ? "Adequate" : "Elevated",
          accent: result.reasoning.ltv < 0.8 ? "var(--color-text-primary)" : "#E24B4A"
        }), /*#__PURE__*/_jsx(KPI, {
          label: "12m Default Prob.",
          value: (result.reasoning.pd * 100).toFixed(1) + "%",
          sub: result.reasoning.lgdBand.band,
          accent: result.reasoning.pd > 0.1 ? "#E24B4A" : "#3B6D11"
        }), /*#__PURE__*/_jsx(KPI, {
          label: "Expected Loss",
          value: (result.reasoning.el * 100).toFixed(2) + "%",
          sub: "PD \xD7 LGD"
        })]
      }), /*#__PURE__*/_jsx("div", {
        style: {
          display: "flex",
          gap: 4,
          marginBottom: 16,
          borderBottom: "0.5px solid var(--color-border-tertiary)",
          paddingBottom: 8
        },
        children: ["summary", "chain-of-thought", "compliance", "consistency", "report"].map(function (s) {
          return /*#__PURE__*/_jsx("button", {
            onClick: function onClick() {
              return onSection(s);
            },
            style: {
              fontSize: 12,
              padding: "5px 14px",
              borderRadius: "var(--border-radius-md)",
              border: "none",
              background: section === s ? "var(--color-background-secondary)" : "transparent",
              cursor: "pointer",
              color: section === s ? "var(--color-text-primary)" : "var(--color-text-secondary)",
              fontWeight: section === s ? 500 : 400
            },
            children: s.replace("-", " ")
          }, s);
        })
      }), section === "summary" && /*#__PURE__*/_jsxs("div", {
        children: [[{
          t: "Executive summary",
          b: result.reasoning.executiveSummary || ((_result$report = result.report) === null || _result$report === void 0 ? void 0 : _result$report.exec) || ""
        }, {
          t: "Financial narrative",
          b: result.reasoning.financialNarrative || ((_result$report2 = result.report) === null || _result$report2 === void 0 ? void 0 : _result$report2.fin) || ""
        }].map(_temp13), /*#__PURE__*/_jsxs("div", {
          style: {
            background: result.reasoning.num <= 10 ? "#EAF3DE" : result.reasoning.num <= 13 ? "#FAEEDA" : "#FCEBEB",
            borderRadius: "var(--border-radius-lg)",
            padding: "14px 18px",
            fontSize: 13,
            lineHeight: 1.7,
            color: result.reasoning.num <= 10 ? "#3B6D11" : result.reasoning.num <= 13 ? "#854F0B" : "#A32D2D"
          },
          children: [/*#__PURE__*/_jsx("div", {
            style: {
              fontWeight: 500,
              marginBottom: 4
            },
            children: "Recommendation"
          }), result.reasoning.recommendation || ((_result$report3 = result.report) === null || _result$report3 === void 0 ? void 0 : _result$report3.rec) || ""]
        })]
      }), section === "chain-of-thought" && /*#__PURE__*/_jsxs("div", {
        style: {
          background: "var(--color-background-secondary)",
          borderRadius: "var(--border-radius-lg)",
          padding: "14px 18px"
        },
        children: [/*#__PURE__*/_jsxs("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12
          },
          children: [/*#__PURE__*/_jsx("div", {
            style: {
              fontWeight: 500,
              fontSize: 13
            },
            children: "Reasoning Agent \u2014 chain-of-thought trace"
          }), result.reasoning.aiPowered && /*#__PURE__*/_jsx("span", {
            style: {
              fontSize: 10,
              background: "#EAF3DE",
              color: "#3B6D11",
              border: "0.5px solid #639922",
              borderRadius: 4,
              padding: "2px 8px"
            },
            children: "Generated by AI"
          })]
        }), (result.reasoning.chainOfThought || []).map(function (step, i_2) {
          return /*#__PURE__*/_jsxs("div", {
            style: {
              display: "flex",
              gap: 12,
              marginBottom: 10
            },
            children: [/*#__PURE__*/_jsx("div", {
              style: {
                minWidth: 20,
                height: 20,
                borderRadius: "50%",
                background: "var(--color-background-primary)",
                border: "0.5px solid var(--color-border-tertiary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontWeight: 500,
                flexShrink: 0
              },
              children: i_2 + 1
            }), /*#__PURE__*/_jsx("div", {
              style: {
                fontSize: 12,
                lineHeight: 1.6,
                color: i_2 === result.reasoning.chainOfThought.length - 1 ? "#3B6D11" : "var(--color-text-primary)",
                fontWeight: i_2 === result.reasoning.chainOfThought.length - 1 ? 500 : 400
              },
              children: step
            })]
          }, i_2);
        }), result.reasoning.outlookRationale && /*#__PURE__*/_jsxs("div", {
          style: {
            marginTop: 12,
            padding: "8px 12px",
            background: "var(--color-background-primary)",
            borderRadius: "var(--border-radius-md)",
            fontSize: 11,
            color: "var(--color-text-secondary)"
          },
          children: ["Outlook rationale: ", result.reasoning.outlookRationale]
        })]
      }), section === "compliance" && /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsxs("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 12
          },
          children: [/*#__PURE__*/_jsx(KPI, {
            label: "Compliance score",
            value: result.compliance.score + "/100",
            sub: "Policy adherence",
            accent: result.compliance.score >= 80 ? "#3B6D11" : result.compliance.score >= 60 ? "#BA7517" : "#E24B4A"
          }), /*#__PURE__*/_jsx(KPI, {
            label: "Rating ceiling",
            value: MOODYS[Math.min(20, result.compliance.cap - 1)].r,
            sub: "Compliance-constrained max"
          })]
        }), result.compliance.notes.length ? result.compliance.notes.map(_temp14) : /*#__PURE__*/_jsx("div", {
          style: {
            padding: 12,
            background: "#EAF3DE",
            borderRadius: "var(--border-radius-md)",
            fontSize: 12,
            color: "#3B6D11"
          },
          children: "No compliance issues detected."
        })]
      }), section === "consistency" && /*#__PURE__*/_jsx("div", {
        children: result.consist.hasData ? /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsxs("div", {
            style: {
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginBottom: 12
            },
            children: [/*#__PURE__*/_jsx(KPI, {
              label: "Human reviewer mean",
              value: MOODYS[Math.min(20, Math.round(result.consist.mean) - 1)].r,
              sub: "\u03C3 = " + result.consist.std.toFixed(1)
            }), /*#__PURE__*/_jsx(KPI, {
              label: "AI deviation",
              value: result.consist.dev.toFixed(1) + " notches",
              sub: result.consist.sig ? "Significant \u2014 flag" : "Within threshold",
              accent: result.consist.sig ? "#E24B4A" : "#3B6D11"
            })]
          }), /*#__PURE__*/_jsx("div", {
            style: {
              padding: "10px 14px",
              background: result.consist.sig ? "#FAEEDA" : "#EAF3DE",
              borderRadius: "var(--border-radius-md)",
              fontSize: 12,
              color: result.consist.sig ? "#854F0B" : "#3B6D11"
            },
            children: result.consist.dir
          }), result.consist.flag && /*#__PURE__*/_jsxs("div", {
            style: {
              marginTop: 8,
              padding: "10px 14px",
              background: "#FAEEDA",
              borderRadius: "var(--border-radius-md)",
              fontSize: 12,
              color: "#854F0B",
              fontWeight: 500
            },
            children: ["\u26A0 ", result.consist.flag]
          })]
        }) : /*#__PURE__*/_jsx("div", {
          style: {
            padding: 16,
            background: "var(--color-background-secondary)",
            borderRadius: "var(--border-radius-md)",
            fontSize: 12,
            color: "var(--color-text-secondary)"
          },
          children: "No historical human reviewer ratings on file. Add a humanRatings column to your CSV to enable this."
        })
      }), section === "report" && /*#__PURE__*/_jsxs("div", {
        style: {
          background: "var(--color-background-secondary)",
          borderRadius: "var(--border-radius-lg)",
          padding: 18
        },
        children: [/*#__PURE__*/_jsxs("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 16,
            paddingBottom: 12,
            borderBottom: "0.5px solid var(--color-border-tertiary)"
          },
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("div", {
              style: {
                fontSize: 14,
                fontWeight: 500
              },
              children: "Commercial Credit Review Report"
            }), /*#__PURE__*/_jsxs("div", {
              style: {
                fontSize: 11,
                color: "var(--color-text-secondary)"
              },
              children: ["Generated ", new Date().toLocaleDateString(), " \xB7 ", result.reasoning.aiPowered ? "AI-Powered Reasoning" : "Logic-based Reasoning"]
            })]
          }), /*#__PURE__*/_jsx("div", {
            style: {
              fontSize: 20,
              fontWeight: 500,
              color: result.reasoning.color
            },
            children: result.reasoning.cfr
          })]
        }), [["1. Executive summary", result.reasoning.executiveSummary || ((_result$report4 = result.report) === null || _result$report4 === void 0 ? void 0 : _result$report4.exec) || ""], ["2. Financial narrative", result.reasoning.financialNarrative || ((_result$report5 = result.report) === null || _result$report5 === void 0 ? void 0 : _result$report5.fin) || ""], ["3. Compliance findings", result.compliance.notes.join(" | ") || "No compliance issues."], ["4. Reviewer consistency", result.consist.hasData ? result.consist.dir + ". Deviation: " + result.consist.dev.toFixed(1) + " notches. " + (result.consist.flag || "No escalation required.") : "No human ratings on file."], ["5. Recommendation", result.reasoning.recommendation || ((_result$report6 = result.report) === null || _result$report6 === void 0 ? void 0 : _result$report6.rec) || ""]].map(_temp15)]
      })]
    });
    $[24] = onSection;
    $[25] = result;
    $[26] = section;
    $[27] = t9;
  } else {
    t9 = $[27];
  }
  var t10;
  if ($[28] !== t8 || $[29] !== t9) {
    t10 = /*#__PURE__*/_jsxs("div", {
      children: [t8, t9]
    });
    $[28] = t8;
    $[29] = t9;
    $[30] = t10;
  } else {
    t10 = $[30];
  }
  var t11;
  if ($[31] !== t10 || $[32] !== t7) {
    t11 = /*#__PURE__*/_jsxs("div", {
      style: t2,
      children: [t7, t10]
    });
    $[31] = t10;
    $[32] = t7;
    $[33] = t11;
  } else {
    t11 = $[33];
  }
  return t11;
}

// ─── SURVEILLANCE VIEW ─────────────────────────────────────────────────────────
function _temp15(t0, i_4) {
  var _t8 = _slicedToArray(t0, 2),
    title = _t8[0],
    body = _t8[1];
  return /*#__PURE__*/_jsxs("div", {
    style: {
      marginBottom: 16
    },
    children: [/*#__PURE__*/_jsx("div", {
      style: {
        fontSize: 12,
        fontWeight: 500,
        color: "var(--color-text-secondary)",
        marginBottom: 4
      },
      children: title
    }), /*#__PURE__*/_jsx("div", {
      style: {
        fontSize: 13,
        lineHeight: 1.7
      },
      children: body
    })]
  }, i_4);
}
function _temp14(n_0, i_3) {
  return /*#__PURE__*/_jsx("div", {
    style: {
      padding: "8px 12px",
      marginBottom: 6,
      background: n_0.includes("BREACH") || n_0.includes("POLICY") ? "#FCEBEB" : "#FAEEDA",
      borderRadius: "var(--border-radius-md)",
      fontSize: 12,
      color: n_0.includes("BREACH") ? "#A32D2D" : "#854F0B"
    },
    children: n_0
  }, i_3);
}
function _temp13(s_0, i_1) {
  return /*#__PURE__*/_jsxs("div", {
    style: {
      background: "var(--color-background-secondary)",
      borderRadius: "var(--border-radius-lg)",
      padding: "14px 18px",
      marginBottom: 12,
      fontSize: 13,
      lineHeight: 1.7
    },
    children: [/*#__PURE__*/_jsx("div", {
      style: {
        fontWeight: 500,
        marginBottom: 4
      },
      children: s_0.t
    }), s_0.b]
  }, i_1);
}
function _temp12(log, i_0) {
  return /*#__PURE__*/_jsxs("div", {
    style: {
      marginBottom: 3
    },
    children: ["\u2713 ", log]
  }, i_0);
}
function SurveillanceView(t0) {
  var $ = _c(94);
  var portfolio = t0.portfolio,
    reviews = t0.reviews,
    onStartReview = t0.onStartReview;
  var _useState11 = useState("All"),
    _useState12 = _slicedToArray(_useState11, 2),
    alertFilter = _useState12[0],
    setAlertFilter = _useState12[1];
  var t1;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = new Date();
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  var _useState13 = useState(t1),
    _useState14 = _slicedToArray(_useState13, 2),
    lastRefresh = _useState14[0],
    setLastRefresh = _useState14[1];
  var t2;
  var t3;
  if ($[1] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = function t2() {
      var t = setInterval(function () {
        return setLastRefresh(new Date());
      }, 30000);
      return function () {
        return clearInterval(t);
      };
    };
    t3 = [];
    $[1] = t2;
    $[2] = t3;
  } else {
    t2 = $[1];
    t3 = $[2];
  }
  useEffect(t2, t3);
  var t4;
  if ($[3] !== portfolio || $[4] !== reviews) {
    t4 = buildAlerts(portfolio, reviews);
    $[3] = portfolio;
    $[4] = reviews;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  var alerts = t4;
  var t5;
  if ($[6] !== portfolio) {
    t5 = buildExposure(portfolio);
    $[6] = portfolio;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  var exposure = t5;
  var totalExp = portfolio.reduce(_temp16, 0);
  var t6;
  if ($[8] !== alertFilter || $[9] !== alerts || $[10] !== exposure || $[11] !== lastRefresh || $[12] !== onStartReview || $[13] !== portfolio || $[14] !== reviews || $[15] !== totalExp) {
    var ratingDist = Array(21).fill(0);
    reviews.forEach(function (r) {
      if (r.reasoning) {
        ratingDist[r.reasoning.num - 1] = ratingDist[r.reasoning.num - 1] + 1;
      }
    });
    var breachLoans = reviews.filter(_temp17);
    var t7;
    if ($[17] !== alertFilter || $[18] !== alerts) {
      t7 = alertFilter === "All" ? alerts : alerts.filter(function (a) {
        return a.type === alertFilter;
      });
      $[17] = alertFilter;
      $[18] = alerts;
      $[19] = t7;
    } else {
      t7 = $[19];
    }
    var filtered = t7;
    var t10;
    var t8;
    var t9;
    if ($[20] === Symbol["for"]("react.memo_cache_sentinel")) {
      t8 = {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 16
      };
      t9 = /*#__PURE__*/_jsx("div", {
        style: {
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#1D9E75",
          animation: "pulse 2s infinite"
        }
      });
      t10 = {
        fontSize: 11,
        color: "var(--color-text-secondary)"
      };
      $[20] = t10;
      $[21] = t8;
      $[22] = t9;
    } else {
      t10 = $[20];
      t8 = $[21];
      t9 = $[22];
    }
    var t11;
    if ($[23] !== lastRefresh) {
      t11 = lastRefresh.toLocaleTimeString();
      $[23] = lastRefresh;
      $[24] = t11;
    } else {
      t11 = $[24];
    }
    var t12;
    if ($[25] !== t11) {
      t12 = /*#__PURE__*/_jsxs("div", {
        style: t10,
        children: ["Live monitoring \xB7 Last refreshed ", t11]
      });
      $[25] = t11;
      $[26] = t12;
    } else {
      t12 = $[26];
    }
    var t13;
    if ($[27] === Symbol["for"]("react.memo_cache_sentinel")) {
      t13 = /*#__PURE__*/_jsx("style", {
        children: "@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}"
      });
      $[27] = t13;
    } else {
      t13 = $[27];
    }
    var t14;
    if ($[28] !== t12) {
      t14 = /*#__PURE__*/_jsxs("div", {
        style: t8,
        children: [t9, t12, t13]
      });
      $[28] = t12;
      $[29] = t14;
    } else {
      t14 = $[29];
    }
    var t15;
    if ($[30] === Symbol["for"]("react.memo_cache_sentinel")) {
      t15 = {
        display: "grid",
        gridTemplateColumns: "repeat(4,minmax(0,1fr))",
        gap: 12,
        marginBottom: 20
      };
      $[30] = t15;
    } else {
      t15 = $[30];
    }
    var t16 = "$" + (totalExp / 1000000).toFixed(0) + "M";
    var t17;
    if ($[31] !== t16) {
      t17 = /*#__PURE__*/_jsx(KPI, {
        label: "Total exposure",
        value: t16,
        sub: "Commercial book"
      });
      $[31] = t16;
      $[32] = t17;
    } else {
      t17 = $[32];
    }
    var t18;
    if ($[33] !== portfolio) {
      t18 = portfolio.filter(_temp18);
      $[33] = portfolio;
      $[34] = t18;
    } else {
      t18 = $[34];
    }
    var t19 = portfolio.filter(_temp19).length > 0 ? "#BA7517" : "var(--color-text-primary)";
    var t20;
    if ($[35] !== t18.length || $[36] !== t19) {
      t20 = /*#__PURE__*/_jsx(KPI, {
        label: "Watch + criticized",
        value: t18.length,
        sub: "Enhanced monitoring",
        accent: t19
      });
      $[35] = t18.length;
      $[36] = t19;
      $[37] = t20;
    } else {
      t20 = $[37];
    }
    var t21 = alerts.length;
    var t22;
    if ($[38] !== alerts) {
      t22 = alerts.filter(_temp20);
      $[38] = alerts;
      $[39] = t22;
    } else {
      t22 = $[39];
    }
    var t23 = t22.length + " critical";
    var t24 = alerts.filter(_temp21).length > 0 ? "#E24B4A" : "var(--color-text-primary)";
    var t25;
    if ($[40] !== alerts.length || $[41] !== t23 || $[42] !== t24) {
      t25 = /*#__PURE__*/_jsx(KPI, {
        label: "Active alerts",
        value: t21,
        sub: t23,
        accent: t24
      });
      $[40] = alerts.length;
      $[41] = t23;
      $[42] = t24;
      $[43] = t25;
    } else {
      t25 = $[43];
    }
    var t26;
    var t27;
    var t28;
    var t29;
    if ($[44] === Symbol["for"]("react.memo_cache_sentinel")) {
      t26 = {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16,
        marginBottom: 20
      };
      t27 = {
        background: "var(--color-background-secondary)",
        borderRadius: "var(--border-radius-lg)",
        padding: "14px 16px"
      };
      t28 = /*#__PURE__*/_jsx("div", {
        style: {
          fontSize: 13,
          fontWeight: 500,
          marginBottom: 12
        },
        children: "Rating distribution"
      });
      t29 = {
        display: "flex",
        gap: 2,
        height: 60,
        alignItems: "flex-end",
        marginBottom: 4
      };
      $[44] = t26;
      $[45] = t27;
      $[46] = t28;
      $[47] = t29;
    } else {
      t26 = $[44];
      t27 = $[45];
      t28 = $[46];
      t29 = $[47];
    }
    var t30 = ratingDist.map(function (cnt, i) {
      var h = cnt > 0 ? Math.max(8, cnt / Math.max.apply(Math, _toConsumableArray(ratingDist).concat([1])) * 52) : 2;
      return /*#__PURE__*/_jsx("div", {
        style: {
          flex: 1,
          height: h,
          background: MOODYS[i].c,
          borderRadius: "2px 2px 0 0",
          opacity: cnt === 0 ? 0.12 : 1
        },
        title: MOODYS[i].r + ": " + cnt
      }, i);
    });
    var t31;
    if ($[48] !== t30) {
      t31 = /*#__PURE__*/_jsx("div", {
        style: t29,
        children: t30
      });
      $[48] = t30;
      $[49] = t31;
    } else {
      t31 = $[49];
    }
    var t32;
    var t33;
    var t34;
    if ($[50] === Symbol["for"]("react.memo_cache_sentinel")) {
      t32 = /*#__PURE__*/_jsxs("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          fontSize: 9,
          color: "var(--color-text-secondary)",
          marginBottom: 10
        },
        children: [/*#__PURE__*/_jsx("span", {
          children: "Aaa"
        }), /*#__PURE__*/_jsx("span", {
          children: "Baa3"
        }), /*#__PURE__*/_jsx("span", {
          children: "B3"
        }), /*#__PURE__*/_jsx("span", {
          children: "C"
        })]
      });
      t33 = {
        display: "flex",
        gap: 14,
        fontSize: 11
      };
      t34 = {
        color: "#1D9E75"
      };
      $[50] = t32;
      $[51] = t33;
      $[52] = t34;
    } else {
      t32 = $[50];
      t33 = $[51];
      t34 = $[52];
    }
    var t35;
    if ($[53] !== reviews) {
      t35 = reviews.filter(_temp22);
      $[53] = reviews;
      $[54] = t35;
    } else {
      t35 = $[54];
    }
    var t36;
    if ($[55] !== t35.length) {
      t36 = /*#__PURE__*/_jsxs("span", {
        style: t34,
        children: ["Investment grade: ", t35.length]
      });
      $[55] = t35.length;
      $[56] = t36;
    } else {
      t36 = $[56];
    }
    var t37;
    if ($[57] === Symbol["for"]("react.memo_cache_sentinel")) {
      t37 = {
        color: "#E24B4A"
      };
      $[57] = t37;
    } else {
      t37 = $[57];
    }
    var t38;
    if ($[58] !== reviews) {
      t38 = reviews.filter(_temp23);
      $[58] = reviews;
      $[59] = t38;
    } else {
      t38 = $[59];
    }
    var t39;
    if ($[60] !== t38.length) {
      t39 = /*#__PURE__*/_jsxs("span", {
        style: t37,
        children: ["Speculative: ", t38.length]
      });
      $[60] = t38.length;
      $[61] = t39;
    } else {
      t39 = $[61];
    }
    var t40;
    if ($[62] !== t36 || $[63] !== t39) {
      t40 = /*#__PURE__*/_jsxs("div", {
        style: t33,
        children: [t36, t39]
      });
      $[62] = t36;
      $[63] = t39;
      $[64] = t40;
    } else {
      t40 = $[64];
    }
    var t41;
    if ($[65] !== t31 || $[66] !== t40) {
      t41 = /*#__PURE__*/_jsxs("div", {
        style: t27,
        children: [t28, t31, t32, t40]
      });
      $[65] = t31;
      $[66] = t40;
      $[67] = t41;
    } else {
      t41 = $[67];
    }
    var t42;
    var t43;
    if ($[68] === Symbol["for"]("react.memo_cache_sentinel")) {
      t42 = {
        background: "var(--color-background-secondary)",
        borderRadius: "var(--border-radius-lg)",
        padding: "14px 16px"
      };
      t43 = /*#__PURE__*/_jsx("div", {
        style: {
          fontSize: 13,
          fontWeight: 500,
          marginBottom: 12
        },
        children: "Exposure by industry"
      });
      $[68] = t42;
      $[69] = t43;
    } else {
      t42 = $[68];
      t43 = $[69];
    }
    var t44;
    if ($[70] !== exposure || $[71] !== totalExp) {
      var _t9;
      if ($[73] !== totalExp) {
        _t9 = function _t9(e, i_0) {
          var pct = totalExp > 0 ? e.exposure / totalExp * 100 : 0;
          return /*#__PURE__*/_jsxs("div", {
            style: {
              marginBottom: 8
            },
            children: [/*#__PURE__*/_jsxs("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11,
                marginBottom: 2
              },
              children: [/*#__PURE__*/_jsx("span", {
                children: e.ind
              }), /*#__PURE__*/_jsxs("span", {
                style: {
                  color: "var(--color-text-secondary)"
                },
                children: ["$", (e.exposure / 1000000).toFixed(1), "M \xB7 ", pct.toFixed(0), "%"]
              })]
            }), /*#__PURE__*/_jsx("div", {
              style: {
                height: 5,
                background: "var(--color-border-tertiary)",
                borderRadius: 3
              },
              children: /*#__PURE__*/_jsx("div", {
                style: {
                  height: "100%",
                  width: pct + "%",
                  background: IND_COLORS[i_0 % IND_COLORS.length],
                  borderRadius: 3
                }
              })
            })]
          }, e.ind);
        };
        $[73] = totalExp;
        $[74] = _t9;
      } else {
        _t9 = $[74];
      }
      t44 = exposure.map(_t9);
      $[70] = exposure;
      $[71] = totalExp;
      $[72] = t44;
    } else {
      t44 = $[72];
    }
    var t45;
    if ($[75] !== t44) {
      t45 = /*#__PURE__*/_jsxs("div", {
        style: t42,
        children: [t43, t44]
      });
      $[75] = t44;
      $[76] = t45;
    } else {
      t45 = $[76];
    }
    var t46;
    if ($[77] !== t41 || $[78] !== t45) {
      t46 = /*#__PURE__*/_jsxs("div", {
        style: t26,
        children: [t41, t45]
      });
      $[77] = t41;
      $[78] = t45;
      $[79] = t46;
    } else {
      t46 = $[79];
    }
    var t47;
    var t48;
    var t49;
    var t50;
    var t51;
    if ($[80] === Symbol["for"]("react.memo_cache_sentinel")) {
      t47 = {
        marginBottom: 20
      };
      t48 = {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 10,
        flexWrap: "wrap",
        gap: 8
      };
      t49 = /*#__PURE__*/_jsx("div", {
        style: {
          fontSize: 13,
          fontWeight: 500
        },
        children: "Live alerts"
      });
      t50 = {
        display: "flex",
        gap: 5,
        flexWrap: "wrap"
      };
      t51 = ["All", "Payment", "Covenant", "Collateral", "Rating", "Consistency"];
      $[80] = t47;
      $[81] = t48;
      $[82] = t49;
      $[83] = t50;
      $[84] = t51;
    } else {
      t47 = $[80];
      t48 = $[81];
      t49 = $[82];
      t50 = $[83];
      t51 = $[84];
    }
    var t52;
    if ($[85] !== alertFilter) {
      t52 = /*#__PURE__*/_jsxs("div", {
        style: t48,
        children: [t49, /*#__PURE__*/_jsx("div", {
          style: t50,
          children: t51.map(function (f) {
            return /*#__PURE__*/_jsx("button", {
              onClick: function onClick() {
                return setAlertFilter(f);
              },
              style: {
                fontSize: 11,
                padding: "3px 10px",
                borderRadius: "var(--border-radius-md)",
                border: "0.5px solid var(--color-border-secondary)",
                background: alertFilter === f ? "var(--color-background-secondary)" : "transparent",
                cursor: "pointer",
                color: "var(--color-text-secondary)"
              },
              children: f
            }, f);
          })
        })]
      });
      $[85] = alertFilter;
      $[86] = t52;
    } else {
      t52 = $[86];
    }
    var t53;
    if ($[87] !== filtered || $[88] !== onStartReview || $[89] !== portfolio) {
      t53 = filtered.length === 0 ? /*#__PURE__*/_jsx("div", {
        style: {
          padding: 16,
          background: "var(--color-background-secondary)",
          borderRadius: "var(--border-radius-lg)",
          fontSize: 12,
          color: "var(--color-text-secondary)",
          textAlign: "center"
        },
        children: "No alerts for this filter."
      }) : /*#__PURE__*/_jsx("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 6
        },
        children: filtered.map(function (alert, i_1) {
          var c = AC[alert.level];
          return /*#__PURE__*/_jsxs("div", {
            style: {
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              padding: "10px 14px",
              background: c.bg,
              border: "0.5px solid " + c.border,
              borderRadius: "var(--border-radius-md)"
            },
            children: [/*#__PURE__*/_jsx("div", {
              style: {
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: c.dot,
                marginTop: 4,
                flexShrink: 0
              }
            }), /*#__PURE__*/_jsxs("div", {
              style: {
                flex: 1
              },
              children: [/*#__PURE__*/_jsxs("div", {
                style: {
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  marginBottom: 2,
                  flexWrap: "wrap"
                },
                children: [/*#__PURE__*/_jsx("span", {
                  style: {
                    fontSize: 12,
                    fontWeight: 500,
                    color: c.text
                  },
                  children: alert.borrower
                }), /*#__PURE__*/_jsx("span", {
                  style: {
                    fontSize: 10,
                    color: c.text,
                    opacity: 0.7,
                    background: "rgba(0,0,0,0.06)",
                    borderRadius: 3,
                    padding: "1px 6px"
                  },
                  children: alert.type
                }), /*#__PURE__*/_jsx("span", {
                  style: {
                    fontSize: 10,
                    color: c.text,
                    opacity: 0.6,
                    fontFamily: "var(--font-mono)"
                  },
                  children: alert.id
                })]
              }), /*#__PURE__*/_jsx("div", {
                style: {
                  fontSize: 11,
                  color: c.text,
                  lineHeight: 1.5
                },
                children: alert.msg
              })]
            }), /*#__PURE__*/_jsx("button", {
              onClick: function onClick() {
                var l_2 = portfolio.find(function (x) {
                  return x.id === alert.id;
                });
                if (l_2) {
                  onStartReview(l_2);
                }
              },
              style: {
                fontSize: 10,
                padding: "3px 10px",
                borderRadius: "var(--border-radius-md)",
                border: "0.5px solid " + c.border,
                background: "transparent",
                cursor: "pointer",
                color: c.text,
                whiteSpace: "nowrap"
              },
              children: "Review \u2197"
            })]
          }, i_1);
        })
      });
      $[87] = filtered;
      $[88] = onStartReview;
      $[89] = portfolio;
      $[90] = t53;
    } else {
      t53 = $[90];
    }
    var t54;
    if ($[91] !== t52 || $[92] !== t53) {
      t54 = /*#__PURE__*/_jsxs("div", {
        style: t47,
        children: [t52, t53]
      });
      $[91] = t52;
      $[92] = t53;
      $[93] = t54;
    } else {
      t54 = $[93];
    }
    t6 = /*#__PURE__*/_jsxs("div", {
      children: [t14, /*#__PURE__*/_jsxs("div", {
        style: t15,
        children: [t17, t20, /*#__PURE__*/_jsx(KPI, {
          label: "Covenant breaches",
          value: breachLoans.length,
          sub: "Policy violations",
          accent: breachLoans.length > 0 ? "#E24B4A" : "var(--color-text-primary)"
        }), t25]
      }), t46, t54, breachLoans.length > 0 && /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("div", {
          style: {
            fontSize: 13,
            fontWeight: 500,
            marginBottom: 10
          },
          children: "Covenant breach tracker"
        }), /*#__PURE__*/_jsx("div", {
          style: {
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            overflow: "hidden"
          },
          children: /*#__PURE__*/_jsxs("table", {
            style: {
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 12
            },
            children: [/*#__PURE__*/_jsx("thead", {
              children: /*#__PURE__*/_jsx("tr", {
                style: {
                  background: "var(--color-background-secondary)"
                },
                children: ["Borrower", "Rating", "Compliance score", "Breaches", ""].map(_temp24)
              })
            }), /*#__PURE__*/_jsx("tbody", {
              children: breachLoans.map(function (r_3, i_2) {
                return /*#__PURE__*/_jsxs("tr", {
                  style: {
                    borderTop: "0.5px solid var(--color-border-tertiary)"
                  },
                  children: [/*#__PURE__*/_jsx("td", {
                    style: {
                      padding: "9px 12px",
                      fontWeight: 500
                    },
                    children: r_3.loan.borrower
                  }), /*#__PURE__*/_jsx("td", {
                    style: {
                      padding: "9px 12px",
                      color: r_3.reasoning.color,
                      fontWeight: 500
                    },
                    children: r_3.reasoning.cfr
                  }), /*#__PURE__*/_jsx("td", {
                    style: {
                      padding: "9px 12px"
                    },
                    children: /*#__PURE__*/_jsxs("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: 6
                      },
                      children: [/*#__PURE__*/_jsx("div", {
                        style: {
                          width: 80,
                          height: 5,
                          background: "var(--color-border-tertiary)",
                          borderRadius: 3
                        },
                        children: /*#__PURE__*/_jsx("div", {
                          style: {
                            height: "100%",
                            width: r_3.compliance.score + "%",
                            background: r_3.compliance.score < 50 ? "#E24B4A" : r_3.compliance.score < 70 ? "#EF9F27" : "#1D9E75",
                            borderRadius: 3
                          }
                        })
                      }), /*#__PURE__*/_jsx("span", {
                        style: {
                          color: "var(--color-text-secondary)"
                        },
                        children: r_3.compliance.score
                      })]
                    })
                  }), /*#__PURE__*/_jsxs("td", {
                    style: {
                      padding: "9px 12px",
                      color: "#A32D2D",
                      fontSize: 11
                    },
                    children: [r_3.compliance.breaches.length, " breach", r_3.compliance.breaches.length > 1 ? "es" : ""]
                  }), /*#__PURE__*/_jsx("td", {
                    style: {
                      padding: "9px 12px"
                    },
                    children: /*#__PURE__*/_jsx("button", {
                      onClick: function onClick() {
                        return onStartReview(r_3.loan);
                      },
                      style: {
                        fontSize: 10,
                        padding: "3px 10px",
                        borderRadius: "var(--border-radius-md)",
                        border: "0.5px solid var(--color-border-secondary)",
                        background: "transparent",
                        cursor: "pointer"
                      },
                      children: "Review \u2197"
                    })
                  })]
                }, i_2);
              })
            })]
          })
        })]
      })]
    });
    $[8] = alertFilter;
    $[9] = alerts;
    $[10] = exposure;
    $[11] = lastRefresh;
    $[12] = onStartReview;
    $[13] = portfolio;
    $[14] = reviews;
    $[15] = totalExp;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  return t6;
}

// ─── ROOT APP ──────────────────────────────────────────────────────────────────
function _temp24(h_0) {
  return /*#__PURE__*/_jsx("th", {
    style: {
      padding: "8px 12px",
      textAlign: "left",
      fontWeight: 500,
      fontSize: 11,
      color: "var(--color-text-secondary)"
    },
    children: h_0
  }, h_0);
}
function _temp23(r_2) {
  return r_2.reasoning && r_2.reasoning.num > 10;
}
function _temp22(r_1) {
  return r_1.reasoning && r_1.reasoning.num <= 10;
}
function _temp21(a_1) {
  return a_1.level === "critical";
}
function _temp20(a_0) {
  return a_0.level === "critical";
}
function _temp19(l_1) {
  return l_1.status !== "Active";
}
function _temp18(l_0) {
  return l_0.status !== "Active";
}
function _temp17(r_0) {
  return r_0.compliance.breaches.length > 0;
}
function _temp16(s, l) {
  return s + (+l.amount || 0);
}
export default function App() {
  var $ = _c(54);
  var _useState15 = useState(DEMO),
    _useState16 = _slicedToArray(_useState15, 2),
    portfolio = _useState16[0],
    setPortfolio = _useState16[1];
  var _useState17 = useState(false),
    _useState18 = _slicedToArray(_useState17, 2),
    custom = _useState18[0],
    setCustom = _useState18[1];
  var _useState19 = useState(false),
    _useState20 = _slicedToArray(_useState19, 2),
    showUpload = _useState20[0],
    setShowUpload = _useState20[1];
  var _useState21 = useState("portfolio"),
    _useState22 = _slicedToArray(_useState21, 2),
    view = _useState22[0],
    setView = _useState22[1];
  var _useState23 = useState(null),
    _useState24 = _slicedToArray(_useState23, 2),
    loan = _useState24[0],
    setLoan = _useState24[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    reviewing = _useState26[0],
    setReviewing = _useState26[1];
  var _useState27 = useState(0),
    _useState28 = _slicedToArray(_useState27, 2),
    activeAgent = _useState28[0],
    setActiveAgent = _useState28[1];
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = [];
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  var _useState29 = useState(t0),
    _useState30 = _slicedToArray(_useState29, 2),
    agentLogs = _useState30[0],
    setAgentLogs = _useState30[1];
  var _useState31 = useState(""),
    _useState32 = _slicedToArray(_useState31, 2),
    streamText = _useState32[0],
    setStreamText = _useState32[1];
  var _useState33 = useState(null),
    _useState34 = _slicedToArray(_useState33, 2),
    result = _useState34[0],
    setResult = _useState34[1];
  var _useState35 = useState("summary"),
    _useState36 = _slicedToArray(_useState35, 2),
    section = _useState36[0],
    setSection = _useState36[1];
  var t1;
  if ($[1] !== portfolio) {
    t1 = portfolio.map(_temp25);
    $[1] = portfolio;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  var deterministicReviews = t1;
  var t2;
  if ($[3] !== deterministicReviews || $[4] !== portfolio) {
    t2 = buildAlerts(portfolio, deterministicReviews);
    $[3] = deterministicReviews;
    $[4] = portfolio;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  var alertCount = t2.length;
  var reviewGen = useRef(0);
  var abortCtrl = useRef(null);
  var t3;
  if ($[6] === Symbol["for"]("react.memo_cache_sentinel")) {
    t3 = /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee(l_0) {
        var myGen, stale, signal, intake_0, compliance_0, reasoning_0, consist_0, amt;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              reviewGen.current = reviewGen.current + 1;
              myGen = reviewGen.current;
              stale = function stale() {
                return reviewGen.current !== myGen;
              };
              if (abortCtrl.current) {
                abortCtrl.current.abort();
              }
              abortCtrl.current = new AbortController();
              signal = abortCtrl.current.signal;
              setLoan(l_0);
              setResult(null);
              setAgentLogs([]);
              setActiveAgent(0);
              setStreamText("");
              setSection("summary");
              setReviewing(true);
              setView("review");
              _context.next = 16;
              return new Promise(_temp26);
            case 16:
              if (!stale()) {
                _context.next = 18;
                break;
              }
              return _context.abrupt("return");
            case 18:
              intake_0 = agentIntake(l_0);
              setActiveAgent(1);
              setAgentLogs(["Data Intake & Normalization complete"]);
              _context.next = 23;
              return new Promise(_temp27);
            case 23:
              if (!stale()) {
                _context.next = 25;
                break;
              }
              return _context.abrupt("return");
            case 25:
              compliance_0 = agentCompliance(intake_0, l_0);
              setActiveAgent(2);
              setAgentLogs(_temp28);
              if (!stale()) {
                _context.next = 30;
                break;
              }
              return _context.abrupt("return");
            case 30:
              setActiveAgent(3);
              setAgentLogs(_temp29);
              _context.next = 34;
              return callAIReasoning(l_0, intake_0, compliance_0, function (chunk) {
                if (!stale()) {
                  setStreamText(chunk);
                }
              }, signal);
            case 34:
              reasoning_0 = _context.sent;
              if (!stale()) {
                _context.next = 37;
                break;
              }
              return _context.abrupt("return");
            case 37:
              setStreamText("");
              setAgentLogs(function (prev_1) {
                return [].concat(_toConsumableArray(prev_1.filter(_temp30)), ["AI Reasoning Agent complete" + (reasoning_0.aiPowered ? " (AI-powered)" : " (fallback)")]);
              });
              _context.next = 41;
              return new Promise(_temp31);
            case 41:
              if (!stale()) {
                _context.next = 43;
                break;
              }
              return _context.abrupt("return");
            case 43:
              consist_0 = agentConsistency(reasoning_0.num, l_0);
              setActiveAgent(4);
              setAgentLogs(_temp32);
              _context.next = 48;
              return new Promise(_temp33);
            case 48:
              if (!stale()) {
                _context.next = 50;
                break;
              }
              return _context.abrupt("return");
            case 50:
              setActiveAgent(5);
              setAgentLogs(_temp34);
              if (!reasoning_0.executiveSummary) {
                amt = ((+l_0.amount || 0) / 1000000).toFixed(1);
                reasoning_0.executiveSummary = l_0.borrower + " is rated " + reasoning_0.cfr + " (" + reasoning_0.label + ") with a " + reasoning_0.outlook + " outlook. The $" + amt + "M " + l_0.industry + " credit carries a 12-month default probability of " + (reasoning_0.pd * 100).toFixed(1) + "% and expected LGD of " + (reasoning_0.lgdVal * 100).toFixed(0) + "% (" + reasoning_0.lgdBand.band + "). " + (compliance_0.breaches.length > 0 ? "Policy breaches constrained the rating ceiling." : "No material policy breaches detected.");
                reasoning_0.financialNarrative = "DSCR of " + reasoning_0.dscr.toFixed(2) + "x " + (reasoning_0.dscr >= 1.25 ? "satisfies" : "fails to meet") + " the 1.25x policy floor. LTV of " + (reasoning_0.ltv * 100).toFixed(0) + "% indicates " + (reasoning_0.ltv < 0.7 ? "strong" : reasoning_0.ltv < 0.85 ? "adequate" : "weak") + " collateral coverage. Liquidity ratio " + reasoning_0.liq.toFixed(1) + "x.";
                reasoning_0.recommendation = reasoning_0.num <= 7 ? "Approve \u2014 strong credit quality. Standard monitoring." : reasoning_0.num <= 10 ? "Approve \u2014 investment grade. Quarterly covenant reviews." : reasoning_0.num <= 13 ? "Conditional approval \u2014 speculative grade. Enhanced covenants required." : reasoning_0.num <= 16 ? "Refer to credit committee \u2014 high risk. Additional collateral required." : "Decline or restructure \u2014 credit profile does not meet minimum standards.";
              }
              if (!stale()) {
                _context.next = 55;
                break;
              }
              return _context.abrupt("return");
            case 55:
              setResult({
                intake: intake_0,
                compliance: compliance_0,
                reasoning: reasoning_0,
                consist: consist_0,
                loan: l_0
              });
              setReviewing(false);
            case 57:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function t3(_x6) {
        return _ref3.apply(this, arguments);
      };
    }();
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  var startReview = t3;
  var t4;
  if ($[7] === Symbol["for"]("react.memo_cache_sentinel")) {
    t4 = function t4(rows) {
      setPortfolio(rows);
      setCustom(true);
      setShowUpload(false);
      setView("portfolio");
    };
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  var handleData = t4;
  var t5;
  if ($[8] === Symbol["for"]("react.memo_cache_sentinel")) {
    t5 = function t5() {
      setPortfolio(DEMO);
      setCustom(false);
    };
    $[8] = t5;
  } else {
    t5 = $[8];
  }
  var handleReset = t5;
  var avgNum = deterministicReviews.reduce(_temp35, 0) / (deterministicReviews.length || 1);
  var t6;
  if ($[9] === Symbol["for"]("react.memo_cache_sentinel")) {
    t6 = {
      padding: "0 0 32px",
      fontFamily: "var(--font-sans)"
    };
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  var t7;
  if ($[10] !== showUpload) {
    t7 = showUpload && /*#__PURE__*/_jsx(UploadModal, {
      onData: handleData,
      onClose: function onClose() {
        return setShowUpload(false);
      }
    });
    $[10] = showUpload;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  var t10;
  var t11;
  var t12;
  var t13;
  var t8;
  var t9;
  if ($[12] === Symbol["for"]("react.memo_cache_sentinel")) {
    t8 = {
      background: "linear-gradient(135deg,#0F6E56 0%,#085041 100%)",
      borderRadius: "var(--border-radius-lg)",
      padding: "20px 24px",
      marginBottom: 20
    };
    t9 = {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    };
    t10 = /*#__PURE__*/_jsxs("div", {
      children: [/*#__PURE__*/_jsx("div", {
        style: {
          color: "#9FE1CB",
          fontSize: 11,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 4
        },
        children: "AI Agentic Credit Review Engine"
      }), /*#__PURE__*/_jsx("div", {
        style: {
          color: "#fff",
          fontSize: 22,
          fontWeight: 500
        },
        children: "Commercial Loan Portfolio"
      }), /*#__PURE__*/_jsx("div", {
        style: {
          color: "#5DCAA5",
          fontSize: 12,
          marginTop: 4
        },
        children: "5-agent pipeline \xB7 Live LLM reasoning \xB7 Moody's 21-point scale \xB7 LGD methodology"
      })]
    });
    t11 = {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: 8
    };
    t12 = /*#__PURE__*/_jsx("button", {
      onClick: function onClick() {
        return setShowUpload(true);
      },
      style: {
        fontSize: 12,
        padding: "7px 16px",
        borderRadius: "var(--border-radius-md)",
        border: "0.5px solid #5DCAA5",
        color: "#9FE1CB",
        background: "rgba(255,255,255,0.08)",
        cursor: "pointer"
      },
      children: "Upload bank data \u2191"
    });
    t13 = {
      color: "#9FE1CB",
      fontSize: 11
    };
    $[12] = t10;
    $[13] = t11;
    $[14] = t12;
    $[15] = t13;
    $[16] = t8;
    $[17] = t9;
  } else {
    t10 = $[12];
    t11 = $[13];
    t12 = $[14];
    t13 = $[15];
    t8 = $[16];
    t9 = $[17];
  }
  var t14 = custom ? portfolio.length + " loans loaded" : "Demo mode";
  var t15 = MOODYS[Math.min(20, Math.round(avgNum) - 1)];
  var t16;
  if ($[18] !== t14 || $[19] !== t15.r) {
    t16 = /*#__PURE__*/_jsx("div", {
      style: t8,
      children: /*#__PURE__*/_jsxs("div", {
        style: t9,
        children: [t10, /*#__PURE__*/_jsxs("div", {
          style: t11,
          children: [t12, /*#__PURE__*/_jsxs("div", {
            style: t13,
            children: [t14, " \xB7 Avg ", t15.r]
          })]
        })]
      })
    });
    $[18] = t14;
    $[19] = t15.r;
    $[20] = t16;
  } else {
    t16 = $[20];
  }
  var t17;
  var t18;
  var t19;
  if ($[21] === Symbol["for"]("react.memo_cache_sentinel")) {
    t17 = {
      display: "flex",
      gap: 4,
      marginBottom: 20,
      borderBottom: "0.5px solid var(--color-border-tertiary)"
    };
    t18 = {
      key: "portfolio",
      label: "Portfolio overview"
    };
    t19 = {
      key: "review",
      label: "Credit review"
    };
    $[21] = t17;
    $[22] = t18;
    $[23] = t19;
  } else {
    t17 = $[21];
    t18 = $[22];
    t19 = $[23];
  }
  var t20 = "Surveillance" + (alertCount > 0 ? " (" + alertCount + ")" : "");
  var t21;
  if ($[24] !== t20) {
    t21 = [t18, t19, {
      key: "surveillance",
      label: t20
    }];
    $[24] = t20;
    $[25] = t21;
  } else {
    t21 = $[25];
  }
  var t22;
  if ($[26] !== t21 || $[27] !== view) {
    t22 = /*#__PURE__*/_jsx("div", {
      style: t17,
      children: t21.map(function (tab) {
        return /*#__PURE__*/_jsx("button", {
          onClick: function onClick() {
            return setView(tab.key);
          },
          style: {
            padding: "8px 18px",
            fontSize: 13,
            border: "none",
            borderBottom: view === tab.key ? "2px solid #1D9E75" : "2px solid transparent",
            background: "transparent",
            cursor: "pointer",
            color: view === tab.key ? "#1D9E75" : "var(--color-text-secondary)",
            fontWeight: view === tab.key ? 500 : 400,
            marginBottom: -1
          },
          children: tab.label
        }, tab.key);
      })
    });
    $[26] = t21;
    $[27] = view;
    $[28] = t22;
  } else {
    t22 = $[28];
  }
  var t23;
  if ($[29] !== custom || $[30] !== deterministicReviews || $[31] !== portfolio || $[32] !== view) {
    t23 = view === "portfolio" && /*#__PURE__*/_jsx(PortfolioView, {
      portfolio: portfolio,
      reviews: deterministicReviews,
      usingCustom: custom,
      onStartReview: startReview,
      onUpload: function onUpload() {
        return setShowUpload(true);
      },
      onReset: handleReset,
      onNewReview: function onNewReview() {
        setLoan(null);
        setResult(null);
        setView("review");
      }
    });
    $[29] = custom;
    $[30] = deterministicReviews;
    $[31] = portfolio;
    $[32] = view;
    $[33] = t23;
  } else {
    t23 = $[33];
  }
  var t24;
  if ($[34] !== activeAgent || $[35] !== agentLogs || $[36] !== loan || $[37] !== result || $[38] !== reviewing || $[39] !== section || $[40] !== streamText || $[41] !== view) {
    t24 = view === "review" && /*#__PURE__*/_jsx(ReviewView, {
      loan: loan,
      reviewing: reviewing,
      activeAgent: activeAgent,
      agentLogs: agentLogs,
      streamText: streamText,
      result: result,
      section: section,
      onSection: setSection,
      onBack: function onBack() {
        return setView("portfolio");
      }
    });
    $[34] = activeAgent;
    $[35] = agentLogs;
    $[36] = loan;
    $[37] = result;
    $[38] = reviewing;
    $[39] = section;
    $[40] = streamText;
    $[41] = view;
    $[42] = t24;
  } else {
    t24 = $[42];
  }
  var t25;
  if ($[43] !== deterministicReviews || $[44] !== portfolio || $[45] !== view) {
    t25 = view === "surveillance" && /*#__PURE__*/_jsx(SurveillanceView, {
      portfolio: portfolio,
      reviews: deterministicReviews,
      onStartReview: startReview
    });
    $[43] = deterministicReviews;
    $[44] = portfolio;
    $[45] = view;
    $[46] = t25;
  } else {
    t25 = $[46];
  }
  var t26;
  if ($[47] !== t16 || $[48] !== t22 || $[49] !== t23 || $[50] !== t24 || $[51] !== t25 || $[52] !== t7) {
    t26 = /*#__PURE__*/_jsxs("div", {
      style: t6,
      children: [t7, t16, t22, t23, t24, t25]
    });
    $[47] = t16;
    $[48] = t22;
    $[49] = t23;
    $[50] = t24;
    $[51] = t25;
    $[52] = t7;
    $[53] = t26;
  } else {
    t26 = $[53];
  }
  return t26;
}
function _temp35(s, r_3) {
  return s + (r_3.reasoning.num || 10);
}
function _temp34(prev_3) {
  return [].concat(_toConsumableArray(prev_3), ["Explainability & Report complete"]);
}
function _temp33(r_2) {
  return setTimeout(r_2, 300);
}
function _temp32(prev_2) {
  return [].concat(_toConsumableArray(prev_2), ["Reviewer Consistency Detection complete"]);
}
function _temp31(r_1) {
  return setTimeout(r_1, 400);
}
function _temp30(x) {
  return !x.includes("calling");
}
function _temp29(prev_0) {
  return [].concat(_toConsumableArray(prev_0), ["AI Reasoning Agent \u2014 calling LLM\u2026"]);
}
function _temp28(prev) {
  return [].concat(_toConsumableArray(prev), ["Compliance & Verification complete"]);
}
function _temp27(r_0) {
  return setTimeout(r_0, 500);
}
function _temp26(r) {
  return setTimeout(r, 400);
}
function _temp25(l) {
  var intake = agentIntake(l);
  var compliance = agentCompliance(intake, l);
  var reasoning = deterministicReasoning(intake, compliance);
  var consist = agentConsistency(reasoning.num, l);
  return {
    intake: intake,
    compliance: compliance,
    reasoning: reasoning,
    consist: consist,
    loan: l
  };
}