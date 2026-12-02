/*
 * Trackproof — scoring sample
 * Copyright 2026 Nic Fabian. Licensed under the PolyForm Noncommercial License 1.0.0 (see LICENSE.md).
 *
 * The methods Trackproof uses to turn a project into a skill radar and a CV bullet:
 *   - effort (time) and contribution (impact) are rated separately
 *   - contribution is a fixed pool of 100 points per rater; complete views are averaged
 *   - "enabling" verbs (coordination-type work) get a x1.25 weight, then shares re-balance to 100
 *   - a verb marked "Incidental" in the contribution check never leads the CV bullet
 *
 * Plain browser script: attaches window.Trackproof.scoring. No dependencies.
 */
(function (root) {
  'use strict';

  var MAX_VERBS = 5;
  var ENABLING_WEIGHT = 1.25;

  function sum(obj) {
    return Object.keys(obj || {}).reduce(function (t, k) { return t + (+obj[k] || 0); }, 0);
  }

  function cap(word) { return word.charAt(0).toUpperCase() + word.slice(1); }

  /** Effort ratings (0-5) turned into shares of 100. */
  function effortShare(project) {
    var total = project.verbs.reduce(function (t, v) { return t + (project.effort[v] || 0); }, 0);
    var out = {};
    project.verbs.forEach(function (v) { out[v] = total ? (project.effort[v] || 0) * 100 / total : 0; });
    return out;
  }

  /**
   * Contribution shares of 100.
   * Averages every rater whose split adds up to exactly 100, applies enabling credit, re-balances.
   * @param {object} project
   * @param {Set<string>} [enablingVerbs]
   */
  function contribution(project, enablingVerbs) {
    var views = Object.keys(project.alloc || {})
      .map(function (r) { return project.alloc[r]; })
      .filter(function (a) { return sum(a) === 100; });
    var out = {};
    project.verbs.forEach(function (v) { out[v] = 0; });
    if (!views.length) return out;
    project.verbs.forEach(function (v) {
      var x = views.reduce(function (t, a) { return t + (+a[v] || 0); }, 0) / views.length;
      if (project.enabling !== false && enablingVerbs && enablingVerbs.has(v)) x *= ENABLING_WEIGHT;
      out[v] = x;
    });
    var total = sum(out) || 1;
    project.verbs.forEach(function (v) { out[v] = out[v] * 100 / total; });
    return out;
  }

  /** Verbs sorted by contribution, with their contribution-check verdict. */
  function ranked(project, enablingVerbs) {
    var c = contribution(project, enablingVerbs);
    return project.verbs
      .map(function (v) { return { verb: v, share: c[v], need: ((project.checks || {})[v] || {}).need }; })
      .sort(function (a, b) { return b.share - a.share; });
  }

  /** "Top verb and second verb" + key result. Incidental verbs are skipped. */
  function cvBullet(project, enablingVerbs) {
    var r = ranked(project, enablingVerbs).filter(function (x) { return x.share > 0 && x.need !== 'Incidental'; });
    var result = String(project.result || '').trim().replace(/\.$/, '');
    if (!r.length || !result) return '';
    var lead = r.length > 1 ? cap(r[0].verb) + ' and ' + r[1].verb : cap(r[0].verb);
    return lead + ' ' + result + '.';
  }

  /**
   * Narrow a candidate list (already in priority order) to five verbs:
   * one per skill family first, so the five cover different competencies, then fill in order.
   * @param {string[]} candidates
   * @param {Object<string,string>} familyOf  verb -> skill family
   */
  function pickFive(candidates, familyOf) {
    var out = [], seen = {};
    candidates.forEach(function (v) {
      var f = familyOf[v] || 'Other';
      if (out.length < MAX_VERBS && !seen[f]) { out.push(v); seen[f] = true; }
    });
    candidates.forEach(function (v) {
      if (out.length < MAX_VERBS && out.indexOf(v) < 0) out.push(v);
    });
    return out;
  }

  root.Trackproof = root.Trackproof || {};
  root.Trackproof.scoring = {
    MAX_VERBS: MAX_VERBS,
    effortShare: effortShare,
    contribution: contribution,
    ranked: ranked,
    cvBullet: cvBullet,
    pickFive: pickFive
  };
})(typeof window !== 'undefined' ? window : globalThis);
