/*
 * Trackproof — radar chart sample
 * Copyright 2026 Nic Fabian. Licensed under the PolyForm Noncommercial License 1.0.0 (see LICENSE.md).
 *
 * Draws a radar chart as an SVG string. No dependencies.
 * Plain browser script: attaches window.Trackproof.radar.
 */
(function (root) {
  'use strict';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function cap(word) { return word.charAt(0).toUpperCase() + word.slice(1); }

  /**
   * @param {string[]} axes                 labels, one per spoke (3 or more)
   * @param {{values:Object<string,number>, color:string, dashed?:boolean}[]} series
   * @param {{size?:number, fontSize?:number, grid?:string, label?:string}} [opts]
   * @returns {string} an <svg> element as a string
   */
  function radarSVG(axes, series, opts) {
    opts = opts || {};
    var size = opts.size || 420, fs = opts.fontSize || 13;
    var grid = opts.grid || '#e2ddd6', labelColor = opts.label || '#5f5a54';
    var n = axes.length, cx = size / 2, cy = size / 2, R = size / 2 - fs * 5.5;
    if (n < 3) return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '"></svg>';

    var max = 0;
    series.forEach(function (s) { axes.forEach(function (a) { max = Math.max(max, s.values[a] || 0); }); });
    max = Math.max(20, Math.ceil(max / 10) * 10);

    function ang(i) { return -Math.PI / 2 + i * 2 * Math.PI / n; }
    function pt(i, r) { return [cx + Math.cos(ang(i)) * r, cy + Math.sin(ang(i)) * r]; }

    var g = '';
    for (var k = 1; k <= 4; k++) {
      g += '<polygon points="' + axes.map(function (_, i) { return pt(i, R * k / 4).join(','); }).join(' ') +
        '" fill="none" stroke="' + grid + '"/>';
    }
    axes.forEach(function (a, i) {
      var e = pt(i, R), l = pt(i, R + fs), c = Math.cos(ang(i));
      var anchor = Math.abs(c) < 0.2 ? 'middle' : c > 0 ? 'start' : 'end';
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="' + grid + '"/>';
      g += '<text x="' + l[0] + '" y="' + l[1] + '" text-anchor="' + anchor + '" dominant-baseline="middle" font-size="' +
        fs + '" fill="' + labelColor + '">' + esc(cap(a)) + '</text>';
    });
    series.forEach(function (s) {
      var pts = axes.map(function (a, i) { return pt(i, R * (s.values[a] || 0) / max).join(','); }).join(' ');
      g += '<polygon points="' + pts + '" fill="' + (s.dashed ? 'none' : s.color) + '" fill-opacity="0.14" stroke="' +
        s.color + '" stroke-width="2" stroke-linejoin="round"' + (s.dashed ? ' stroke-dasharray="5 4"' : '') + '/>';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size +
      '" font-family="Helvetica, Arial, sans-serif" role="img" aria-label="Skill radar">' + g + '</svg>';
  }

  root.Trackproof = root.Trackproof || {};
  root.Trackproof.radar = radarSVG;
})(typeof window !== 'undefined' ? window : globalThis);
