'use strict';

(() => {
  function exercise(id, name, target, options = {}) {
    return { id, name, target, unit: 'Wdh.', counts: true, rest: 120, restRange: '2 Min.', ...options };
  }

  function step(id, name, target, cue, options = {}) {
    return exercise(id, name, target, { unit: '', counts: false, rest: 0, cue, ...options });
  }

  function group(id, name, summary, rows, options = {}) {
    return { id, name, summary, rows, ...options };
  }

  function warmup(id) {
    return group(id, 'Aufwärmen', '8–12 Min.', [
      step(id + '-ready', 'Aufwärmen', 'Nach Bedarf')
    ]);
  }

  function cooldown(id) {
    return group(id, 'Auslockern', '2–3 Min.', [
      step(id + '-done', 'Locker auslaufen und ausschütteln', 'Nach Bedarf')
    ]);
  }

  const vest = 'Gewichtsweste';
  const belt = 'Gewichtsgürtel';
  const bars = 'Parallettes';
  const bodyweight = 'Körpergewicht';
  const upperBodyGear = 'Ellbogen-, Schulter- und Handgelenkbandagen zum Warmhalten anziehen. ';
  const pullCue = 'Schulterbreiter Obergriff. Beine leicht vor dem Körper und Rumpf angespannt halten. Zieh ohne Schwung hoch und senk dich kontrolliert bis zur vollen Armstreckung ab.';
  const dipCue = 'Ellbogen körpernah führen. Geh kontrolliert so tief, wie die Schulter stabil bleibt, und drück bis zur Armstreckung.';
  const pushCue = 'Nimm auf den Parallettes einen vollen, kontrollierten Bewegungsweg. Rumpf und Beine bleiben gespannt. Drück dich oben ganz heraus.';
  const standardPress = 'Parallettes etwa schulterbreit auf Brusthöhe ausrichten und die Ellbogen nah am Oberkörper führen. ' + pushCue;
  const pseudoPress = 'Parallettes weiter hinten am Oberkörper ausrichten und die Schultern kontrolliert vor die Hände lehnen. Halte die Vorneigung beim Absenken und Hochdrücken und spann Rumpf und Beine durchgehend an.';
  const strength = {
    id: 'kraft', name: 'Kraftzirkel', short: 'Kraft', icon: 'dumbbell',
    subtitle: 'Schwere Züge und Dips, danach kontrollierte Wiederholungen.',
    time: '45–55 Min. inkl. Pausen', focus: 'Oberkörper',
    rule: upperBodyGear + 'Zähl bis zur letzten sauberen Wiederholung. Nach jedem abgehakten Satz startet die Zwei-Minuten-Pause.',
    groups: [
      warmup('kraft-warm'),
      group('kraft-1', 'Runde 1', 'Schwer', [
        exercise('pull-20', 'Klimmzüge', '3–5 Wdh.', { kg: 20, gear: vest, cue: pullCue }),
        exercise('dip-30', 'Dips', '2–4 Wdh.', { kg: 30, gear: 'Weste + Gürtel', cue: dipCue }),
        exercise('toes-bar', 'Toes-to-Bar', '5–8 Wdh.', { gear: 'An der Stange', cue: 'Heb die Beine möglichst gestreckt Richtung Stange und senk sie ohne Schwung ab.', nextVariant: 'Senk die Beine langsamer ab oder halte sie oben kurz.' }),
        exercise('push-vest', 'Klassische Liegestütze', 'Ziel · 3–6 Wdh.', { kg: 30, gear: 'Parallettes · 20-kg-Weste + 10-kg-Scheibe', cue: standardPress + ' Nutze die Scheibe mit Hilfe beim Auflegen und sicherer Auflage. Trag bei Bedarf eine niedrigere Testlast ein.' })
      ]),
      group('kraft-2', 'Runde 2', 'Mittlere Last', [
        exercise('pull-10', 'Klimmzüge', '4–6 Wdh.', { kg: 10, gear: belt, cue: pullCue }),
        exercise('dip-20', 'Dips', '5–8 Wdh.', { kg: 20, gear: vest, cue: dipCue }),
        exercise('knee-hang', 'Knieheben im Hang', '6–10 Wdh.', { gear: 'Knie angewinkelt', cue: 'Zieh die Knie an und roll das Becken oben zu den Rippen ein. Heb die Hüfte dabei leicht an und senk sie kontrolliert ab.', nextVariant: 'Halte das Becken oben kurz eingerollt.' }),
        exercise('pseudo-r2-vest', 'Pseudo Planche Push-ups mit Weste', 'Ziel · 3–6 Wdh.', { kg: 20, gear: 'Parallettes + Weste', cue: pseudoPress + ' Wähle die größte Vorneigung, die du über die ganze Wiederholung sauber halten kannst.' })
      ]),
      group('kraft-3', 'Runde 3', 'Leichtere Zug- und Diplast', [
        exercise('chin-r3-10', 'Chin-ups', '6–10 Wdh.', { kg: 10, gear: 'Gewichtsgürtel · Untergriff', cue: 'Schulterbreiter Untergriff, Rumpf angespannt halten. Ohne Schwung über die Stange ziehen und kontrolliert bis zur Armstreckung ablassen.' }),
        exercise('dip-10', 'Dips', '6–10 Wdh.', { kg: 10, gear: belt, cue: dipCue }),
        exercise('dragon-negative', 'Dragon-Flag-Negative', '2–4 Wdh.', { gear: 'Matte · fester Griff', cue: 'Zieh die Knie kontrolliert an, um in die obere Position zu kommen. Streck dich und senk den Körper über 3–5 Sekunden als Linie ab. Beuge bei Bedarf die Knie für einen kürzeren Hebel.', nextVariant: 'Verlängere die Absenkphase oder geh mit gerader Körperlinie etwas tiefer.' }),
        exercise('push-wide-vest-r3', 'Breite Liegestütze', 'Ziel · 6–10 Wdh.', { kg: 20, gear: 'Parallettes + Weste', cue: 'Parallettes breiter als schulterbreit auf Brusthöhe ausrichten. ' + pushCue })
      ]),
      group('kraft-4', 'Runde 4', 'Körpergewicht', [
        exercise('pull-r4-bw', 'Klimmzüge', '6–10 Wdh.', { kg: 0, gear: bodyweight, cue: pullCue, nextVariant: 'Halte die obere Position eine Sekunde.' }),
        exercise('dip-bw', 'Dips', '6–10 Wdh.', { kg: 0, gear: bodyweight, cue: dipCue, nextVariant: 'Senk dich über drei Sekunden kontrolliert ab.' }),
        exercise('reverse-crunch', 'Reverse Crunches mit gestreckten Beinen', '6–10 Wdh.', { gear: 'Matte · fester Griff hinter dem Kopf', cue: 'Greif in Rückenlage an einen fest montierten Rackpfosten oder einen ähnlich stabilen Griff. Heb die gestreckten Beine Richtung Decke und roll das Becken oben kurz ein. Senk zuerst das Becken und dann die Beine langsam ab, so weit du den unteren Rücken stabil hältst. Schultern und Kopf bleiben auf der Matte.', nextVariant: 'Senk die gestreckten Beine etwas tiefer ab, solange der Rücken stabil bleibt.' }),
        exercise('pseudo-r4', 'Pseudo Planche Push-ups', 'Ziel · 2–5 Wdh.', { kg: 0, gear: bars, cue: pseudoPress + ' Ohne Zusatzgewicht kannst du dich weiter vorlehnen, solange du die Position sauber hältst.', nextVariant: 'Verlagere die Schultern etwas weiter vor die Hände.' })
      ]),
      cooldown('kraft-cool')
    ]
  };

  const hold = (id, name, target, options) => exercise(id, name, target, { unit: 'Sek.', ...options });

  const skills = {
    id: 'skills', name: 'Skilltraining', short: 'Skills', icon: 'target',
    subtitle: '30 Minuten frei üben, danach acht feste Zusatzsätze.',
    time: 'Ca. 60–75 Min.', focus: 'Skills & Kraft',
    rule: upperBodyGear + 'Wähle deine Skillversuche frei und speichere am Ende die Dauer. Bei den Zusatzsätzen startet nach jedem abgehakten Satz die Zwei-Minuten-Pause.',
    groups: [
      warmup('skill-warm'),
      group('free-skills', 'Freie Skillversuche', '30 Min. · optional +5 Min.', [
        step('skill-block', 'Freies Skilltraining', '30 Min.', 'Wechsle nach Gefühl zwischen Handstand, Press, Planche und deinen weiteren Skills.', { unit: 'Sek.', skillTimer: true })
      ]),
      group('pike', 'Pike Push-ups', 'Füße erhöht, dann auf Parallettes', [
        exercise('pike-high', 'Pike Push-ups', '4–8 Wdh.', { set: 1, gear: 'Füße erhöht', nextVariant: 'Erhöhe die Fußauflage etwas.' }),
        exercise('pike-parallettes', 'Pike Push-ups auf Parallettes', '6–10 Wdh.', { set: 2, gear: bars + ' · Füße am Boden', nextVariant: 'Verlagere mehr Gewicht auf die Hände.' })
      ]),
      group('rows', 'Rows am Barren', 'Mit Weste, dann ohne', [
        exercise('bar-rows-20', 'Rows am Barren', '4–6 Wdh.', { set: 1, kg: 20, gear: 'Weste · Füße abgestützt', cue: 'Stütz die Füße rutschfest ab. Wähle einen tiefen, kontrollierbaren Körperwinkel und behalte ihn für vergleichbare Sätze bei.' }),
        exercise('bar-rows-bw', 'Rows am Barren', '5–8 Wdh.', { set: 2, kg: 0, gear: 'Füße abgestützt', nextVariant: 'Stell den Körper etwas flacher und nutze eine gleichbleibende Fußauflage.' })
      ]),
      group('planche-assist', 'Planche-Zusatzsätze', 'Tuck Push-ups, dann Leans', [
        exercise('tuck-planche-push', 'Tuck Planche Push-ups', '2–5 Wdh.', { set: 1, gear: bars, cue: 'Zieh die Knie an und halte die Tuck-Position während des kontrollierten Absenkens und Hochdrückens.', nextVariant: 'Öffne die Tuck-Position ein kleines Stück bei gleicher Kontrolle.' }),
        exercise('lean-reps', 'Dynamische Planche Leans', 'So viele saubere Wdh. wie möglich', { set: 2, gear: bars, cue: 'Lehn die Schultern kontrolliert nach vorn und kehr zur Ausgangsposition zurück. Das zählt als eine Wiederholung. Halte die Ellbogen gestreckt und drück die Schulterblätter aktiv auseinander. Beende den Satz, wenn du die Bewegung nicht mehr sauber schaffst.', nextVariant: 'Verlagere die Schultern etwas weiter nach vorn.' })
      ]),
      group('high', 'Klimmzüge', 'Mitteleng explosiv, dann breit', [
        exercise('high-narrow', 'High Pull-ups', '2–3 Wdh.', { set: 1, gear: 'Mitteleng', cue: 'Aus stabilem Hang maximal schnell hochziehen. Stoppe bei sinkender Zughöhe.', nextVariant: 'Peile eine etwas höhere Zughöhe bei gleicher Explosivität an.' }),
        exercise('pull-wide-skill', 'Breite Klimmzüge', '4–8 Wdh.', { set: 2, gear: 'Breiter Obergriff', cue: 'Wähle eine breite, angenehme Griffweite und zieh kontrolliert.', nextVariant: 'Halte die obere Position kurz und senk dich kontrolliert ab.' })
      ]),
      cooldown('skill-cool')
    ]
  };

  const legGroups = [
    warmup('leg-warm'),
    group('legs-a', 'Pistol Squats', '2 Sätze · je 6 Wdh. pro Bein',
      [1, 2].map(set =>
        exercise('pistol-' + set, 'Pistol Squats', '6 Wdh. je Bein', { set, kg: 0, progression: 'pistol', cue: 'Mach in jedem Satz beide Seiten. Protokolliere die Wiederholungen der schwächeren Seite.' })
      )),
    group('leg-lsit', 'L-Sit auf Parallettes', 'Beinheben, 2 Min. Pause, dann Haltezeit', [
      exercise('lsit-raises', 'L-Sit-Beinheben', 'Saubere Wdh. zählen', { set: 1, gear: bars, cue: 'Geh in den L-Sit. Heb die gestreckten Beine kontrolliert etwas höher und senk sie zurück in den L-Sit. Das zählt als eine Wiederholung.' }),
      hold('lsit-record', 'L-Sit halten', 'Auf Rekordzeit', { set: 2, gear: bars, bestHold: true, cue: 'Halte die Beine möglichst waagerecht. Stoppe die Zeit, sobald du die Position nicht mehr sauber halten kannst. Deine erste gespeicherte Zeit setzt die Marke.' })
    ]),
    group('legs-b', 'Kreuz-Kniebeugen', '2 Sätze · mit Gewichtsweste',
      [1, 2].map(set =>
        exercise('curtsy-' + set, 'Kreuz-Kniebeugen', '6–10 Wdh. je Bein', { set, kg: 20, progression: 'curtsy', gear: vest, cue: 'Setz ein Bein schräg nach hinten und geh kontrolliert runter. Wähle eine kürzere Kreuzung oder einen geraden Rückwärtsschritt, wenn das Standbein instabil wird.' })
      )),
    group('legs-plank', 'Unterarmstütz', '1 Satz · auf Rekordzeit', [
      hold('plank-record', 'Unterarmstütz auf Zeit', 'Auf Rekordzeit', { bestHold: true, cue: 'Ellbogen direkt unter die Schultern, Unterarme nach vorn. Spann Bauch und Gesäß an, halte Kopf, Rumpf und Beine in einer Linie und atme ruhig. Stoppe die Zeit, wenn die Hüfte absinkt. Deine erste gespeicherte Zeit setzt die Marke.' })
    ]),
    group('bike', 'Fahrrad', 'Zwift · Oh Hill No', [
      step('grade-time', 'The Grade · Zeitfahrt', '1 Anstieg · Segmentzeit am Gipfel', 'Trag am Gipfel die The-Grade-Segmentzeit aus Zwift ein.', {
        unit: 'Zeit', rideMode: 'time', reference: 1125.1
      }),
      step('hill-pulse', 'Oh Hill No · Pulsfahrt', '2 Runden · Zielpuls 132 bpm', 'Orientiere dich an 130–135 bpm. Fahr locker genug, dass du noch in ganzen Sätzen sprechen kannst.', {
        unit: 'bpm', extraUnit: 'Min.', rideMode: 'pulse'
      })
    ]),
    group('stretch', 'Ganzkörper-Dehnung', 'Nach dem Radfahren · 8–12 Min.', [
      step('stretch-legs', 'Ganzkörper dehnen', 'Je 20–40 Sek.', 'Dehne Waden, vordere und hintere Oberschenkel, Hüftbeuger, Gesäß, Brust, Schultern und seitlichen Rücken. Gehe bis zu einem leichten Zug und atme ruhig.')
    ])
  ];

  const legs = {
    id: 'beine', name: 'Beine, Bauch & Rad', short: 'Beine & Rad', icon: 'bike',
    subtitle: 'Pistol Squats, L-Sit, Kreuz-Kniebeugen und Unterarmstütz. Danach Zwift und Ganzkörper-Dehnung.',
    time: 'Ca. 25–35 Min. + Rad', focus: 'Unterkörper & Rumpf',
    rule: 'Für die Beinübungen eng anliegende Kniebandagen zum Warmhalten anziehen. ' + upperBodyGear + 'Bei Zwift wechseln sich The Grade auf Zeit und zwei Oh-Hill-No-Runden nach Puls ab.',
    groups: legGroups
  };

  function cellarGroup(id, name, target, sets, { gear, cue, kg = '', stage, loadLabel = 'Gewicht (kg)' }) {
    const perSide = target.endsWith('je Seite');
    const summary = sets + (sets === 1 ? ' Satz' : ' Sätze') + (perSide ? ' je Seite' : '');
    return group(id, name, summary, Array.from({ length: sets }, (_, index) =>
      exercise(id + '-' + (index + 1), name, target, {
        set: index + 1, rest: 150, restRange: '2:30 Min.', gear, cue,
        kg, stage, loadLabel, progression: id
      })
    ));
  }

  const cellar = {
    id: 'keller', name: 'Kellertraining', short: 'Keller', icon: 'dumbbell',
    subtitle: 'Schweres Rudern zuerst, danach Schultern, Bauch und Bizeps.',
    time: 'Ca. 60–75 Min.', focus: 'Rücken, Schultern, Bauch & Bizeps',
    rule: upperBodyGear + 'Nach jedem abgehakten Arbeitssatz starten 2:30 Minuten Pause. Bei einarmigen Übungen trainierst du beide Seiten vor dem Abhaken und trägst die Wiederholungen der schwächeren Seite ein.',
    groups: [
      warmup('keller-warm'),
      cellarGroup('tbar', 'Brustgestützte T-Bar Rows', '6–10 Wdh.', 2, {
        gear: 'Bank 60° · Grip-Matte · kurze Ergogriffe',
        loadLabel: 'Scheiben (kg)',
        cue: 'Stell die Bank auf die rutschfeste Matte und richte ihre Position mit einem leichten Satz ein. Nutz die kurzen Griffe am Hauptgriff und führ die Ellbogen etwas nach außen. Lass die Brust auf der Bank und zieh die Schultern nicht hoch.'
      }),
      cellarGroup('cable-row', 'Einarmiges Kabelrudern von oben', '8–12 Wdh. je Seite', 2, {
        stage: 7, kg: 0, gear: 'Bank 80° · Rolle ganz oben · Neutralgriff · Zughilfe',
        cue: 'Stabil sitzen, den Griff neutral fassen und den Ellbogen eng nach unten zur Hüfte ziehen. Halte den Oberkörper ruhig und die Schulter tief. Wechsle die Seite vor der Satzpause.'
      }),
      cellarGroup('barbell-press', 'Schulterdrücken mit Langhantel', '6–10 Wdh.', 2, {
        kg: 50, loadLabel: 'Gesamtgewicht inkl. Stange (kg)', gear: 'Rack · Ablage auf 14',
        cue: 'Wärm dich mit leichteren Sätzen auf und trag dein tatsächliches Arbeitsgewicht inklusive Stange ein. Führ die Stange vor dem Gesicht nach oben und halte Rumpf und Becken stabil.'
      }),
      cellarGroup('cable-lateral', 'Einarmiges Seitheben am Kabel', '10–15 Wdh. je Seite', 2, {
        stage: 1, kg: 2.5, gear: 'Rolle auf Hüfthöhe · Manschette am Handgelenk',
        cue: 'Stell dich etwa einen Meter vom Turm weg und stütz die freie Hand am Oberschenkel ab. Heb den Arm zügig ohne Schwung und senk ihn kontrolliert. Halte den Rumpf ruhig und zieh die Schulter nicht hoch. Wechsle den Turm für die andere Seite. Die Startlast entspricht Stufe 1 plus zwei Scheiben à 1,25 kg. Steigere in kleinen Schritten.'
      }),
      cellarGroup('cable-reverse', 'Reverse Fly am Kabel', '12–20 Wdh.', 1, {
        stage: 1, kg: 0, gear: 'Beide Türme · vorletzte obere Position auf Kopfhöhe',
        cue: 'Stell beide Türme auf dieselbe Stufe ein. Zieh die fast gestreckten Arme unter Spannung leicht nach oben und hinten auseinander. Halte dabei die Schultern tief. Die Lastangaben gelten je Turm.'
      }),
      cellarGroup('cable-crunch', 'Schwere Kabelcrunches', '8–15 Wdh.', 2, {
        stage: 12, kg: 0, gear: 'Rolle ganz oben · Grip-Matte',
        cue: 'Knie auf der Grip-Matte und halte den Griff ruhig. Roll den Oberkörper über den Bauch ein und geh kontrolliert zurück. Halte die Hüfte dabei möglichst ruhig.'
      }),
      cellarGroup('hammer-curl', 'Alternierende Hammercurls', '8–12 Wdh. je Seite', 2, {
        kg: 15, loadLabel: 'Je Kurzhantel (kg)', gear: 'Bank 60° · vorletzte Position',
        cue: 'Sitz stabil an der Lehne. Curl abwechselnd mit neutralem Griff und senk jede Hantel kontrolliert ab.'
      }),
      cellarGroup('cable-curl', 'Kabelcurls mit SZ-Stange', '10–15 Wdh.', 2, {
        stage: 9, kg: 0, gear: 'Rolle ganz unten · SZ-Stange sobald verfügbar',
        cue: 'Steh aufrecht und halte die Oberarme nahe am Oberkörper, leicht davor. Beuge die Ellbogen ohne Schwung und senk die Stange kontrolliert.'
      })
    ]
  };

  window.winterPlan = {
    days: [strength, skills, legs, cellar]
  };
})();
