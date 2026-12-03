'use strict';
// User-facing inventory of implemented capabilities. Keep this list current when shipping features.
const FEATURE_CATALOGUE=[
 {view:'path',title:'Practice path',description:'Know what to practise next, and see how far you have come.',items:[
 '24 short steps in six stages, from tuning up to a first solo over a backing track, then on to new scales and Legends studies.',
 'Each step says what to do, how long it takes and how to tell when it is done.',
 'Opening a step sets up its lesson for you: the right scale, chord progression, rhythm pattern, lick speed or backing track.',
 'A bar above and below the lesson shows the current step, with Done · next step and a link back to the path.',
 'Tick steps yourself; see the next step, the steps done, the practice time left and the days practised in the last seven.',
 'Progress is saved in your browser on your device only. Nothing is uploaded, and you can clear it at any time.',
 'Home shows a Start or Continue button for the next step.'
 ]},
 {view:'scales',title:'Scale explorer',description:'See, hear and play the notes in a scale.',items:[
 'All 12 root notes, with key-aware note spelling and a choice of note names or scale degrees.',
 'Seven major-scale modes, major and minor pentatonic, minor blues and harmonic minor: 11 scale choices.',
 'Root-position shapes or frets 0–12, with root and characteristic-note highlighting.',
 'Clickable fretboard notes with pitch playback and frequency display; keyboard activation with Enter or Space.',
 'Two-octave ascending tabs, a readable string-and-fret note list, and up-and-down scale playback.',
 'A sustained root drone, scale explanations, chord-fit guidance and practice prompts.'
 ]},
 {view:'harmony',title:'Harmony essentials',description:'Understand how intervals become chords.',items:[
 'Major and natural-minor keys in all 12 roots, with seven diatonic triads per key.',
 'Select and hear a chord; inspect its constituent notes, quality and Roman numeral.',
 'Semitone, tone and octave explanations; major, minor and diminished triad formulas.',
 'Major-seventh, dominant-seventh, minor-seventh and half-diminished chord reference with suggested scales.',
 'Guidance on tension, resolution, voice leading and the major V in a minor key.'
 ]},
 {view:'progressions',title:'Chord progressions',description:'Hear the harmony move and learn what to play over it.',items:[
 'Six patterns: pop foundation, doo-wop circle, minor anthem, 12-bar blues, Mixolydian loop and jazz ii7–V7–Imaj7.',
 'Transpose each pattern through all 12 roots; see chord names, Roman numerals and bar numbers.',
 'Hear individual chords or loop the progression, with active-bar highlighting and a 50–140 BPM tempo control.',
 'Explanations of harmonic movement and scale choices, with direct links into the Scale explorer.',
 'Song examples and linked lessons where available; playback demonstrates the practice harmony.'
 ]},
 {view:'modes',title:'Modes & genres',description:'Compare the seven modes and find a sound to explore.',items:[
 'Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian and Locrian, with interval formulas and tonal-character explanations.',
 'Filter suggestions by blues, funk & soul, rock & metal, pop & folk, jazz or ambient.',
 'Choose a root, inspect suggested chord contexts and open that mode in the Scale explorer.',
 'Parallel-mode comparison guidance and a practical lesson on Mixolydian and minor pentatonic over blues.',
 'Direct access to the blues progression in A and further-reading links.'
 ]},
 {view:'jam',title:'Jam room',description:'Improvise over a backing loop with a live note guide.',items:[
 'Four original arranged backing tracks with fixed keys/tempos, plus six transposable progressions with a 50–140 BPM control.',
 'Slow minor blues, Texas shuffle, blues rock and clean funk tracks; guitar/bass/drum levels, four-click count-ins and MP3 downloads. Transposable loops offer straight/shuffle grooves and three guitar tones.',
 'CC0 multisampled guitar, bass and acoustic drums, with independent bass and drum switches.',
 'A live fretboard separating the current chord root, other chord tones and surrounding scale notes.',
 'Four note strategies: follow each chord, use the parent scale, tonic minor pentatonic or tonic blues scale.',
 'Current chord, suggested notes and active progression-bar display, plus phrasing and space challenges.'
 ]},
 {view:'licks',title:'Blues licks',description:'Four original Gary Moore-inspired A-minor studies.',items:[
 'The soaring question, The blue-note climb, The velvet answer and The midnight peak, at original tempos of 76–88 BPM.',
 'Two-bar tabs in 4/4, eighth-note counting, note-duration bars and playback highlighting.',
 'Bends, bend releases, vibrato, hammer-ons and pull-offs, with technique guidance and a note-by-note timing list.',
 'Four-beat count-in, 60%, 75% or 100% practice speed without changing pitch, and looping with a one-bar gap.',
 'Optional A-minor backing, singing lead / warm crunch / clean electric sound choices and stereo WAV downloads.'
 ]},
 {view:'rhythm',title:'Rhythm & beats',description:'Read note lengths, count steadily and practise the attacks.',items:[
 '4/4 time, beat versus rhythm and BPM explanations, with UK and US note names.',
 'Whole, half, quarter, eighth and sixteenth notes: symbols, beat lengths, counting and playable demonstrations.',
 'Quarter rests, counting through silence and an introduction to the difference between straight eighths and shuffle.',
 'Rhythm library: 21 rhythms in 2/4, 3/4, 4/4, 6/8 and 12/8, from the five basic patterns to genre styles such as the 4/4 blues shuffle, 4/4 power ballad, old-style reggae skank, tresillo, funk 16ths, 3/4 waltz, 2/4 polka, 6/8 jig and 12/8 slow blues.',
 'Choose a time signature, then a rhythm. Each shows its notation (with dotted notes and rests), count, style, where you hear it and how to count it; swung rhythms are marked.',
 '40–220 BPM tempo with –/+, slider and tap tempo; clicks accented by time signature; count-in bar on or off; 1, 2, 4 or 8 bars, or loop until you press Stop (for soloing over a rhythm); animated counting and note highlighting.',
 'Sound kit: play the rhythm on woodblock, clave, cowbell, rim click, snare, hi-hat or a guitar note (or off), and choose the click: beep, woodblock, rim click, cowbell, hi-hat, kick or off. Your choices are saved in this browser.',
 'Tap or Space-key practice against the metronome, with matched attacks, missed notes, extra taps and average timing difference.',
 'One-note guitar practice prompts and a link to Legends; tap feedback notes the effect of device audio latency.'
 ]},
 {view:'legends',title:'Legends',description:'Ten phrasing studies, including five faster challenges, with linked player lessons.',items:[
 'SRV: Shuffle and sting — long–short eighths, accented bends and an A7 major-third resolution.',
 'Hendrix: Chord-fragment conversation — triplet double-stops and a moving voice inside a chord.',
 'Page: The triplet engine — a repeating hammer-on/pull-off cell and a descending answer.',
 'Clapton: Repeat, then resolve — a straight sixteenth-note figure and blues-to-major-third movement.',
 'Moore: Sustain, burst, resolve — wide delayed vibrato, silence, a faster run and slide resolution.',
 'Five additional fast studies at 112–140 BPM: Texas quick-step, Double-stop sprint, Triplet cascade, Cross-string turnaround and High-wire burst, with 60%, 75% and full-speed practice.',
 'Three adapted public-domain motifs with credits, linked artist lessons and free publisher sources for actual song excerpts.',
 'Readable beat panels on phones; synchronized highlighting, count-in, slower playback, loop gaps, appropriate A7/A-minor backing, tone and WAV downloads.'

 ]},
 {view:'listen',title:'Fretwise listens',description:'Trial: tune your guitar, or play a note and the app hears it.',items:[
 'A tuner for standard tuning (E A D G B E): finds the open string you play, shows a needle and how many cents flat or sharp it is, and says when to tighten or loosen.',
 'Tap any of the six strings in the tuner to hear its reference note.',
 'Asks for A, C or E and shows where to play it on a small fretboard; any octave counts.',
 'Listens through the microphone with phone voice processing switched off, and shows the note it heard and how in tune it is.',
 'Confirms a match once the note is held; says when it can’t hear clearly instead of marking you wrong.',
 'Hear the target note through headphones, skip to a new note, and see how many you matched first time.',
 'Sound is analysed on your device only. Nothing is recorded or uploaded.'
 ]},
 {title:'Metronome',description:'A steady click for practising scales, and songs with no backing track.',items:[
 'Open it from the Metronome button in the audio bar at the bottom of every page.',
 'Tempo from 40 to 220 BPM with – and + buttons, a slider and tap tempo.',
 'Time signatures 2/4, 3/4, 4/4, 5/4, 6/8, 7/8 and 12/8. Beat 1 is accented, and each group in 6/8, 7/8 and 12/8 has a lighter accent.',
 'Choose Beep, Woodblock, Rim click, Cowbell, Hi-hat, Kick or Off. The beat lights still work with sound off. Changing the sound stops playback.',
 'A light for each click shows where you are in the bar.',
 'It keeps going when you change section or key, and stops when you play anything else or press Stop audio.',
 'Your last tempo, time signature and click sound are remembered in your browser on this device.'
 ]},
 {title:'Sound engine',description:'The audio tools used across the studio.',items:[
 '150 bundled CC0 samples: 82 guitar, 36 bass and 32 drum samples. Instrument banks load separately; sound credits and source licenses are retained.',
 'Amp and cabinet EQ, warm-crunch drive, compression, sustain and delay for expressive lick playback.',
 'Soft/hard note layers, alternating recorded takes and real guitar release sounds, plus rendered bends, vibrato, slides, softer legato attacks and simultaneous notes.',
 'Tempo changes preserve pitch; lick WAV exports include the count-in, selected sound, optional backing and delay tail.',
 'Audio starts after a user action and stops when changing sections, hiding the page or leaving it. The metronome is the one exception to changing sections: it keeps going.'
 ]},
 {title:'Navigation & access',description:'Features that make the studio usable on different devices.',items:[
 'A homepage practice path card and cards for all ten sections, an independently scrolling desktop sidebar and a Sections side panel on phones and narrow windows.',
 'Direct section links, browser Back/Forward, a current-section breadcrumb and highlighted navigation. The phone menu supports Escape, keyboard focus and touch dismissal.',
 'Skip-to-lesson link, visible keyboard focus, accessible diagram labels and playback status announcements.',
 'Reduced-motion support and text note lists alongside visual tabs.',
 'Sound credits and theory references open from the site; the Release list is available from navigation and the footer.'
 ]},
 {title:'Assistant scale setup',description:'Optional support in browsers that expose assistant tools.',items:[
 'A supported browser assistant can select a root and scale and open the Scale explorer.',
 'Returns note names and string/fret positions; this action does not start audio.'
 ]}
];
const RELEASE_HISTORY=[
 {version:9,date:'2026-10-26',label:'26 October 2026',title:'Five faster Legends studies',changes:['Added one original faster study for each legend: SRV, Hendrix, Page, Clapton and Moore, at 112–140 BPM.','Added fast shuffle, double-stop fills, cascading triplets, cross-string sixteenths and high-register bursts, with tabs and technique tips.','Reused pitch-preserving practice speeds, count-ins, loop gaps, A7/A-minor backing and WAV downloads for all ten studies.']},
 {version:8,date:'2026-10-14',label:'14 October 2026',title:'Multisampled instruments & arranged backing tracks',changes:['Replaced the small General MIDI bank with 150 compact CC0 guitar, bass and acoustic-drum samples.','Added soft/hard note layers, alternate takes, guitar string-release sounds and stronger lead/crunch processing.','Added four original backing arrangements: After midnight, Dusty road shuffle, Open road and Pocket conversation.','Added continuous, synchronized guitar/bass/drum stems, live instrument levels, count-ins, track downloads and chord-following note guides.','Preserved transposable loops and upgraded their drums to the sampled acoustic kit.','Added reproducible sample-preparation and backing-render scripts, source provenance and retained CC0 licenses.']},
 {version:7,date:'2026-10-14',label:'14 October 2026',title:'Phone practice & distinct Legends phrasing',changes:['Added a persistent Stop button and audio status in every section, plus audio priming on the original tap.','Lick loops now schedule against the audio clock; highlights also follow audio time.','Changed phone tabs to readable beat panels and improved touch targets, safe-area spacing and active navigation visibility.','Reworked all five Legends studies with shuffle, triplets, double-stops, sixteenth-note cells and expressive bends/slides.','Credited three public-domain motifs and linked player lessons and actual song-tab sources.','Matched A7 or A-minor backing to each study and preserved export settings while WAV audio renders.']},
 {version:6,date:'2026-10-12',label:'12 October 2026',title:'Release list & complete feature catalogue',changes:['Added this Release list to navigation and the footer.','Documented all eight learning sections, the shared sound engine, navigation and optional assistant scale setup.','Added links from the catalogue to each learning section and recorded the earlier releases.']},
 {version:5,date:'2026-10-12',label:'12 October 2026',title:'Rhythm & beats + Legends',changes:['Added note lengths, 4/4 counting, rests, audio demonstrations and five rhythm patterns.','Added tap practice with timing feedback and a 40–120 BPM tempo control.','Added five original SRV-, Hendrix-, Page-, Clapton- and Moore-inspired licks.','Added double-stop tab and audio support; extended lick playback and WAV export to Legends.']},
 {version:4,date:'2026-10-12',label:'12 October 2026',title:'Sampled guitar & bass audio',changes:['Replaced the earlier guitar-like synthesis with a bundled sampled guitar and bass bank.','Added singing lead, warm crunch and clean electric sounds with EQ, sustain, compression and delay.','Updated Jam Room accompaniment and lick playback, including bends, vibrato and WAV exports.','Added sample-source credits.']},
 {version:3,date:'2026-10-12',label:'12 October 2026',title:'Expressive blues licks',changes:['Added four original, moderate-speed A-minor blues-rock licks.','Added rhythmic tabs, technique tips, note timing and playback highlighting.','Added count-in, slower practice speeds, loop gaps, optional backing and WAV downloads.']},
 {version:2,date:'2026-09-15',label:'15 September 2026',title:'Interactive Jam Room',changes:['Added progression backing loops, tempo, straight/shuffle options and rhythm-section controls.','Added live chord-tone highlighting and selectable note strategies.','Added a guitar-like browser audio engine, later upgraded to samples in Release 4.']},
 {version:1,date:'2026-09-15',label:'15 September 2026',title:'The theory studio',changes:['Launched Scale explorer, Harmony essentials, Chord progressions and Modes & genres.','Added 12 roots, 11 scales, two-octave tabs, note and chord playback and a root drone.','Added six progression patterns, mode/genre filters, practice guidance, responsive layouts and keyboard access.']}
];
function releasesView(){return intro()+`<section class="panel practice"><div class="panel-head"><div><span class="eyebrow">CURRENT RELEASE · ${RELEASE_HISTORY[0].label.toUpperCase()}</span><h2 style="margin-top:8px">Everything you can practise today.</h2></div><span class="badge">Release ${RELEASE_HISTORY[0].version}</span></div><p>A complete catalogue of the features implemented in Fretwise, followed by the release history. Open a section to try it.</p><div class="release-stats">${[[ROOTS.length,'keys'],[Object.keys(SCALES).length,'scales'],[PROGS.length,'progressions'],[BLUES_LICKS.length+LEGEND_LICKS.length,'practice licks']].map(([n,label])=>`<div><strong>${n}</strong><span>${label}</span></div>`).join('')}</div><button class="text-link" id="release-history-jump">Jump to release history ↓</button></section><section class="panel"><div class="panel-head"><div><span class="eyebrow">AVAILABLE NOW</span><h2 style="margin-top:8px">Complete feature catalogue</h2></div></div><p class="tiny">Expand a heading to see its features. Use Open to try a lesson.</p><div class="release-catalogue">${FEATURE_CATALOGUE.map(group=>`<details class="release-feature"><summary><span>${group.title}</span><small>${group.description}</small></summary><ul>${group.items.map(item=>`<li>${item}</li>`).join('')}</ul>${group.view?`<button class="btn small" data-view="${group.view}">Open ${group.title} →</button>`:''}</details>`).join('')}</div></section><section id="release-history" class="release-history" aria-label="Release history"><div class="panel-head"><div><span class="eyebrow">WHAT CHANGED</span><h2 style="margin-top:8px">Release history</h2></div></div>${RELEASE_HISTORY.map((r,i)=>`<article class="panel release-entry"><div class="release-meta"><span class="badge">Release ${r.version}${i===0?' · current':''}</span><time datetime="${r.date}">${r.label}</time></div><h3>${r.title}</h3><ul>${r.changes.map(c=>`<li>${c}</li>`).join('')}</ul></article>`).join('')}</section>`;}

document.addEventListener('click',e=>{if(e.target.closest('#release-history-jump'))document.getElementById('release-history')?.scrollIntoView();});
