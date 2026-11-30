/*
  Shared behavior for the concept demos: navigation, charts, and the
  interactive pieces on each page. Plain JavaScript, no libraries.
  All figures come from js/data.js, which holds invented example data only.
*/
(function () {
  'use strict';

  var D = window.FSDemo;
  var doc = document;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---------- Small helpers ---------- */

  function $(sel, ctx) {
    return (ctx || doc).querySelector(sel);
  }

  function $all(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }

  function h(tag, attrs, children) {
    var node = doc.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      var val = attrs[key];
      if (val === null || val === undefined || val === false) return;
      if (key === 'text') node.textContent = val;
      else if (key === 'class') node.className = val;
      else node.setAttribute(key, val === true ? '' : val);
    });
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      node.appendChild(typeof child === 'string' ? doc.createTextNode(child) : child);
    });
    return node;
  }

  function s(tag, attrs) {
    var node = doc.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function setText(sel, text) {
    var node = typeof sel === 'string' ? $(sel) : sel;
    if (node) node.textContent = text;
  }

  function setDirection(node, value) {
    node.classList.remove('up', 'down', 'flat');
    node.classList.add(D.fmt.direction(value));
  }

  function plural(n, word) {
    return n + ' ' + word + (n === 1 ? '' : 's');
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ---------- Navigation ---------- */

  function initNav() {
    var btn = $('.nav-toggle');
    var nav = $('#site-nav');
    if (!btn || !nav) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }

    btn.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  /* ---------- Clipboard ---------- */

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var area = doc.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.setAttribute('aria-hidden', 'true');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      doc.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      var ok = false;
      try {
        ok = doc.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      doc.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error('Copy command was blocked'));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  /* ---------- Charts ---------- */

  function niceTicks(min, max, target) {
    var span = max - min || 1;
    var raw = span / target;
    var step = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var ratio = raw / step;
    if (ratio >= 7.5) step *= 10;
    else if (ratio >= 3.5) step *= 5;
    else if (ratio >= 1.5) step *= 2;
    var ticks = [];
    for (var v = Math.ceil(min / step) * step; v <= max + step * 1e-6; v += step) {
      ticks.push(Math.round(v / step) * step);
    }
    return ticks;
  }

  function pathFor(values, x, y) {
    return values.map(function (v, i) {
      return (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ' ' + y(v).toFixed(1);
    }).join(' ');
  }

  /*
    Draws a responsive SVG line chart inside `host`. `getCfg` returns:
    { lines: [{ values, muted }], markers, selected, base, area, tip(i), onPick(i), label }
    The last line in `lines` is the primary one.
  */
  function lineChart(host, getCfg) {
    var tip = h('div', { class: 'chart-tip', hidden: true, role: 'presentation' });
    var lastWidth = 0;

    function render() {
      var cfg = getCfg();
      var width = Math.floor(host.clientWidth);
      if (!width) return;
      lastWidth = width;

      var height = width < 480 ? 240 : width < 760 ? 290 : 340;
      var m = { t: 16, r: 16, b: 32, l: 54 };
      var plotW = width - m.l - m.r;
      var plotH = height - m.t - m.b;
      var primary = cfg.lines[cfg.lines.length - 1];
      var count = primary.values.length;

      var all = [];
      cfg.lines.forEach(function (line) { all = all.concat(line.values); });
      var lo = Math.min.apply(null, all);
      var hi = Math.max.apply(null, all);
      var pad = Math.max((hi - lo) * 0.14, 3);
      lo -= pad;
      hi += pad;

      function x(i) { return m.l + plotW * (i / (count - 1)); }
      function y(v) { return m.t + plotH * (1 - (v - lo) / (hi - lo)); }

      var svg = s('svg', {
        width: width,
        height: height,
        viewBox: '0 0 ' + width + ' ' + height,
        role: 'img',
        'aria-label': cfg.label || 'Example index chart'
      });

      niceTicks(lo, hi, width < 480 ? 4 : 5).forEach(function (tick) {
        svg.appendChild(s('line', { class: 'c-grid', x1: m.l, x2: width - m.r, y1: y(tick), y2: y(tick) }));
        var label = s('text', { x: m.l - 10, y: y(tick) + 4, 'text-anchor': 'end' });
        label.textContent = Math.round(tick).toLocaleString('en-US');
        svg.appendChild(label);
      });

      if (cfg.base !== undefined && cfg.base > lo && cfg.base < hi) {
        svg.appendChild(s('line', { class: 'c-base', x1: m.l, x2: width - m.r, y1: y(cfg.base), y2: y(cfg.base) }));
        var baseLabel = s('text', { class: 'c-base-label', x: width - m.r, y: y(cfg.base) - 6, 'text-anchor': 'end' });
        baseLabel.textContent = 'Example base ' + cfg.base.toLocaleString('en-US');
        svg.appendChild(baseLabel);
      }

      var perSession = plotW / (count - 1);
      var step = [2, 4, 5, 10].filter(function (n) { return n * perSession >= 46; })[0] || 10;
      if (count - 1 > 24 && step === 4) step = 5;
      for (var i = 0; i < count; i += step) {
        var xl = s('text', { x: x(i), y: height - 10, 'text-anchor': i === 0 ? 'start' : 'middle' });
        xl.textContent = i === 0 ? 'Start' : 'S' + i;
        svg.appendChild(xl);
      }

      if (cfg.area) {
        var floor = m.t + plotH;
        svg.appendChild(s('path', {
          class: 'c-area',
          d: pathFor(primary.values, x, y) + ' L' + x(count - 1).toFixed(1) + ' ' + floor + ' L' + x(0).toFixed(1) + ' ' + floor + ' Z'
        }));
      }

      cfg.lines.forEach(function (line) {
        svg.appendChild(s('path', { class: 'c-line' + (line.muted ? ' is-muted' : ''), d: pathFor(line.values, x, y) }));
      });

      var markerAt = {};
      (cfg.markers || []).forEach(function (mk) {
        markerAt[mk.i] = mk;
        var cx = x(mk.i);
        var cy = y(primary.values[mk.i]);
        if (cfg.selected === mk.i) {
          svg.appendChild(s('circle', { class: 'c-select', cx: cx, cy: cy, r: 10.5 }));
        } else if (mk.flag) {
          svg.appendChild(s('circle', { class: 'c-ring', cx: cx, cy: cy, r: 8.5 }));
        }
        svg.appendChild(s('circle', {
          class: 'c-dot ' + (mk.up ? 'is-up' : 'is-down') + ' ' + (mk.win ? 'is-win' : 'is-loss'),
          cx: cx,
          cy: cy,
          r: 4.5
        }));
      });

      var guide = s('line', { class: 'c-guide', y1: m.t, y2: m.t + plotH, x1: 0, x2: 0, visibility: 'hidden' });
      var focus = s('circle', { class: 'c-focus', r: 4, cx: 0, cy: 0, visibility: 'hidden' });
      svg.appendChild(guide);
      svg.appendChild(focus);

      function indexFromEvent(event) {
        var rect = svg.getBoundingClientRect();
        var px = event.clientX - rect.left;
        var idx = Math.round(((px - m.l) / plotW) * (count - 1));
        return Math.min(count - 1, Math.max(0, idx));
      }

      function hideTip() {
        tip.hidden = true;
        guide.setAttribute('visibility', 'hidden');
        focus.setAttribute('visibility', 'hidden');
      }

      svg.addEventListener('pointermove', function (event) {
        if (!cfg.tip) return;
        var idx = indexFromEvent(event);
        var cx = x(idx);
        var cy = y(primary.values[idx]);
        guide.setAttribute('x1', cx);
        guide.setAttribute('x2', cx);
        guide.setAttribute('visibility', 'visible');
        focus.setAttribute('cx', cx);
        focus.setAttribute('cy', cy);
        focus.setAttribute('visibility', markerAt[idx] ? 'hidden' : 'visible');

        var content = cfg.tip(idx);
        clear(tip);
        tip.appendChild(h('strong', { text: content.title }));
        content.lines.forEach(function (line) {
          tip.appendChild(h('div', { text: line }));
        });
        tip.hidden = false;
        tip.style.left = Math.min(width - 96, Math.max(96, cx)) + 'px';
        tip.style.top = Math.max(cy, 78) + 'px';
      });

      svg.addEventListener('pointerleave', hideTip);

      svg.addEventListener('click', function (event) {
        if (!cfg.onPick) return;
        var idx = indexFromEvent(event);
        if (markerAt[idx]) cfg.onPick(idx);
      });

      clear(host);
      tip.hidden = true;
      host.appendChild(svg);
      host.appendChild(tip);
    }

    render();

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        var width = Math.floor(host.clientWidth);
        if (width && width !== lastWidth) render();
      }).observe(host);
    } else {
      window.addEventListener('resize', render);
    }

    return { render: render };
  }

  function sparkline(host, values, withArea) {
    var w = 100;
    var hgt = 30;
    var lo = Math.min.apply(null, values);
    var hi = Math.max.apply(null, values);
    var span = hi - lo || 1;
    function x(i) { return (i / (values.length - 1)) * w; }
    function y(v) { return 2 + (hgt - 4) * (1 - (v - lo) / span); }
    var svg = s('svg', { viewBox: '0 0 ' + w + ' ' + hgt, preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' });
    var d = pathFor(values, x, y);
    if (withArea) {
      svg.appendChild(s('path', { class: 'spark-area', d: d + ' L' + w + ' ' + hgt + ' L0 ' + hgt + ' Z' }));
    }
    svg.appendChild(s('path', { class: 'spark-line', d: d }));
    clear(host);
    host.appendChild(svg);
  }

  /* ---------- Game explanations ---------- */

  function finalScore(game) {
    return Math.max(game.pts, game.oppPts) + '-' + Math.min(game.pts, game.oppPts);
  }

  function resultShort(game) {
    return (game.win ? 'W ' : 'L ') + D.fmt.score(game);
  }

  function driverDetail(driver, game) {
    var M = D.MODEL;
    switch (driver.key) {
      case 'result':
        return (game.win ? 'Won ' : 'Lost ') + D.fmt.score(game);
      case 'margin':
        return (game.margin > 0 ? '+' : '') + game.margin + ' points' + (Math.abs(game.margin) > M.marginCap ? ', capped at ' + M.marginCap : '');
      case 'shooting':
        return D.fmt.fixed1(game.efg) + '% vs ' + D.fmt.fixed1(M.shootingBaseline) + '% baseline';
      case 'turnovers':
        return game.turnovers + ' vs baseline of ' + M.turnoverBaseline;
      case 'rebounds':
        return game.rebMargin === 0 ? 'Even on the boards' : (game.rebMargin > 0 ? '+' : '') + game.rebMargin + ' rebound margin';
      default:
        return '';
    }
  }

  function driverSentence(driver, game) {
    var M = D.MODEL;
    var effect = (driver.value >= 0 ? ' added ' : ' took away ') + D.fmt.level(Math.abs(driver.value)) + '.';
    switch (driver.key) {
      case 'result':
        return (game.win ? 'The win' : 'The loss') + effect;
      case 'margin':
        return 'The ' + Math.abs(game.margin) + '-point ' + (game.win ? 'margin' : 'deficit') + effect;
      case 'shooting':
        return 'Shooting at ' + D.fmt.fixed1(game.efg) + '%, against a ' + D.fmt.fixed1(M.shootingBaseline) + '% example baseline,' + effect;
      case 'turnovers':
        return 'Committing ' + plural(game.turnovers, 'turnover') + ', against an example baseline of ' + M.turnoverBaseline + ',' + effect;
      case 'rebounds':
        return 'A ' + Math.abs(game.rebMargin) + '-rebound ' + (driver.value >= 0 ? 'edge' : 'deficit') + effect;
      default:
        return '';
    }
  }

  /* Returns short paragraphs: { lead, text }. The lead is shown in bold. */
  function explainGame(league, game) {
    var fmt = D.fmt;
    var team = league.byId[game.teamId];
    var opp = league.byId[game.oppId];
    var ups = game.drivers.filter(function (d) { return d.value > 0; }).sort(function (a, b) { return b.value - a.value; });
    var downs = game.drivers.filter(function (d) { return d.value < 0; }).sort(function (a, b) { return a.value - b.value; });
    var out = [];

    function sentences(list) {
      return list.map(function (d) { return driverSentence(d, game); }).join(' ');
    }

    var moved = game.change === 0
      ? 'The example index did not move.'
      : 'The example index ' + (game.change > 0 ? 'rose ' : 'fell ') + fmt.level(Math.abs(game.change)) +
        ' points (' + fmt.pct(game.pct) + ') to ' + fmt.level(game.after) + '.';

    out.push({
      text: team.city + (game.win ? ' beat ' : ' lost to ') + opp.city + ' ' + finalScore(game) +
        (game.home ? ' at home' : ' on the road') + ' in example session ' + game.session + '. ' + moved
    });

    if (game.win && game.change < 0) {
      out.push({ text: 'A win, and the index still fell. The result counted. The rest of the box score counted for more.' });
    } else if (!game.win && game.change > 0) {
      out.push({ text: 'A loss, and the index still rose. The result counted against it. The rest of the box score counted for more.' });
    }

    var helped = { lead: 'What helped.', text: ups.length ? sentences(ups) : 'Nothing in this example model.' };
    var hurt = { lead: 'What hurt.', text: downs.length ? sentences(downs) : 'Nothing in this example model.' };
    if (game.change >= 0) out.push(helped, hurt);
    else out.push(hurt, helped);

    if (game.diverges) {
      out.push({ text: 'That is the difference between a performance index and a moneyline. A moneyline only asks who won. This index also asks how the team played.' });
    }

    return out;
  }

  function renderDrivers(host, game) {
    var fmt = D.fmt;
    var scale = Math.max.apply(null, game.drivers.map(function (d) { return Math.abs(d.value); }).concat([Math.abs(game.change), 1]));
    clear(host);

    function row(label, detail, value, isTotal) {
      var bar = h('span', { class: 'driver-bar ' + (value >= 0 ? 'is-up' : 'is-down') });
      bar.style.width = (Math.abs(value) / scale) * 50 + '%';
      bar.hidden = value === 0;
      var val = h('div', { class: 'driver-val', text: fmt.points(value) });
      setDirection(val, value);
      host.appendChild(h('div', { class: 'driver' + (isTotal ? ' is-total' : '') }, [
        h('div', { class: 'driver-label' }, [h('strong', { text: label }), h('span', { text: detail })]),
        h('div', { class: 'driver-track', 'aria-hidden': 'true' }, [bar]),
        val
      ]));
    }

    game.drivers.forEach(function (d) {
      row(d.label, driverDetail(d, game), d.value, false);
    });
    row('Net index move', fmt.pct(game.pct) + ' on ' + fmt.level(game.before), game.change, true);
  }

  function divergenceLabel(game) {
    if (!game.diverges) return '';
    return game.win ? 'Won, index fell' : 'Lost, index rose';
  }

  function renderBreakdown(ids, league, game) {
    var fmt = D.fmt;
    var team = league.byId[game.teamId];
    var opp = league.byId[game.oppId];
    setText(ids.title, 'Session ' + game.session + ': ' + team.city + ' ' + game.pts + ', ' + opp.city + ' ' + game.oppPts);

    var flag = $(ids.flag);
    flag.textContent = divergenceLabel(game);
    flag.hidden = !game.diverges;

    var move = $(ids.move);
    move.textContent = 'Index move ' + fmt.points(game.change) + ' pts (' + fmt.pct(game.pct) + ')';
    setDirection(move, game.change);

    var box = $(ids.explain);
    clear(box);
    explainGame(league, game).forEach(function (para) {
      box.appendChild(h('p', {}, [para.lead ? h('strong', { text: para.lead + ' ' }) : null, para.text]));
    });

    renderDrivers($(ids.drivers), game);
  }

  function chartTip(league, team) {
    var fmt = D.fmt;
    var bySession = {};
    team.games.forEach(function (g) { bySession[g.session] = g; });
    return function (i) {
      var game = bySession[i];
      var lines = ['Level ' + fmt.level(team.levels[i])];
      if (game) {
        lines.push(resultShort(game) + (game.home ? ' vs ' : ' at ') + game.oppId);
        lines.push('Index ' + fmt.points(game.change) + ' (' + fmt.pct(game.pct) + ')');
      } else if (i > 0) {
        lines.push('No game. Level unchanged.');
      }
      return { title: i === 0 ? 'Starting level' : 'Example session ' + i, lines: lines };
    };
  }

  function markersFor(team) {
    return team.games.map(function (g) {
      return { i: g.session, win: g.win, up: g.change >= 0, flag: g.diverges };
    });
  }

  /* ---------- Widget (used on Home and Partners) ---------- */

  function renderWidget(host, team, theme) {
    var fmt = D.fmt;
    var game = team.lastGame;
    host.className = 'iw' + (theme === 'dark' ? ' is-dark' : '');
    clear(host);

    var change = h('div', { class: 'iw-change', text: fmt.points(game.change) + ' (' + fmt.pct(game.pct) + ') last game' });
    setDirection(change, game.change);
    var spark = h('div', { class: 'iw-spark' });
    setDirection(spark, team.windowChange);

    host.appendChild(h('div', { class: 'iw-top' }, [
      h('div', {}, [
        h('div', { class: 'iw-team', text: team.full }),
        h('div', { class: 'iw-kind', text: 'Team performance index' })
      ]),
      h('span', { class: 'tag tag-example', text: 'Example' })
    ]));
    host.appendChild(h('div', { class: 'iw-level', text: fmt.level(team.level) }));
    host.appendChild(change);
    host.appendChild(spark);
    host.appendChild(h('div', { class: 'iw-foot', text: 'A performance index. Not a bet on tonight\'s game. Example data.' }));
    sparkline(spark, team.levels, true);
  }

  /* ---------- Checklists ---------- */

  function initChecklists() {
    $all('[data-checklist]').forEach(function (box) {
      var inputs = $all('input[type="checkbox"]', box);
      var out = $('[data-check-count]', box);
      function update() {
        var done = inputs.filter(function (input) { return input.checked; }).length;
        if (out) out.textContent = done + ' of ' + inputs.length + ' done';
      }
      inputs.forEach(function (input) { input.addEventListener('change', update); });
      update();
    });
  }

  /* ---------- Home ---------- */

  function initHome() {
    var fmt = D.fmt;
    var league = D.nba;
    var team = league.byId.CHI;
    var game = team.lastGame;
    var panel = $('#hero-panel');
    if (!panel) return;

    setText('#hp-team', team.full);
    setText('#hp-level', fmt.level(team.level));
    var change = $('#hp-change');
    change.textContent = fmt.points(game.change) + ' pts (' + fmt.pct(game.pct) + ') after a ' + finalScore(game) + (game.win ? ' win' : ' loss');
    setDirection(change, game.change);
    sparkline($('#hp-spark'), team.levels, true);

    var list = $('#hp-movers');
    clear(list);
    var movers = league.movers(league.sessions);
    [movers[0], movers[1], movers[movers.length - 1]].forEach(function (line) {
      var pct = h('span', { class: 'num', text: fmt.pct(line.pct) });
      setDirection(pct, line.change);
      list.appendChild(h('li', {}, [h('span', { text: league.byId[line.teamId].full }), pct]));
    });
  }

  /* ---------- Index Explainer Desk ---------- */

  function initExplainer() {
    var fmt = D.fmt;
    var league = D.nba;
    var select = $('#team-select');
    var chartHost = $('#desk-chart');
    if (!select || !chartHost) return;

    [['East', 'Eastern Conference'], ['West', 'Western Conference']].forEach(function (pair) {
      var group = h('optgroup', { label: pair[1] });
      league.teams
        .filter(function (t) { return t.group === pair[0]; })
        .sort(function (a, b) { return a.full.localeCompare(b.full); })
        .forEach(function (t) { group.appendChild(h('option', { value: t.id, text: t.full })); });
      select.appendChild(group);
    });

    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (err) {
      params = null;
    }
    var wantedTeam = params && params.get('team');
    var wantedSession = params && parseInt(params.get('session'), 10);

    var state = { team: league.byId[wantedTeam] || league.byId.CHI, game: null };

    function gameAt(team, session) {
      return team.games.filter(function (g) { return g.session === session; })[0] || null;
    }

    state.game = gameAt(state.team, wantedSession) || state.team.lastGame;

    var chart = lineChart(chartHost, function () {
      var team = state.team;
      return {
        lines: [{ values: team.levels }],
        area: true,
        base: D.MODEL.base,
        markers: markersFor(team),
        selected: state.game ? state.game.session : null,
        tip: chartTip(league, team),
        onPick: function (session) {
          var game = gameAt(state.team, session);
          if (game) pickGame(game);
        },
        label: team.full + ' example index over ' + league.sessions + ' example sessions. Starts at ' +
          fmt.level(team.start) + ' and ends at ' + fmt.level(team.level) + '.'
      };
    });

    function renderSummary() {
      var team = state.team;
      var last = team.lastGame;
      setText('#desk-team', team.full);
      setText('#desk-level', fmt.level(team.level));
      setText('#desk-level-sub', 'After example session ' + league.sessions + ' of ' + league.sessions);

      var lastNode = $('#desk-last');
      lastNode.textContent = fmt.points(last.change);
      setDirection(lastNode, last.change);
      setText('#desk-last-sub', fmt.pct(last.pct) + ', session ' + last.session + ', ' + resultShort(last));

      var windowNode = $('#desk-window');
      windowNode.textContent = fmt.points(team.windowChange);
      setDirection(windowNode, team.windowChange);
      setText('#desk-window-sub', fmt.pct(team.windowPct) + ' from ' + fmt.level(team.start));

      setText('#desk-record', team.wins + '-' + team.losses);
      setText('#desk-record-sub', plural(team.games.length, 'example game'));
      setText('#desk-chart-title', team.full + ', example index over ' + league.sessions + ' sessions');
    }

    function renderGames() {
      var host = $('#desk-games');
      clear(host);
      state.team.games.slice(-6).reverse().forEach(function (game) {
        var move = h('span', { class: 'game-move', text: fmt.points(game.change) });
        setDirection(move, game.change);
        var btn = h('button', {
          type: 'button',
          class: 'game-btn',
          'aria-pressed': String(state.game === game)
        }, [
          h('span', { class: 'game-sess', text: 'S' + game.session }),
          h('span', { class: 'game-main' }, [
            h('strong', { text: resultShort(game) + (game.home ? ' vs ' : ' at ') + league.byId[game.oppId].city }),
            h('span', { class: 'game-sub', text: game.diverges ? divergenceLabel(game) : (game.win ? 'Win' : 'Loss') + ', index ' + (game.change >= 0 ? 'up' : 'down') })
          ]),
          move
        ]);
        btn.addEventListener('click', function () { pickGame(game); });
        host.appendChild(h('li', {}, [btn]));
      });
    }

    function renderFutures() {
      var team = state.team;
      var std = D.CONTRACT.standard.multiplier;
      var micro = D.CONTRACT.micro.multiplier;
      setText('#fx-team', team.full);
      setText('#fx-level', fmt.level(team.level));
      setText('#fx-std', fmt.usd(team.level * std));
      setText('#fx-std-sub', fmt.level(team.level) + ' × $10');
      setText('#fx-micro', fmt.usd(team.level * micro));
      setText('#fx-micro-sub', fmt.level(team.level) + ' × $0.10');
    }

    function syncUrl() {
      try {
        window.history.replaceState(null, '', '?team=' + state.team.id + '&session=' + state.game.session);
      } catch (err) {
        /* Some browsers block history changes on file URLs. The page works without it. */
      }
    }

    function renderGame() {
      renderBreakdown({
        title: '#desk-breakdown-title',
        flag: '#desk-flag',
        move: '#desk-move',
        explain: '#desk-explain',
        drivers: '#desk-drivers'
      }, league, state.game);
    }

    function pickGame(game) {
      state.game = game;
      renderGames();
      renderGame();
      chart.render();
      syncUrl();
    }

    function setTeam(id, session) {
      var team = league.byId[id];
      if (!team) return;
      state.team = team;
      state.game = gameAt(team, session) || team.lastGame;
      select.value = team.id;
      renderSummary();
      renderGames();
      renderGame();
      renderFutures();
      chart.render();
      syncUrl();
    }

    select.addEventListener('change', function () {
      setTeam(select.value);
    });

    var winsThatFell = league.divergences().filter(function (g) { return g.win; });
    var cursor = -1;
    var cycleBtn = $('#show-divergence');
    if (cycleBtn) {
      cycleBtn.addEventListener('click', function () {
        cursor = (cursor + 1) % winsThatFell.length;
        var game = winsThatFell[cursor];
        if (state.game === game && winsThatFell.length > 1) {
          cursor = (cursor + 1) % winsThatFell.length;
          game = winsThatFell[cursor];
        }
        setTeam(game.teamId, game.session);
      });
    }

    var board = $('#board-body');
    if (board) {
      league.divergences().slice(0, 8).forEach(function (game) {
        var team = league.byId[game.teamId];
        var against = game.drivers
          .filter(function (d) { return game.win ? d.value < 0 : d.value > 0; })
          .sort(function (a, b) { return Math.abs(b.value) - Math.abs(a.value); })
          .slice(0, 2)
          .map(function (d) { return d.label + ' ' + fmt.points(d.value); })
          .join(', ');
        var move = h('td', { class: 'num', text: fmt.points(game.change) });
        setDirection(move, game.change);
        var open = h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Open' });
        open.setAttribute('aria-label', 'Open ' + team.full + ', session ' + game.session + ', on the desk');
        open.addEventListener('click', function () {
          setTeam(game.teamId, game.session);
          var desk = $('#desk');
          if (desk) desk.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
          select.focus({ preventScroll: true });
        });
        board.appendChild(h('tr', {}, [
          h('td', { class: 'mono', text: 'S' + game.session }),
          h('th', { scope: 'row', text: team.full }),
          h('td', { text: (game.win ? 'Won ' : 'Lost ') + fmt.score(game) + (game.home ? ' vs ' : ' at ') + game.oppId }),
          move,
          h('td', { text: against }),
          h('td', { class: 'right' }, [open])
        ]));
      });
    }

    setTeam(state.team.id, state.game.session);
  }

  /* ---------- Movers ---------- */

  function initMovers() {
    var fmt = D.fmt;
    var league = D.nba;
    var select = $('#session-select');
    var includeBox = $('#include-callout');
    if (!select) return;

    for (var n = league.sessions; n > league.sessions - 5; n--) {
      select.appendChild(h('option', { value: n, text: 'Example session ' + n }));
    }

    var current = '';

    function pickCallout(lines) {
      var wins = lines.filter(function (l) { return l.win && l.change < 0; }).sort(function (a, b) { return a.change - b.change; });
      if (wins.length) return wins[0];
      var losses = lines.filter(function (l) { return !l.win && l.change > 0; }).sort(function (a, b) { return b.change - a.change; });
      return losses[0] || null;
    }

    function calloutSentence(line) {
      var city = league.byId[line.teamId].city;
      var size = fmt.level(Math.abs(line.pct)) + '%';
      return line.win
        ? city + ' won and its index still fell ' + size + '.'
        : city + ' lost and its index still rose ' + size + '.';
    }

    function listRow(line, rank) {
      var team = league.byId[line.teamId];
      var move = h('div', { class: 'mover-move' }, [fmt.pct(line.pct), h('span', { text: fmt.points(line.change) + ' pts' })]);
      setDirection(move, line.change);
      return h('li', {}, [
        h('span', { class: 'mover-rank', text: String(rank) }),
        h('div', { class: 'mover-team' }, [
          h('a', { href: 'explainer.html?team=' + team.id + '&session=' + line.session, text: team.full }),
          h('span', { text: resultShort(line) + (line.home ? ' vs ' : ' at ') + line.oppId + ', level ' + fmt.level(line.after) })
        ]),
        move
      ]);
    }

    function cardRow(line, scale) {
      var fill = h('span', { class: line.change >= 0 ? 'is-up' : 'is-down' });
      fill.style.width = Math.max(6, (Math.abs(line.pct) / scale) * 100) + '%';
      var pct = h('div', { class: 'sc-pct', text: fmt.pct(line.pct) });
      setDirection(pct, line.change);
      return h('div', { class: 'sc-row' }, [
        h('div', { class: 'sc-tick', text: line.teamId }),
        h('div', { class: 'sc-bar' }, [fill]),
        pct
      ]);
    }

    function render() {
      var session = parseInt(select.value, 10);
      var lines = league.movers(session);
      var gainers = lines.filter(function (l) { return l.change > 0; }).slice(0, 3);
      var losers = lines.filter(function (l) { return l.change < 0; }).slice(-3).reverse();
      var callout = pickCallout(lines);
      var withCallout = !!callout && includeBox.checked;

      includeBox.disabled = !callout;
      setText('#callout-hint', callout
        ? 'This session: ' + calloutSentence(callout)
        : 'No game in this session had the score and the index disagree.');

      setText('#movers-session-label', 'Example session ' + session + '. ' + plural(lines.length / 2, 'example game') + '.');

      var gainHost = $('#gainers');
      var loseHost = $('#losers');
      clear(gainHost);
      clear(loseHost);
      gainers.forEach(function (l, i) { gainHost.appendChild(listRow(l, i + 1)); });
      losers.forEach(function (l, i) { loseHost.appendChild(listRow(l, i + 1)); });

      var text = ['NBA team index movers', 'Example session ' + session, '', 'Up'];
      gainers.forEach(function (l) { text.push(l.teamId + ' ' + fmt.pct(l.pct)); });
      text.push('', 'Down');
      losers.forEach(function (l) { text.push(l.teamId + ' ' + fmt.pct(l.pct)); });
      if (withCallout) {
        text.push('', calloutSentence(callout) + ' It tracks performance, not only the final score.');
      }
      text.push('', 'Example data, not real FSPI data.');
      current = text.join('\n');

      setText('#post-body', current);
      setText('#post-count', current.length + ' of 280 characters');

      setText('#sc-session', 'Example session ' + session);
      var scale = Math.max.apply(null, gainers.concat(losers).map(function (l) { return Math.abs(l.pct); }).concat([0.01]));
      var scGain = $('#sc-gainers');
      var scLose = $('#sc-losers');
      clear(scGain);
      clear(scLose);
      gainers.forEach(function (l) { scGain.appendChild(cardRow(l, scale)); });
      losers.forEach(function (l) { scLose.appendChild(cardRow(l, scale)); });

      var scCallout = $('#sc-callout');
      clear(scCallout);
      if (withCallout) {
        scCallout.appendChild(h('strong', { text: calloutSentence(callout) }));
        scCallout.appendChild(doc.createTextNode(' A performance index, not a moneyline.'));
      } else {
        scCallout.appendChild(h('strong', { text: 'A performance index, not a moneyline.' }));
        scCallout.appendChild(doc.createTextNode(' It tracks how teams play, not only who won.'));
      }

      setText('#copy-status', '');
    }

    select.addEventListener('change', render);
    includeBox.addEventListener('change', render);

    var copyBtn = $('#copy-post');
    var status = $('#copy-status');
    var resetTimer = null;
    copyBtn.addEventListener('click', function () {
      copyText(current).then(function () {
        status.classList.remove('is-error');
        status.textContent = 'Copied. The post text is on your clipboard.';
        copyBtn.textContent = 'Copied';
      }).catch(function () {
        status.classList.add('is-error');
        status.textContent = 'Copy was blocked by the browser. Select the post text and copy it by hand.';
      }).then(function () {
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          copyBtn.textContent = 'Copy post text';
          status.textContent = '';
        }, 4000);
      });
    });

    render();
  }

  /* ---------- Women's concept ---------- */

  function initWomens() {
    var fmt = D.fmt;
    var league = D.womens;
    var body = $('#w-table-body');
    var chartHost = $('#w-chart');
    if (!body || !chartHost) return;

    var ranked = league.teams.slice().sort(function (a, b) { return b.level - a.level; });
    var state = { team: ranked[0] };
    var rows = {};

    ranked.forEach(function (team, i) {
      var btn = h('button', { type: 'button', class: 'team-btn' }, [
        h('span', { class: 'team-name', text: team.full }),
        h('span', { class: 'team-code', text: team.id + ', example record ' + team.wins + '-' + team.losses })
      ]);
      var last = h('td', { class: 'num', text: fmt.pct(team.lastGame.pct) });
      setDirection(last, team.lastGame.change);
      var win = h('td', { class: 'num', text: fmt.pct(team.windowPct) });
      setDirection(win, team.windowChange);
      var row = h('tr', {}, [
        h('td', { class: 'num', text: String(i + 1) }),
        h('th', { scope: 'row' }, [btn]),
        h('td', { class: 'num', text: fmt.level(team.level) }),
        last,
        win
      ]);
      row.addEventListener('click', function () { setTeam(team); });
      rows[team.id] = { row: row, btn: btn };
      body.appendChild(row);
    });

    var chart = lineChart(chartHost, function () {
      var team = state.team;
      var others = league.teams.filter(function (t) { return t !== team; }).map(function (t) { return { values: t.levels, muted: true }; });
      return {
        lines: others.concat([{ values: team.levels }]),
        base: D.MODEL.base,
        markers: markersFor(team),
        selected: null,
        tip: chartTip(league, team),
        label: team.full + ' example index against the other seven invented teams over ' + league.sessions +
          ' example sessions. Starts at ' + fmt.level(team.start) + ' and ends at ' + fmt.level(team.level) + '.'
      };
    });

    function setTeam(team) {
      state.team = team;
      Object.keys(rows).forEach(function (id) {
        var on = id === team.id;
        rows[id].row.setAttribute('aria-selected', String(on));
        rows[id].btn.setAttribute('aria-pressed', String(on));
      });
      setText('#w-chart-title', team.full + ' against the league');
      chart.render();
      renderBreakdown({
        title: '#w-breakdown-title',
        flag: '#w-flag',
        move: '#w-move',
        explain: '#w-explain',
        drivers: '#w-drivers'
      }, league, team.lastGame);
    }

    setTeam(state.team);
  }

  /* ---------- Retail calculator ---------- */

  function initRetail() {
    var fmt = D.fmt;
    var form = $('#calc');
    if (!form) return;

    var moveInput = $('#calc-move');
    var moveRange = $('#calc-move-range');
    var contractsInput = $('#calc-contracts');

    function checked(name) {
      var input = $('input[name="' + name + '"]:checked', form);
      return input ? input.value : '';
    }

    function render() {
      var size = D.CONTRACT[checked('size')] || D.CONTRACT.micro;
      var other = size.id === 'micro' ? D.CONTRACT.standard : D.CONTRACT.micro;
      var sold = checked('side') === 'sell';
      var contracts = parseInt(contractsInput.value, 10);
      if (!isFinite(contracts) || contracts < 0) contracts = 0;
      contracts = Math.min(contracts, 1000);
      var move = parseFloat(moveInput.value);
      if (!isFinite(move)) move = 0;

      var direction = sold ? -1 : 1;
      var pnl = D.round(move * size.multiplier * contracts * direction, 2);
      var otherPnl = D.round(move * other.multiplier * contracts * direction, 2);

      var value = $('#calc-value');
      value.textContent = fmt.signedUsd(pnl);
      setDirection(value, pnl);

      setText('#calc-formula',
        (move > 0 ? '+' : move < 0 ? '-' : '') + fmt.fixed1(Math.abs(move)) + ' points × ' + fmt.usd(size.multiplier) + ' × ' +
        plural(contracts, 'contract') + (sold ? ' × -1 for a sold position' : '') + ' = ' +
        fmt.usd(Math.abs(pnl)) + (pnl > 0 ? ' gain' : pnl < 0 ? ' loss' : ''));

      setText('#calc-this-label', size.label + ' size');
      var thisNode = $('#calc-this');
      thisNode.textContent = fmt.signedUsd(pnl);
      setDirection(thisNode, pnl);
      setText('#calc-other-label', other.label + ' size, same trade');
      var otherNode = $('#calc-other');
      otherNode.textContent = fmt.signedUsd(otherPnl);
      setDirection(otherNode, otherPnl);
    }

    moveRange.addEventListener('input', function () {
      moveInput.value = moveRange.value;
      render();
    });

    moveInput.addEventListener('input', function () {
      var move = parseFloat(moveInput.value);
      if (isFinite(move)) moveRange.value = String(Math.max(-50, Math.min(50, move)));
      render();
    });

    form.addEventListener('input', render);
    form.addEventListener('change', render);
    form.addEventListener('submit', function (event) { event.preventDefault(); });
    render();
  }

  /* ---------- Partner kit ---------- */

  function initPartners() {
    var league = D.nba;
    var teamSelect = $('#w-team');
    var themeSelect = $('#w-theme');
    var live = $('#widget-live');
    var code = $('#embed-code');

    $all('.iw[data-team]').forEach(function (node) {
      var team = league.byId[node.getAttribute('data-team')];
      if (team) renderWidget(node, team, node.getAttribute('data-theme'));
    });

    if (!teamSelect || !live) return;

    league.teams.slice().sort(function (a, b) { return a.full.localeCompare(b.full); }).forEach(function (t) {
      teamSelect.appendChild(h('option', { value: t.id, text: t.full }));
    });
    teamSelect.value = 'CHI';

    function update() {
      var team = league.byId[teamSelect.value];
      var theme = themeSelect.value;
      renderWidget(live, team, theme);
      clear(code);
      code.appendChild(h('span', { class: 'c', text: '<!-- Illustrative only. This file and feed do not exist. -->' }));
      code.appendChild(doc.createTextNode('\n<div class="team-index-widget"\n     data-team="'));
      code.appendChild(h('span', { class: 'k', text: team.id }));
      code.appendChild(doc.createTextNode('"\n     data-theme="'));
      code.appendChild(h('span', { class: 'k', text: theme }));
      code.appendChild(doc.createTextNode('"\n     data-source="example"></div>\n<script async src="team-index-widget.example.js"></' + 'script>'));
    }

    teamSelect.addEventListener('change', update);
    themeSelect.addEventListener('change', update);
    update();
  }

  /* ---------- Boot ---------- */

  function boot() {
    initNav();
    initChecklists();
    if (!D) return;
    var page = doc.body.getAttribute('data-page');
    var pages = {
      home: initHome,
      explainer: initExplainer,
      movers: initMovers,
      womens: initWomens,
      retail: initRetail,
      partners: initPartners
    };
    if (pages[page]) pages[page]();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
