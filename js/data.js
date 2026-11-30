/*
  Example data for the concept demos.

  Every index level, score, and move in this file is invented. The figures are
  generated in the browser from a fixed seed. Nothing is fetched.

  The example base of 7,500 is the seasonal reset CME describes for these
  indexes. It is not a copied FSPI level. NHL driver categories follow CME's
  public description (goals, saves, and takeaways add; goals allowed,
  giveaways, and penalties subtract). The weights are an example so the idea
  is visible. They are not the official formula.
*/
(function (root) {
  'use strict';

  var MODEL = {
    base: 7500,
    resultPoints: 3,
    marginPerPoint: 0.15,
    marginCap: 20,
    shootingPerPoint: 0.7,
    shootingBaseline: 52,
    turnoverPerUnit: 0.5,
    turnoverBaseline: 14,
    reboundPerUnit: 0.2
  };

  var CONTRACT = {
    standard: { id: 'standard', label: 'Standard', multiplier: 10 },
    micro: { id: 'micro', label: 'Micro', multiplier: 0.1 }
  };

  var NBA_TEAMS = [
    { id: 'ATL', city: 'Atlanta', name: 'Hawks', group: 'East' },
    { id: 'BOS', city: 'Boston', name: 'Celtics', group: 'East' },
    { id: 'BKN', city: 'Brooklyn', name: 'Nets', group: 'East' },
    { id: 'CHA', city: 'Charlotte', name: 'Hornets', group: 'East' },
    { id: 'CHI', city: 'Chicago', name: 'Bulls', group: 'East' },
    { id: 'CLE', city: 'Cleveland', name: 'Cavaliers', group: 'East' },
    { id: 'DET', city: 'Detroit', name: 'Pistons', group: 'East' },
    { id: 'IND', city: 'Indiana', name: 'Pacers', group: 'East' },
    { id: 'MIA', city: 'Miami', name: 'Heat', group: 'East' },
    { id: 'MIL', city: 'Milwaukee', name: 'Bucks', group: 'East' },
    { id: 'NYK', city: 'New York', name: 'Knicks', group: 'East' },
    { id: 'ORL', city: 'Orlando', name: 'Magic', group: 'East' },
    { id: 'PHI', city: 'Philadelphia', name: '76ers', group: 'East' },
    { id: 'TOR', city: 'Toronto', name: 'Raptors', group: 'East' },
    { id: 'WAS', city: 'Washington', name: 'Wizards', group: 'East' },
    { id: 'DAL', city: 'Dallas', name: 'Mavericks', group: 'West' },
    { id: 'DEN', city: 'Denver', name: 'Nuggets', group: 'West' },
    { id: 'GSW', city: 'Golden State', name: 'Warriors', group: 'West' },
    { id: 'HOU', city: 'Houston', name: 'Rockets', group: 'West' },
    { id: 'LAC', city: 'LA', name: 'Clippers', group: 'West' },
    { id: 'LAL', city: 'Los Angeles', name: 'Lakers', group: 'West' },
    { id: 'MEM', city: 'Memphis', name: 'Grizzlies', group: 'West' },
    { id: 'MIN', city: 'Minnesota', name: 'Timberwolves', group: 'West' },
    { id: 'NOP', city: 'New Orleans', name: 'Pelicans', group: 'West' },
    { id: 'OKC', city: 'Oklahoma City', name: 'Thunder', group: 'West' },
    { id: 'PHX', city: 'Phoenix', name: 'Suns', group: 'West' },
    { id: 'POR', city: 'Portland', name: 'Trail Blazers', group: 'West' },
    { id: 'SAC', city: 'Sacramento', name: 'Kings', group: 'West' },
    { id: 'SAS', city: 'San Antonio', name: 'Spurs', group: 'West' },
    { id: 'UTA', city: 'Utah', name: 'Jazz', group: 'West' }
  ];

  /* Full MLB club list. Index levels are invented. They are not FSPI values. */
  var MLB_TEAMS = [
    { id: 'BAL', city: 'Baltimore', name: 'Orioles', group: 'AL East' },
    { id: 'BOS', city: 'Boston', name: 'Red Sox', group: 'AL East' },
    { id: 'NYY', city: 'New York', name: 'Yankees', group: 'AL East' },
    { id: 'TBR', city: 'Tampa Bay', name: 'Rays', group: 'AL East' },
    { id: 'TOR', city: 'Toronto', name: 'Blue Jays', group: 'AL East' },
    { id: 'CWS', city: 'Chicago', name: 'White Sox', group: 'AL Central' },
    { id: 'CLE', city: 'Cleveland', name: 'Guardians', group: 'AL Central' },
    { id: 'DET', city: 'Detroit', name: 'Tigers', group: 'AL Central' },
    { id: 'KCR', city: 'Kansas City', name: 'Royals', group: 'AL Central' },
    { id: 'MIN', city: 'Minnesota', name: 'Twins', group: 'AL Central' },
    { id: 'ATH', city: 'Athletics', name: '', group: 'AL West' },
    { id: 'HOU', city: 'Houston', name: 'Astros', group: 'AL West' },
    { id: 'LAA', city: 'Los Angeles', name: 'Angels', group: 'AL West' },
    { id: 'SEA', city: 'Seattle', name: 'Mariners', group: 'AL West' },
    { id: 'TEX', city: 'Texas', name: 'Rangers', group: 'AL West' },
    { id: 'ATL', city: 'Atlanta', name: 'Braves', group: 'NL East' },
    { id: 'MIA', city: 'Miami', name: 'Marlins', group: 'NL East' },
    { id: 'NYM', city: 'New York', name: 'Mets', group: 'NL East' },
    { id: 'PHI', city: 'Philadelphia', name: 'Phillies', group: 'NL East' },
    { id: 'WSH', city: 'Washington', name: 'Nationals', group: 'NL East' },
    { id: 'CHC', city: 'Chicago', name: 'Cubs', group: 'NL Central' },
    { id: 'CIN', city: 'Cincinnati', name: 'Reds', group: 'NL Central' },
    { id: 'MIL', city: 'Milwaukee', name: 'Brewers', group: 'NL Central' },
    { id: 'PIT', city: 'Pittsburgh', name: 'Pirates', group: 'NL Central' },
    { id: 'STL', city: 'St. Louis', name: 'Cardinals', group: 'NL Central' },
    { id: 'ARI', city: 'Arizona', name: 'Diamondbacks', group: 'NL West' },
    { id: 'COL', city: 'Colorado', name: 'Rockies', group: 'NL West' },
    { id: 'LAD', city: 'Los Angeles', name: 'Dodgers', group: 'NL West' },
    { id: 'SDP', city: 'San Diego', name: 'Padres', group: 'NL West' },
    { id: 'SFG', city: 'San Francisco', name: 'Giants', group: 'NL West' }
  ];

  /* All 32 NHL clubs. Index levels are invented. They are not FSPI values. */
  var NHL_TEAMS = [
    { id: 'BOS', city: 'Boston', name: 'Bruins', group: 'Atlantic' },
    { id: 'BUF', city: 'Buffalo', name: 'Sabres', group: 'Atlantic' },
    { id: 'DET', city: 'Detroit', name: 'Red Wings', group: 'Atlantic' },
    { id: 'FLA', city: 'Florida', name: 'Panthers', group: 'Atlantic' },
    { id: 'MTL', city: 'Montreal', name: 'Canadiens', group: 'Atlantic' },
    { id: 'OTT', city: 'Ottawa', name: 'Senators', group: 'Atlantic' },
    { id: 'TBL', city: 'Tampa Bay', name: 'Lightning', group: 'Atlantic' },
    { id: 'TOR', city: 'Toronto', name: 'Maple Leafs', group: 'Atlantic' },
    { id: 'CAR', city: 'Carolina', name: 'Hurricanes', group: 'Metropolitan' },
    { id: 'CBJ', city: 'Columbus', name: 'Blue Jackets', group: 'Metropolitan' },
    { id: 'NJD', city: 'New Jersey', name: 'Devils', group: 'Metropolitan' },
    { id: 'NYI', city: 'New York', name: 'Islanders', group: 'Metropolitan' },
    { id: 'NYR', city: 'New York', name: 'Rangers', group: 'Metropolitan' },
    { id: 'PHI', city: 'Philadelphia', name: 'Flyers', group: 'Metropolitan' },
    { id: 'PIT', city: 'Pittsburgh', name: 'Penguins', group: 'Metropolitan' },
    { id: 'WSH', city: 'Washington', name: 'Capitals', group: 'Metropolitan' },
    { id: 'CHI', city: 'Chicago', name: 'Blackhawks', group: 'Central' },
    { id: 'COL', city: 'Colorado', name: 'Avalanche', group: 'Central' },
    { id: 'DAL', city: 'Dallas', name: 'Stars', group: 'Central' },
    { id: 'MIN', city: 'Minnesota', name: 'Wild', group: 'Central' },
    { id: 'NSH', city: 'Nashville', name: 'Predators', group: 'Central' },
    { id: 'STL', city: 'St. Louis', name: 'Blues', group: 'Central' },
    { id: 'UTA', city: 'Utah', name: 'Mammoth', group: 'Central' },
    { id: 'WPG', city: 'Winnipeg', name: 'Jets', group: 'Central' },
    { id: 'ANA', city: 'Anaheim', name: 'Ducks', group: 'Pacific' },
    { id: 'CGY', city: 'Calgary', name: 'Flames', group: 'Pacific' },
    { id: 'EDM', city: 'Edmonton', name: 'Oilers', group: 'Pacific' },
    { id: 'LAK', city: 'Los Angeles', name: 'Kings', group: 'Pacific' },
    { id: 'SJS', city: 'San Jose', name: 'Sharks', group: 'Pacific' },
    { id: 'SEA', city: 'Seattle', name: 'Kraken', group: 'Pacific' },
    { id: 'VAN', city: 'Vancouver', name: 'Canucks', group: 'Pacific' },
    { id: 'VGK', city: 'Vegas', name: 'Golden Knights', group: 'Pacific' }
  ];

  /* Invented people. None of these are real athletes. */
  var ATHLETES = [
    { id: 'ELL', name: 'Mara Ellison', role: 'Guard' },
    { id: 'PEC', name: 'Jonah Peck', role: 'Wing' },
    { id: 'VOS', name: 'Adele Voss', role: 'Big' },
    { id: 'HAR', name: 'Nico Harlow', role: 'Guard' },
    { id: 'QUI', name: 'Sable Quinn', role: 'Wing' },
    { id: 'VEL', name: 'Omar Veld', role: 'Big' },
    { id: 'LAN', name: 'Priya Lang', role: 'Guard' },
    { id: 'CHO', name: 'Ellis Cho', role: 'Wing' },
    { id: 'CAL', name: 'Reed Callahan', role: 'Big' },
    { id: 'OKO', name: 'Tessa Okonkwo', role: 'Wing' },
    { id: 'MAR', name: 'Jules Marin', role: 'Guard' },
    { id: 'INE', name: 'Inez Calder', role: 'Big' }
  ];

  /* Invented clubs for an invented league. None of these are real teams. */
  var WOMENS_TEAMS = [
    { id: 'LSK', city: 'Lakeshore', name: 'Kestrels' },
    { id: 'PRL', city: 'Prairie', name: 'Lanterns' },
    { id: 'HCA', city: 'Harbor City', name: 'Anchors' },
    { id: 'GFF', city: 'Granite Falls', name: 'Foxes' },
    { id: 'CVK', city: 'Copper Valley', name: 'Kites' },
    { id: 'NGH', city: 'Northgate', name: 'Herons' },
    { id: 'RBA', city: 'Riverbend', name: 'Arrows' },
    { id: 'CRE', city: 'Cedar Ridge', name: 'Embers' }
  ];

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeGauss(rand) {
    return function () {
      var u = 0;
      var v = 0;
      while (u === 0) u = rand();
      while (v === 0) v = rand();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
  }

  function round(n, places) {
    var f = Math.pow(10, places);
    var r = Math.round(n * f) / f;
    return r === 0 ? 0 : r;
  }

  function clamp(n, lo, hi) {
    return Math.min(hi, Math.max(lo, n));
  }

  function shuffle(list, rand) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function scoreDrivers(line, sport) {
    if (sport === 'hockey') {
      return [
        { key: 'goals', label: 'Goals', value: round(line.pts * 2, 2) },
        { key: 'saves', label: 'Saves', value: round(line.saves * 0.15, 2) },
        { key: 'takeaways', label: 'Takeaways', value: round(line.takeaways * 0.4, 2) },
        { key: 'goalsAgainst', label: 'Goals allowed', value: round(-line.oppPts * 1.6, 2) },
        { key: 'giveaways', label: 'Giveaways', value: round(-line.giveaways * 0.35, 2) },
        { key: 'penalties', label: 'Penalties', value: round(-line.penalties * 0.7, 2) }
      ];
    }
    if (sport === 'baseball') {
      var runs = clamp(line.margin, -8, 8);
      return [
        { key: 'result', label: 'Result', value: line.win ? MODEL.resultPoints : -MODEL.resultPoints },
        { key: 'margin', label: 'Run differential', value: round(runs * 0.45, 2) },
        { key: 'hitting', label: 'Hitting', value: round((line.efg - 24) * 0.22, 2) },
        { key: 'pitching', label: 'Pitching', value: round((3 - line.turnovers) * 0.45, 2) },
        { key: 'fielding', label: 'Fielding', value: round((1 - line.rebMargin) * 0.6, 2) }
      ];
    }
    var capped = clamp(line.margin, -MODEL.marginCap, MODEL.marginCap);
    return [
      { key: 'result', label: 'Result', value: line.win ? MODEL.resultPoints : -MODEL.resultPoints },
      { key: 'margin', label: 'Point differential', value: round(capped * MODEL.marginPerPoint, 2) },
      { key: 'shooting', label: 'Shooting', value: round((line.efg - MODEL.shootingBaseline) * MODEL.shootingPerPoint, 2) },
      { key: 'turnovers', label: 'Turnovers', value: round((MODEL.turnoverBaseline - line.turnovers) * MODEL.turnoverPerUnit, 2) },
      { key: 'rebounds', label: 'Rebounding', value: round(line.rebMargin * MODEL.reboundPerUnit, 2) }
    ];
  }

  function buildLeague(cfg) {
    var rand = mulberry32(cfg.seed);
    var gauss = makeGauss(rand);
    var perTeamMean = cfg.totalMean / 2;

    var teams = cfg.teams.map(function (t) {
      var strength = gauss() * 3;
      return {
        id: t.id,
        city: t.city,
        name: t.name,
        full: (t.city + ' ' + t.name).replace(/\s+/g, ' ').trim(),
        group: t.group || '',
        strength: strength,
        levels: [round(MODEL.base + strength * 9 + gauss() * 14, 2)],
        games: [],
        wins: 0,
        losses: 0,
        rest: 1 + Math.floor(rand() * 3)
      };
    });

    var byId = {};
    teams.forEach(function (t) { byId[t.id] = t; });

    function simulateHockey(home, away) {
      var margin = Math.round((home.strength - away.strength) * 0.35 + gauss() * 1.35);
      if (margin === 0) margin = rand() < 0.55 ? 1 : -1;
      var total = clamp(Math.round(6 + gauss() * 1.6), 2, 12);
      if ((total + margin) % 2 !== 0) total += 1;
      var homePts = (total + margin) / 2;
      var awayPts = (total - margin) / 2;
      if (homePts < 0 || awayPts < 0) {
        homePts = Math.max(0, homePts);
        awayPts = Math.max(0, awayPts);
        if (homePts === awayPts) homePts += 1;
      }
      function side(allowed) {
        return {
          saves: clamp(Math.round(27 + gauss() * 4 - allowed * 1.1), 12, 42),
          takeaways: clamp(Math.round(7 + gauss() * 2), 1, 16),
          giveaways: clamp(Math.round(8 + gauss() * 2.2), 1, 20),
          penalties: clamp(Math.round(4 + gauss() * 1.5), 0, 12)
        };
      }
      return { homePts: homePts, awayPts: awayPts, home: side(awayPts), away: side(homePts) };
    }

    function simulate(home, away) {
      if (cfg.sport === 'hockey') return simulateHockey(home, away);
      var expected = home.strength - away.strength + 2;
      var margin = Math.round(expected + gauss() * 11);
      if (margin === 0) margin = rand() < 0.5 ? 1 : -1;
      var total = Math.round(cfg.totalMean + gauss() * cfg.totalSpread);
      if ((total + margin) % 2 !== 0) total += 1;
      var homePts = (total + margin) / 2;
      var awayPts = (total - margin) / 2;
      var reb = clamp(Math.round(gauss() * 5 + margin * 0.15), -16, 16);

      function line(pts, sign) {
        if (cfg.sport === 'baseball') {
          return {
            efg: round(clamp(24 + (pts / perTeamMean - 1) * 14 + gauss() * 1.5, 12, 36), 1),
            turnovers: clamp(Math.round(3 + gauss() * 1.2 - sign * margin * 0.15), 0, 8),
            rebMargin: clamp(Math.round(1 + gauss() * 0.8 - sign * margin * 0.1), 0, 4)
          };
        }
        return {
          efg: round(clamp(MODEL.shootingBaseline + (pts / perTeamMean - 1) * 33 + gauss() * 1.6, 38, 66), 1),
          turnovers: clamp(Math.round(MODEL.turnoverBaseline + gauss() * 2.8 - sign * margin * 0.05), 6, 24),
          rebMargin: sign * reb
        };
      }

      return { homePts: homePts, awayPts: awayPts, home: line(homePts, 1), away: line(awayPts, -1) };
    }

    function record(team, opp, isHome, pts, oppPts, stat, session) {
      var line = {
        session: session,
        teamId: team.id,
        oppId: opp.id,
        home: isHome,
        pts: pts,
        oppPts: oppPts,
        win: pts > oppPts,
        margin: pts - oppPts,
        efg: stat.efg || 0,
        turnovers: stat.turnovers || 0,
        rebMargin: stat.rebMargin || 0,
        saves: stat.saves,
        takeaways: stat.takeaways,
        giveaways: stat.giveaways,
        penalties: stat.penalties
      };
      line.drivers = scoreDrivers(line, cfg.sport);
      line.change = round(line.drivers.reduce(function (sum, d) { return sum + d.value; }, 0), 2);
      line.before = team.levels[team.levels.length - 1];
      line.after = round(line.before + line.change, 2);
      line.pct = round((line.change / line.before) * 100, 2);
      line.diverges = (line.win && line.change < 0) || (!line.win && line.change > 0);
      return line;
    }

    var bySession = {};

    for (var s = 1; s <= cfg.sessions; s++) {
      var used = {};
      var pairs = [];

      (cfg.scripted || []).forEach(function (script) {
        if (script.session !== s) return;
        pairs.push({ home: byId[script.home], away: byId[script.away], script: script });
        used[script.home] = true;
        used[script.away] = true;
      });

      var gameCount = cfg.minGames + Math.floor(rand() * (cfg.maxGames - cfg.minGames + 1));
      var open = Math.max(0, gameCount - pairs.length) * 2;
      var pool = teams
        .filter(function (t) { return !used[t.id]; })
        .map(function (t) { return { team: t, priority: t.rest + rand() * 2 }; })
        .sort(function (a, b) { return b.priority - a.priority; })
        .slice(0, open)
        .map(function (x) { return x.team; });
      shuffle(pool, rand);
      for (var i = 0; i + 1 < pool.length; i += 2) {
        pairs.push({ home: pool[i], away: pool[i + 1] });
      }

      var lines = [];
      var playing = {};
      pairs.forEach(function (pair) {
        var sim = pair.script
          ? { homePts: pair.script.homePts, awayPts: pair.script.awayPts, home: pair.script.homeLine, away: pair.script.awayLine }
          : simulate(pair.home, pair.away);
        var homeLine = record(pair.home, pair.away, true, sim.homePts, sim.awayPts, sim.home, s);
        var awayLine = record(pair.away, pair.home, false, sim.awayPts, sim.homePts, sim.away, s);
        [[pair.home, homeLine], [pair.away, awayLine]].forEach(function (entry) {
          var team = entry[0];
          var line = entry[1];
          team.games.push(line);
          if (line.win) team.wins += 1; else team.losses += 1;
          playing[team.id] = line;
          lines.push(line);
        });
      });

      teams.forEach(function (t) {
        var line = playing[t.id];
        t.levels.push(line ? line.after : t.levels[t.levels.length - 1]);
        t.rest = line ? 1 : t.rest + 1;
      });

      bySession[s] = lines;
    }

    teams.forEach(function (t) {
      t.level = t.levels[t.levels.length - 1];
      t.start = t.levels[0];
      t.windowChange = round(t.level - t.start, 2);
      t.windowPct = round((t.windowChange / t.start) * 100, 2);
      t.lastGame = t.games[t.games.length - 1] || null;
      delete t.strength;
      delete t.rest;
    });

    return {
      id: cfg.id,
      name: cfg.name,
      shortName: cfg.shortName,
      sport: cfg.sport || 'hoops',
      status: cfg.status,
      statusLabel: cfg.statusLabel,
      note: cfg.note,
      defaultTeam: cfg.defaultTeam,
      groupOrder: cfg.groupOrder || [],
      groupLabels: cfg.groupLabels || {},
      modelIntro: cfg.modelIntro,
      modelCards: cfg.modelCards || [],
      sessions: cfg.sessions,
      teams: teams,
      byId: byId,
      linesFor: function (session) {
        return (bySession[session] || []).slice();
      },
      movers: function (session) {
        return this.linesFor(session).sort(function (a, b) { return b.pct - a.pct; });
      },
      divergences: function () {
        var out = [];
        for (var n = cfg.sessions; n >= 1; n--) {
          (bySession[n] || []).forEach(function (line) {
            if (line.diverges) out.push(line);
          });
        }
        return out;
      }
    };
  }

  var HOOPS_CARDS = [
    { title: 'Result', weight: '+3.00 or -3.00', text: 'A win adds three index points. A loss takes three away.' },
    { title: 'Point differential', weight: '0.15 per point', text: 'Each point of final margin, capped at 20 points either way.' },
    { title: 'Shooting', weight: '0.70 per percentage point', text: 'Shooting efficiency above or below a 52.0% example baseline.' },
    { title: 'Turnovers', weight: '0.50 per turnover', text: 'Each turnover fewer or more than an example baseline of 14.' },
    { title: 'Rebounding', weight: '0.20 per rebound', text: 'Each rebound of margin over, or under, the opponent.' }
  ];

  var HOCKEY_CARDS = [
    { title: 'Goals', weight: '+2.00 each', text: 'Goals count as a positive. The weight is an example.' },
    { title: 'Saves', weight: '+0.15 each', text: 'Saves count as a positive. The weight is an example.' },
    { title: 'Takeaways', weight: '+0.40 each', text: 'Takeaways count as a positive. The weight is an example.' },
    { title: 'Goals allowed', weight: '-1.60 each', text: 'Goals allowed count as a negative.' },
    { title: 'Giveaways', weight: '-0.35 each', text: 'Giveaways count as a negative.' },
    { title: 'Penalties', weight: '-0.70 each', text: 'Penalties count as a negative.' }
  ];

  var BASEBALL_CARDS = [
    { title: 'Result', weight: '+3.00 or -3.00', text: 'A win adds three index points. A loss takes three away.' },
    { title: 'Run differential', weight: '0.45 per run', text: 'Each run of final margin, capped at 8 runs either way.' },
    { title: 'Hitting', weight: '0.22 per hit per 100', text: 'Hits per 100 plate appearances, against an example baseline of 24.' },
    { title: 'Pitching', weight: '0.45 per walk', text: 'Walks allowed, against an example baseline of 3. Fewer walks help.' },
    { title: 'Fielding', weight: '0.60 per error', text: 'Errors, against an example baseline of 1. Fewer errors help.' }
  ];

  var nba = buildLeague({
    id: 'nba',
    name: 'NBA team index (example)',
    shortName: 'NBA',
    sport: 'hoops',
    status: 'launching',
    statusLabel: 'Launching Dec 15',
    note: 'NBA team index futures are set to launch December 15, 2026, pending regulatory review. Every number on this page is example data, not a real FSPI level.',
    defaultTeam: 'CHI',
    groupOrder: ['East', 'West'],
    groupLabels: { East: 'Eastern Conference', West: 'Western Conference' },
    modelIntro: 'Basketball example. I made up these five drivers and their weights. FutureSports publishes the real FSPI methodology. This demo does not copy it.',
    modelCards: HOOPS_CARDS,
    teams: NBA_TEAMS,
    seed: 2659,
    sessions: 30,
    minGames: 6,
    maxGames: 8,
    totalMean: 222,
    totalSpread: 15,
    scripted: [
      {
        session: 30,
        home: 'CHI',
        away: 'ORL',
        homePts: 91,
        awayPts: 88,
        homeLine: { efg: 43.6, turnovers: 18, rebMargin: 6 },
        awayLine: { efg: 43.0, turnovers: 17, rebMargin: -6 }
      }
    ]
  });

  var mlb = buildLeague({
    id: 'mlb',
    name: 'MLB team index (example)',
    shortName: 'MLB',
    sport: 'baseball',
    status: 'live',
    statusLabel: 'Live',
    note: 'MLB team index futures are listed on CME now. CME uses a standard contract at $10 times the index and a micro at $0.10, and each index resets to an example base of 7,500 for the season. Volume has been thin. Every level on this page is still invented.',
    defaultTeam: 'CHC',
    groupOrder: ['AL East', 'AL Central', 'AL West', 'NL East', 'NL Central', 'NL West'],
    groupLabels: {
      'AL East': 'AL East',
      'AL Central': 'AL Central',
      'AL West': 'AL West',
      'NL East': 'NL East',
      'NL Central': 'NL Central',
      'NL West': 'NL West'
    },
    modelIntro: 'Baseball example. I made up these five drivers and their weights. They are not the FSPI methodology, and they are not a claim about how the live MLB indexes are built.',
    modelCards: BASEBALL_CARDS,
    teams: MLB_TEAMS,
    seed: 1908,
    sessions: 30,
    minGames: 12,
    maxGames: 15,
    totalMean: 9,
    totalSpread: 2.4,
    scripted: [
      {
        session: 30,
        home: 'CHC',
        away: 'PIT',
        homePts: 4,
        awayPts: 3,
        homeLine: { efg: 15, turnovers: 7, rebMargin: 3 },
        awayLine: { efg: 22, turnovers: 2, rebMargin: 0 }
      }
    ]
  });

  var nhl = buildLeague({
    id: 'nhl',
    name: 'NHL team index (example)',
    shortName: 'NHL',
    sport: 'hockey',
    status: 'live',
    statusLabel: 'Live',
    note: 'NHL team index futures have been listed since September 28, 2026, for all 32 teams. CME lists a standard contract at $10 times the index, a micro at $0.10, monthly contracts, and weekly micro contracts. The example base is 7,500. Every level here is invented.',
    defaultTeam: 'CHI',
    groupOrder: ['Atlantic', 'Metropolitan', 'Central', 'Pacific'],
    groupLabels: {
      Atlantic: 'Atlantic',
      Metropolitan: 'Metropolitan',
      Central: 'Central',
      Pacific: 'Pacific'
    },
    modelIntro: 'Hockey example. CME describes NHL scoring as goals, saves, and takeaways on the plus side, and goals allowed, giveaways, and penalties on the minus side. The weights below are mine, so the idea is easy to see. They are not the official formula, and these levels are not real FSPI values.',
    modelCards: HOCKEY_CARDS,
    teams: NHL_TEAMS,
    seed: 1926,
    sessions: 30,
    minGames: 10,
    maxGames: 14,
    totalMean: 6,
    totalSpread: 1.6,
    scripted: [
      {
        session: 30,
        home: 'CHI',
        away: 'DET',
        homePts: 3,
        awayPts: 2,
        homeLine: { saves: 16, takeaways: 3, giveaways: 16, penalties: 8 },
        awayLine: { saves: 29, takeaways: 9, giveaways: 6, penalties: 3 }
      }
    ]
  });

  var womens = buildLeague({
    id: 'womens',
    name: 'Example Women\'s Pro League',
    shortName: 'Example league',
    sport: 'hoops',
    status: 'concept',
    statusLabel: 'Concept',
    note: 'Invented league. Not a FutureSports product.',
    defaultTeam: 'LSK',
    groupOrder: [],
    groupLabels: {},
    modelCards: HOOPS_CARDS,
    teams: WOMENS_TEAMS,
    seed: 1161,
    sessions: 24,
    minGames: 2,
    maxGames: 3,
    totalMean: 162,
    totalSpread: 12
  });

  function playerDrivers(line) {
    return [
      { key: 'scoring', label: 'Scoring', value: round((line.points - 16) * 0.15, 2) },
      { key: 'creation', label: 'Creation', value: round((line.assists - 4) * 0.28, 2) },
      { key: 'defense', label: 'Defense', value: round((line.stops - 1.5) * 0.45, 2) },
      { key: 'efficiency', label: 'Efficiency', value: round((line.efg - 50) * 0.12, 2) },
      { key: 'availability', label: 'Availability', value: round((line.minutes - 28) * 0.08, 2) }
    ];
  }

  function buildAthletes() {
    var rand = mulberry32(4417);
    var gauss = makeGauss(rand);
    var sessions = 20;
    var players = ATHLETES.map(function (p) {
      return {
        id: p.id,
        name: p.name,
        role: p.role,
        full: p.name,
        skill: gauss() * 2.2,
        levels: [round(MODEL.base + gauss() * 12, 2)],
        games: []
      };
    });

    function box(player) {
      var tilt = player.skill;
      return {
        points: clamp(Math.round(16 + tilt * 3 + gauss() * 6), 4, 36),
        assists: clamp(Math.round(4 + tilt * 0.8 + gauss() * 2.2), 0, 14),
        stops: clamp(Math.round(1.5 + gauss() * 1.3), 0, 7),
        efg: round(clamp(50 + tilt * 1.5 + gauss() * 6, 32, 68), 1),
        minutes: clamp(Math.round(28 + gauss() * 5), 8, 38)
      };
    }

    players.forEach(function (player) {
      for (var s = 1; s <= sessions; s++) {
        var stat = box(player);
        if (player.id === 'ELL' && s === sessions) {
          stat = { points: 28, assists: 3, stops: 0, efg: 38, minutes: 34 };
        }
        var line = {
          session: s,
          teamId: player.id,
          points: stat.points,
          assists: stat.assists,
          stops: stat.stops,
          efg: stat.efg,
          minutes: stat.minutes,
          win: stat.points >= 16,
          margin: stat.points - 16,
          pts: stat.points,
          oppPts: 0
        };
        line.drivers = playerDrivers(line);
        line.change = round(line.drivers.reduce(function (sum, d) { return sum + d.value; }, 0), 2);
        line.before = player.levels[player.levels.length - 1];
        line.after = round(line.before + line.change, 2);
        line.pct = round((line.change / line.before) * 100, 2);
        line.diverges = line.points >= 22 && line.change < 0;
        player.games.push(line);
        player.levels.push(line.after);
      }
      player.level = player.levels[player.levels.length - 1];
      player.start = player.levels[0];
      player.windowChange = round(player.level - player.start, 2);
      player.windowPct = round((player.windowChange / player.start) * 100, 2);
      player.lastGame = player.games[player.games.length - 1];
      delete player.skill;
    });

    return {
      id: 'athletes',
      name: 'Example player index',
      sessions: sessions,
      players: players,
      byId: players.reduce(function (map, p) { map[p.id] = p; return map; }, {}),
      modelCards: [
        { title: 'Scoring', weight: '0.15 per point', text: 'Points above or below an example baseline of 16.' },
        { title: 'Creation', weight: '0.28 per assist', text: 'Assists above or below an example baseline of 4.' },
        { title: 'Defense', weight: '0.45 per stop', text: 'Stops, an invented count of steals and blocks, against a baseline of 1.5.' },
        { title: 'Efficiency', weight: '0.12 per percentage point', text: 'Shooting efficiency against a 50% example baseline.' },
        { title: 'Availability', weight: '0.08 per minute', text: 'Minutes above or below an example baseline of 28.' }
      ]
    };
  }

  var athletes = buildAthletes();

  var nf2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var nf1 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  var usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function sign(n) {
    return n > 0 ? '+' : n < 0 ? '-' : '';
  }

  var fmt = {
    level: function (n) { return nf2.format(n); },
    fixed1: function (n) { return nf1.format(n); },
    points: function (n) { return sign(round(n, 2)) + nf2.format(Math.abs(n)); },
    pct: function (n) { return sign(round(n, 2)) + nf2.format(Math.abs(n)) + '%'; },
    usd: function (n) { return usd.format(n); },
    signedUsd: function (n) {
      var r = round(n, 2);
      return sign(r) + usd.format(Math.abs(r));
    },
    score: function (line) { return line.pts + '-' + line.oppPts; },
    direction: function (n) { return n > 0 ? 'up' : n < 0 ? 'down' : 'flat'; }
  };

  root.FSDemo = {
    MODEL: MODEL,
    CONTRACT: CONTRACT,
    nba: nba,
    mlb: mlb,
    nhl: nhl,
    womens: womens,
    athletes: athletes,
    fmt: fmt,
    round: round
  };
})(window);
