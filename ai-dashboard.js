/**
 * CARMELO PINIZZOTTO - ANTIGRAVITY 2.0
 * Custom Interactive AI Operations Dashboard & SVG Charts
 * Clean-room vanilla JS implementation (zero third-party libraries)
 */

(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const MODES = {
    manual: {
      key: 'manual',
      label: 'Prima — Processo Manuale',
      shortLabel: 'Prima (Manuale)',
      color: '#64748b',
      stroke: '#94a3b8',
      badgeClass: 'is-manual',
      qualityLabel: 'Frammentato & Lento'
    },
    generic: {
      key: 'generic',
      label: 'Prompt Generico',
      shortLabel: 'Prompt Generico',
      color: '#f59e0b',
      stroke: '#fbbf24',
      badgeClass: 'is-generic',
      qualityLabel: 'Parziale / Da Verificare'
    },
    structured: {
      key: 'structured',
      label: 'Dopo — Prompt Strutturato I.A.',
      shortLabel: 'Prompt Strutturato I.A.',
      color: '#00d2ff',
      stroke: '#38bdf8',
      badgeClass: 'is-structured',
      qualityLabel: 'Strutturato & Azionabile'
    }
  };

  const PHASES = [
    { key: 'raccolta', shortLabel: '1. Raccolta', fullLabel: 'Raccolta Dati & Segnalazioni' },
    { key: 'verifica', shortLabel: '2. Verifica', fullLabel: 'Verifica & Incrocio Documentale' },
    { key: 'decisione', shortLabel: '3. Decisione', fullLabel: 'Priorità & Scelta Operativa' },
    { key: 'output', shortLabel: '4. Output', fullLabel: 'Output & Azione Operativa' }
  ];

  const MONTHS = ['Mese 1', 'Mese 2', 'Mese 3', 'Mese 4', 'Mese 5', 'Mese 6'];

  const SCENARIOS = {
    'manutenzione-flotta': {
      id: 'manutenzione-flotta',
      category: 'Fleet & Maintenance Ops',
      title: 'Manutenzione Flotta & Fermo Mezzi',
      description: 'Triage delle segnalazioni guasti, confronto preventivi officine, controllo scadenze tagliandi/revisioni e assegnazione mezzi sostitutivi.',
      phases: {
        manual: [48, 52, 35, 30],
        generic: [24, 34, 22, 18],
        structured: [5, 6, 4, 3]
      },
      trend: {
        manual: {
          efficiency: [41, 42, 40, 41, 39, 41],
          hoursSaved: [0, 0, 0, 0, 0, 0],
          costAvoided: [0, 0, 0, 0, 0, 0]
        },
        generic: {
          efficiency: [54, 58, 60, 61, 60, 62],
          hoursSaved: [11, 14, 15, 16, 15, 17],
          costAvoided: [520, 640, 680, 710, 670, 740]
        },
        structured: {
          efficiency: [68, 76, 82, 86, 89, 92],
          hoursSaved: [26, 33, 38, 42, 45, 48],
          costAvoided: [1180, 1490, 1720, 1860, 1950, 2120]
        }
      },
      kpis: {
        manual: [
          { label: 'Tempo Ciclo Processo', value: '165 min', baseline: 'Baseline manuale: 165 min', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Errori / Rilavorazioni', value: '14.0%', baseline: 'Baseline manuale: 14.0%', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Fermo Mezzi Medio', value: '6.4 h/sett', baseline: 'Baseline manuale: 6.4 h/sett', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Risparmio Stimato', value: '€ 0 / mese', baseline: 'Baseline manuale: € 0 / mese', delta: '0% lift', deltaTone: 'baseline' }
        ],
        generic: [
          { label: 'Tempo Ciclo Processo', value: '98 min', baseline: 'vs 165 min manuale', delta: '-41%', deltaTone: 'moderate' },
          { label: 'Errori / Rilavorazioni', value: '8.5%', baseline: 'vs 14.0% manuale', delta: '-39%', deltaTone: 'moderate' },
          { label: 'Fermo Mezzi Medio', value: '4.1 h/sett', baseline: 'vs 6.4 h/sett manuale', delta: '-36%', deltaTone: 'moderate' },
          { label: 'Risparmio Stimato', value: '€ 680 / mese', baseline: 'vs € 0 / mese manuale', delta: '+35% resa', deltaTone: 'moderate' }
        ],
        structured: [
          { label: 'Tempo Ciclo Processo', value: '18 min', baseline: 'vs 165 min manuale', delta: '-89%', deltaTone: 'positive' },
          { label: 'Errori / Rilavorazioni', value: '1.5%', baseline: 'vs 14.0% manuale', delta: '-89%', deltaTone: 'positive' },
          { label: 'Fermo Mezzi Medio', value: '1.1 h/sett', baseline: 'vs 6.4 h/sett manuale', delta: '-83%', deltaTone: 'positive' },
          { label: 'Risparmio Stimato', value: '€ 1.950 / mese', baseline: 'vs € 0 / mese manuale', delta: 'Top Impact', deltaTone: 'positive' }
        ]
      },
      workbench: {
        manual: {
          tags: [
            { text: 'Nessun prompt I.A.', tone: 'muted' },
            { text: 'Email & Telefonate sparse', tone: 'muted' },
            { text: 'Foglio Excel non sincronizzato', tone: 'muted' }
          ],
          prompt: 'Workflow manuale tradizionale:\n1. Lettura segnalazioni WhatsApp / email autisti.\n2. Ricerca manuale storico veicolo e scadenze in cartelle diverse.\n3. Telefonate alle officine per disponibilità e confronto preventivi su fogli separati.\n4. Aggiornamento manuale turno mezzi sostitutivi.',
          outputSummary: 'Riepilogo frammentato soggetto a dimenticanze, ritardi nella conferma officina e sovrapposizioni sui mezzi di scorta.',
          outputType: 'list',
          outputTone: 'manual',
          items: [
            'Segnalazione furgone FG-482KT ferma in casella email da 4 ore prima della presa in carico.',
            'Preventivo officina non confrontato con lo storico interventi precedenti (rischio doppio ricambio).',
            'Nessun avviso automatico su revisione in scadenza tra 9 giorni per mezzo pesante.'
          ]
        },
        generic: {
          tags: [
            { text: 'Senza ruolo operativo', tone: 'warn' },
            { text: 'Nessuna soglia o formato', tone: 'warn' },
            { text: 'Output discorsivo generico', tone: 'warn' }
          ],
          prompt: 'Prompt usato:\n"Ho alcuni furgoni da sistemare in officina questa settimana. Come posso organizzare la manutenzione e risparmiare sui preventivi?"',
          outputSummary: 'Risposta teorica ma inutilizzabile direttamente in sala operativa: mancano targhe, priorità di fermo e confronto numerico.',
          outputType: 'list',
          outputTone: 'warn',
          items: [
            '"Valuta sempre più preventivi da diverse officine locali per confrontare i prezzi."',
            '"Tieni un calendario aggiornato dei tagliandi per evitare fermi improvvisi."',
            'Manca completamente la classifica di urgenza sui mezzi attivi e il piano sostituzioni.'
          ]
        },
        structured: {
          tags: [
            { text: 'Ruolo: Fleet Operations Manager', tone: 'primary' },
            { text: 'Contesto: Dati Flotta + Officine', tone: 'primary' },
            { text: 'Vincoli: SLA & Budget', tone: 'primary' },
            { text: 'Output: Tabella Priorità + Azioni', tone: 'primary' }
          ],
          prompt: 'RUOLO: Agisci come Fleet Operations Specialist.\nCONTESTO: Analizza le 14 segnalazioni giornaliere (QR autisti + preventivi officina allegati).\nVINCOLI: Dai priorità ai guasti bloccanti/sicurezza, confronta i preventivi con il costo medio storico (€/ora manodopera <= € 52), segnala revisioni < 15 giorni.\nOUTPUT: Tabella con [Targa | Urgenza | Anomalia Preventivo | Mezzo Sostitutivo | Azione Immediata].',
          outputSummary: 'Matrice decisionale pronta per l’invio ordini: anomalie di preventivo isolate in pochi secondi e mezzi sostitutivi già abbinati.',
          outputType: 'table',
          headers: ['Mezzo', 'Priorità', 'Verifica Preventivo', 'Azione Immediata'],
          rows: [
            ['FG-482KT', { text: 'ALTA', tone: 'high' }, 'Manodopera +24% vs storico', 'Richiedi sconto Officina Nord; assegna muletto #04'],
            ['TR-915LM', { text: 'MEDIA', tone: 'med' }, 'In linea (€ 490 tagliando)', 'Conferma fermo venerdì 14:30 post-consegne'],
            ['VE-204PR', { text: 'OK', tone: 'ok' }, 'Revisione tra 9 gg', 'Prenota collaudo automatico + alert autista QR']
          ]
        }
      }
    },

    'rotte-carburante': {
      id: 'rotte-carburante',
      category: 'Route & Cost Control',
      title: 'Rotte, Carte Carburante & Anomalie Costi',
      description: 'Incrocio automatico tra km percorsi, rifornimenti carte carburante, transiti Telepass e permessi ZTL per individuare sprechi e fuori rotta.',
      phases: {
        manual: [42, 46, 28, 24],
        generic: [22, 28, 18, 14],
        structured: [4, 5, 3, 3]
      },
      trend: {
        manual: {
          efficiency: [44, 43, 45, 44, 43, 44],
          hoursSaved: [0, 0, 0, 0, 0, 0],
          costAvoided: [0, 0, 0, 0, 0, 0]
        },
        generic: {
          efficiency: [56, 60, 61, 63, 62, 64],
          hoursSaved: [10, 13, 14, 15, 15, 16],
          costAvoided: [580, 690, 720, 750, 730, 790]
        },
        structured: {
          efficiency: [70, 78, 84, 88, 91, 94],
          hoursSaved: [24, 30, 35, 39, 42, 45],
          costAvoided: [1420, 1780, 1980, 2150, 2240, 2410]
        }
      },
      kpis: {
        manual: [
          { label: 'Tempo Ciclo Verifica', value: '140 min', baseline: 'Baseline manuale: 140 min', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Anomalie Non Rilevate', value: '12.5%', baseline: 'Baseline manuale: 12.5%', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Spreco Carburante Stimato', value: '8.2%', baseline: 'Baseline manuale: 8.2%', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Risparmio Stimato', value: '€ 0 / mese', baseline: 'Baseline manuale: € 0 / mese', delta: '0% lift', deltaTone: 'baseline' }
        ],
        generic: [
          { label: 'Tempo Ciclo Verifica', value: '82 min', baseline: 'vs 140 min manuale', delta: '-41%', deltaTone: 'moderate' },
          { label: 'Anomalie Non Rilevate', value: '7.4%', baseline: 'vs 12.5% manuale', delta: '-41%', deltaTone: 'moderate' },
          { label: 'Spreco Carburante Stimato', value: '5.4%', baseline: 'vs 8.2% manuale', delta: '-34%', deltaTone: 'moderate' },
          { label: 'Risparmio Stimato', value: '€ 740 / mese', baseline: 'vs € 0 / mese manuale', delta: '+34% resa', deltaTone: 'moderate' }
        ],
        structured: [
          { label: 'Tempo Ciclo Verifica', value: '15 min', baseline: 'vs 140 min manuale', delta: '-89%', deltaTone: 'positive' },
          { label: 'Anomalie Non Rilevate', value: '1.2%', baseline: 'vs 12.5% manuale', delta: '-90%', deltaTone: 'positive' },
          { label: 'Spreco Carburante Stimato', value: '1.6%', baseline: 'vs 8.2% manuale', delta: '-80%', deltaTone: 'positive' },
          { label: 'Risparmio Stimato', value: '€ 2.240 / mese', baseline: 'vs € 0 / mese manuale', delta: 'Top Impact', deltaTone: 'positive' }
        ]
      },
      workbench: {
        manual: {
          tags: [
            { text: 'Controllo CSV a campione', tone: 'muted' },
            { text: 'Incrocio manuale Telepass', tone: 'muted' },
            { text: 'Verifica tardiva a fine mese', tone: 'muted' }
          ],
          prompt: 'Workflow manuale tradizionale:\n1. Esportazione CSV portale carte carburante e portale Telepass.\n2. Filtro manuale in Excel per targa e controllo a vista dei litri.\n3. Verifica saltuaria dei passaggi in ZTL o pedaggi fuori tratta.',
          outputSummary: 'Le anomalie emergono solo a consuntivo mensile, quando i costi extra o i rifornimenti fuori orario sono già consolidati.',
          outputType: 'list',
          outputTone: 'manual',
          items: [
            'Doppio rifornimento ravvicinato su targa MI-774ZX individuato con 22 giorni di ritardo.',
            'Transito ZTL Area C privo di rinnovo permesso rilevato solo alla ricezione del verbale.',
            '3 ore perse a riconciliare scontrini cartacei e report mensili.'
          ]
        },
        generic: {
          tags: [
            { text: 'Nessuna formula/soglia', tone: 'warn' },
            { text: 'Colonne dati non mappate', tone: 'warn' },
            { text: 'Suggerimenti generici', tone: 'warn' }
          ],
          prompt: 'Prompt usato:\n"Analizza questi costi carburante e dimmi come consumare meno sui furgoni aziendali."',
          outputSummary: 'Elenco di consigli standard di guida ecologica senza intercettare discrepanze tra chilometraggio, litri e caselli.',
          outputType: 'list',
          outputTone: 'warn',
          items: [
            '"Controlla la pressione degli pneumatici e forma i conducenti alla guida fluida."',
            '"Usa carte carburante con sconti convenzionati."',
            'Nessun flag su rifornimenti nel weekend o consumi L/100km fuori media.'
          ]
        },
        structured: {
          tags: [
            { text: 'Ruolo: Fleet Cost Analyst', tone: 'primary' },
            { text: 'Contesto: Export Fuel + Telepass + Km', tone: 'primary' },
            { text: 'Vincoli: Soglia +18% L/100km', tone: 'primary' },
            { text: 'Output: Alert Anomalie & ZTL', tone: 'primary' }
          ],
          prompt: 'RUOLO: Analista controllo gestione flotta.\nCONTESTO: Incrocia export carte carburante, transiti Telepass e km rilevati da app QR.\nVINCOLI: Segnala consumi > +18% rispetto alla media veicolo, rifornimenti fuori fascia turno (sab/dom), e targhe con scadenza ZTL < 7 gg.\nOUTPUT: Tabella anomalie ordinate per impatto economico (€).',
          outputSummary: 'Scansione deterministica immediata delle anomalie di consumo, pedaggi anomali e rinnovi ZTL prima che generino sanzioni.',
          outputType: 'table',
          headers: ['Veicolo / Tratta', 'Alert', 'Scostamento', 'Azione Operativa'],
          rows: [
            ['MI-774ZX • Ovest', { text: 'ALTA', tone: 'high' }, '+29% L/100km + riforn. dom', 'Verifica tessera autista e km reali da QR'],
            ['BG-310KL • Milano', { text: 'MEDIA', tone: 'med' }, 'ZTL in scadenza tra 4 gg', 'Rinnova pass portale prima di lunedì'],
            ['MB-882RT • Nord', { text: 'OK', tone: 'ok' }, 'Consumo 9.1 L/100km', 'Rotta ottimizzata, nessuna anomalia']
          ]
        }
      }
    },

    'sinistri-multe': {
      id: 'sinistri-multe',
      category: 'Compliance & Claims Ops',
      title: 'Sinistri, Contravvenzioni & Assegnazione Autisti',
      description: 'Estrazione strutturata da verbali e moduli CID, verifica rapida dello storico QR autista-veicolo e predisposizione risposte/ricorsi.',
      phases: {
        manual: [38, 45, 25, 27],
        generic: [20, 26, 16, 13],
        structured: [3, 4, 3, 2]
      },
      trend: {
        manual: {
          efficiency: [46, 45, 47, 46, 46, 47],
          hoursSaved: [0, 0, 0, 0, 0, 0],
          costAvoided: [0, 0, 0, 0, 0, 0]
        },
        generic: {
          efficiency: [58, 62, 64, 65, 65, 66],
          hoursSaved: [9, 12, 13, 14, 14, 15],
          costAvoided: [410, 480, 510, 530, 520, 550]
        },
        structured: {
          efficiency: [72, 80, 85, 89, 92, 95],
          hoursSaved: [20, 26, 30, 34, 36, 39],
          costAvoided: [980, 1220, 1350, 1440, 1480, 1610]
        }
      },
      kpis: {
        manual: [
          { label: 'Tempo Gestione Pratica', value: '135 min', baseline: 'Baseline manuale: 135 min', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Errori Assegnazione', value: '11.0%', baseline: 'Baseline manuale: 11.0%', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Tempo Evasione Scadenze', value: '4.8 gg', baseline: 'Baseline manuale: 4.8 gg', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Maggiorazioni Evitate', value: '€ 0 / mese', baseline: 'Baseline manuale: € 0 / mese', delta: '0% lift', deltaTone: 'baseline' }
        ],
        generic: [
          { label: 'Tempo Gestione Pratica', value: '75 min', baseline: 'vs 135 min manuale', delta: '-44%', deltaTone: 'moderate' },
          { label: 'Errori Assegnazione', value: '6.5%', baseline: 'vs 11.0% manuale', delta: '-41%', deltaTone: 'moderate' },
          { label: 'Tempo Evasione Scadenze', value: '2.6 gg', baseline: 'vs 4.8 gg manuale', delta: '-46%', deltaTone: 'moderate' },
          { label: 'Maggiorazioni Evitate', value: '€ 520 / mese', baseline: 'vs € 0 / mese manuale', delta: '+35% resa', deltaTone: 'moderate' }
        ],
        structured: [
          { label: 'Tempo Gestione Pratica', value: '12 min', baseline: 'vs 135 min manuale', delta: '-91%', deltaTone: 'positive' },
          { label: 'Errori Assegnazione', value: '0.9%', baseline: 'vs 11.0% manuale', delta: '-92%', deltaTone: 'positive' },
          { label: 'Tempo Evasione Scadenze', value: '0.4 gg', baseline: 'vs 4.8 gg manuale', delta: '-92%', deltaTone: 'positive' },
          { label: 'Maggiorazioni Evitate', value: '€ 1.480 / mese', baseline: 'vs € 0 / mese manuale', delta: 'Top Impact', deltaTone: 'positive' }
        ]
      },
      workbench: {
        manual: {
          tags: [
            { text: 'Data entry manuale verbali', tone: 'muted' },
            { text: 'Ricerca registri cartacei', tone: 'muted' },
            { text: 'Rischio decadenza sconto 5 gg', tone: 'muted' }
          ],
          prompt: 'Workflow manuale tradizionale:\n1. Trascrizione manuale data, ora, targa e articolo dal verbale PDF.\n2. Ricerca incrociata nei fogli consegna chiavi per capire chi guidava.\n3. Scrittura manuale email a autista / assicurazione / ufficio paghe.',
          outputSummary: 'Lento tracciamento del conducente effettivo e perdita frequente dello sconto del 30% per pagamento entro 5 giorni.',
          outputType: 'list',
          outputTone: 'manual',
          items: [
            'Verbale notificato venerdì pomeriggio smistato solo il giovedì successivo (sconto 5 gg perso).',
            'Incertezza su cambio turno pomeridiano privo di timbratura digitale.',
            'Modulo CID incompleto inviato al broker con 2 giorni di ritardo.'
          ]
        },
        generic: {
          tags: [
            { text: 'Bozza lettera generica', tone: 'warn' },
            { text: 'Mancano riferimenti normativi', tone: 'warn' },
            { text: 'Nessuna verifica QR/orari', tone: 'warn' }
          ],
          prompt: 'Prompt usato:\n"Scrivimi una email per avvisare un autista che ha preso una multa aziendale e per aprire un sinistro."',
          outputSummary: 'Testo cortese ma privo di campi strutturati, scadenze di notifica punti patente e checklist documenti assicurativi.',
          outputType: 'list',
          outputTone: 'warn',
          items: [
            'Email generica senza spazio per numero verbale, finestra 5 giorni o modulo 126-bis.',
            'Assenza di controllo incrociato con log QR di presa in carico mezzo.'
          ]
        },
        structured: {
          tags: [
            { text: 'Ruolo: Fleet Compliance Officer', tone: 'primary' },
            { text: 'Contesto: Verbale + Log QR Autisti', tone: 'primary' },
            { text: 'Vincoli: Finestra 5gg / 60gg', tone: 'primary' },
            { text: 'Output: Scheda Pratica + Bozze', tone: 'primary' }
          ],
          prompt: 'RUOLO: Assistente amministrativo gestione sinistri e sanzioni flotta.\nCONTESTO: Estrai da testo verbale/CID [Targa, Data/Ora, Luogo, Importo, Scadenza -30%] e abbina il log QR autista corrispondente.\nVINCOLI: Segnala urgenza se finestra 5gg < 48h o decurtazione punti (art. 126-bis).\nOUTPUT: Scheda sintetica + bozza comunicazione pronta all’invio.',
          outputSummary: 'Abbinamento istantaneo autista-targa dal log QR, calcolo automatico della scadenza ridotta e bozza comunicazione già compilata.',
          outputType: 'table',
          headers: ['Pratica', 'Urgenza', 'Abbinamento QR', 'Azione Immediata'],
          rows: [
            ['Verb. #88412 • MI', { text: 'ALTA', tone: 'high' }, 'Autista #14 (10:15–18:30)', 'Paga -30% entro 36h + invia notifica 126-bis'],
            ['CID #19-B • Monza', { text: 'MEDIA', tone: 'med' }, 'Autista #07 (Foto allegate)', 'Invia fascicolo completo a broker assicurativo'],
            ['ZTL #409 • Torino', { text: 'OK', tone: 'ok' }, 'Pass attivo alle 09:40', 'Genera istanza autotutela con allegato permesso']
          ]
        }
      }
    },

    'pianificazione-processi': {
      id: 'pianificazione-processi',
      category: 'Production & Inventory Ops',
      title: 'Processi Produttivi, Magazzino & Turni',
      description: 'Riordino automatico scorte sotto soglia, bilanciamento carichi di lavoro e sintesi operativa dei rapportini digitali giornalieri.',
      phases: {
        manual: [50, 55, 40, 35],
        generic: [26, 36, 24, 19],
        structured: [6, 7, 5, 4]
      },
      trend: {
        manual: {
          efficiency: [42, 43, 41, 42, 43, 42],
          hoursSaved: [0, 0, 0, 0, 0, 0],
          costAvoided: [0, 0, 0, 0, 0, 0]
        },
        generic: {
          efficiency: [55, 59, 62, 63, 64, 65],
          hoursSaved: [12, 15, 17, 18, 18, 19],
          costAvoided: [620, 740, 790, 820, 810, 860]
        },
        structured: {
          efficiency: [69, 77, 83, 88, 91, 94],
          hoursSaved: [28, 35, 41, 45, 49, 52],
          costAvoided: [1450, 1820, 2060, 2240, 2380, 2550]
        }
      },
      kpis: {
        manual: [
          { label: 'Tempo Ciclo Pianificazione', value: '180 min', baseline: 'Baseline manuale: 180 min', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Rotture Stock / Rilavoraz.', value: '15.5%', baseline: 'Baseline manuale: 15.5%', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Colli di Bottiglia Turni', value: '5.8 h/sett', baseline: 'Baseline manuale: 5.8 h/sett', delta: 'Baseline', deltaTone: 'baseline' },
          { label: 'Valore Recuperato', value: '€ 0 / mese', baseline: 'Baseline manuale: € 0 / mese', delta: '0% lift', deltaTone: 'baseline' }
        ],
        generic: [
          { label: 'Tempo Ciclo Pianificazione', value: '105 min', baseline: 'vs 180 min manuale', delta: '-42%', deltaTone: 'moderate' },
          { label: 'Rotture Stock / Rilavoraz.', value: '9.0%', baseline: 'vs 15.5% manuale', delta: '-42%', deltaTone: 'moderate' },
          { label: 'Colli di Bottiglia Turni', value: '3.5 h/sett', baseline: 'vs 5.8 h/sett manuale', delta: '-40%', deltaTone: 'moderate' },
          { label: 'Valore Recuperato', value: '€ 810 / mese', baseline: 'vs € 0 / mese manuale', delta: '+36% resa', deltaTone: 'moderate' }
        ],
        structured: [
          { label: 'Tempo Ciclo Pianificazione', value: '22 min', baseline: 'vs 180 min manuale', delta: '-88%', deltaTone: 'positive' },
          { label: 'Rotture Stock / Rilavoraz.', value: '1.8%', baseline: 'vs 15.5% manuale', delta: '-88%', deltaTone: 'positive' },
          { label: 'Colli di Bottiglia Turni', value: '0.9 h/sett', baseline: 'vs 5.8 h/sett manuale', delta: '-84%', deltaTone: 'positive' },
          { label: 'Valore Recuperato', value: '€ 2.380 / mese', baseline: 'vs € 0 / mese manuale', delta: 'Top Impact', deltaTone: 'positive' }
        ]
      },
      workbench: {
        manual: {
          tags: [
            { text: 'Rapportini cartacei/sparsi', tone: 'muted' },
            { text: 'Controllo scorte manuale', tone: 'muted' },
            { text: 'Riordini reattivi in urgenza', tone: 'muted' }
          ],
          prompt: 'Workflow manuale tradizionale:\n1. Raccolta rapportini giornalieri dalle squadre e inserimento manuale.\n2. Controllo visivo giacenze di magazzino su file separati.\n3. Emissione ordini urgenti a fornitore quando il materiale è già quasi esaurito.',
          outputSummary: 'Pianificazione reattiva soggetta a fermi linea per ricambi mancanti e squilibrio di carico tra turni.',
          outputType: 'list',
          outputTone: 'manual',
          items: [
            'Kit filtri e DPI critici sotto scorta minima rilevati solo a richiesta squadra.',
            'Squadra B sovraccarica del 28% rispetto a Squadra A per mancato bilanciamento.',
            'Oltre 2 ore al giorno dedicate a consolidare note operative in Excel.'
          ]
        },
        generic: {
          tags: [
            { text: 'Nessun lead time fornitore', tone: 'warn' },
            { text: 'Soglie stock assenti', tone: 'warn' },
            { text: 'Piano astratto', tone: 'warn' }
          ],
          prompt: 'Prompt usato:\n"Aiutami a organizzare meglio il magazzino ricambi e i turni di lavoro della settimana."',
          outputSummary: 'Principi generali di logistica (FIFO, scorta di sicurezza) senza calcolare quantità da ordinare o riallocazioni turno.',
          outputType: 'list',
          outputTone: 'warn',
          items: [
            '"Imposta una scorta di sicurezza per gli articoli ad alta rotazione."',
            '"Distribuisci le attività in modo uniforme tra i lavoratori."',
            'Nessuna lista codici da riordinare né suggerimento operativo sui turni reali.'
          ]
        },
        structured: {
          tags: [
            { text: 'Ruolo: Operations & Supply Planner', tone: 'primary' },
            { text: 'Contesto: Giacenze + Rapportini + Lead Time', tone: 'primary' },
            { text: 'Vincoli: Copertura >= 14 gg', tone: 'primary' },
            { text: 'Output: Piano Riordino & Turni', tone: 'primary' }
          ],
          prompt: 'RUOLO: Responsabile Pianificazione Processi & Magazzino.\nCONTESTO: Leggi giacenze attuali, consumo medio ultimi 30 gg, lead time fornitori e rapportini digitali.\nVINCOLI: Segnala codici con copertura < 14 gg, proponi quantità riordino ottimale e ribilancia carichi oltre 8h/turno.\nOUTPUT: Tabella riordini + piano azioni turni.',
          outputSummary: 'Piano operativo completo con quantità esatte da ordinare per evitare stockout e ridistribuzione immediata delle squadre.',
          outputType: 'table',
          headers: ['Area / Codice', 'Stato', 'Copertura / Carico', 'Azione Immediata'],
          rows: [
            ['KIT-FLT-204', { text: 'ALTA', tone: 'high' }, 'Copertura 4 gg (LT 7 gg)', 'Emetti OdA #45 pz a Fornitore Alpha oggi'],
            ['Squadra B • Nord', { text: 'MEDIA', tone: 'med' }, 'Carico 118% sul turno', 'Sposta 2 interventi su Squadra A (slot 15:00)'],
            ['DPI-SIC-09', { text: 'OK', tone: 'ok' }, 'Copertura 26 gg', 'Nessun riordino necessario questa settimana']
          ]
        }
      }
    }
  };

  const state = {
    scenarioId: 'manutenzione-flotta',
    mode: 'structured',
    inspectedPhase: null,
    inspectedMonth: null
  };

  // DOM References
  const els = {
    scenarioTabs: document.querySelectorAll('.scenario-tab'),
    modePills: document.querySelectorAll('.mode-pill'),
    scenarioCategoryTag: document.getElementById('scenario-category-tag'),
    scenarioActiveTitle: document.getElementById('scenario-active-title'),
    scenarioActiveDesc: document.getElementById('scenario-active-desc'),
    scenarioModeBadge: document.getElementById('scenario-mode-badge'),
    modeBadgeValue: document.getElementById('mode-badge-value'),
    phasesTotal: document.getElementById('chart-phases-total'),
    trendDelta: document.getElementById('chart-trend-delta'),
    trendActiveLegendItem: document.getElementById('trend-active-legend-item'),
    trendActiveLegendLabel: document.getElementById('trend-active-legend-label'),
    phasesSvg: document.getElementById('chart-workflow-phases'),
    phasesStage: document.getElementById('stage-workflow-phases'),
    phasesTooltip: document.getElementById('tooltip-workflow-phases'),
    trendSvg: document.getElementById('chart-efficiency-trend'),
    trendStage: document.getElementById('stage-efficiency-trend'),
    trendTooltip: document.getElementById('tooltip-efficiency-trend'),
    anatomyTags: document.getElementById('anatomy-tags'),
    promptTextBox: document.getElementById('prompt-text-box'),
    copyPromptBtn: document.getElementById('copy-prompt-btn'),
    outputQualityPill: document.getElementById('output-quality-pill'),
    outputSummaryText: document.getElementById('output-summary-text'),
    outputRenderBox: document.getElementById('output-render-box')
  };

  if (!els.phasesSvg || !els.trendSvg) return;

  // Helpers wrapping Milestone 1 AntigravityUI seam with safe fallbacks
  function prefersReducedMotion() {
    if (window.AntigravityUI && typeof window.AntigravityUI.prefersReducedMotion === 'function') {
      return window.AntigravityUI.prefersReducedMotion();
    }
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function showToast(message) {
    if (window.AntigravityUI && typeof window.AntigravityUI.showToast === 'function') {
      window.AntigravityUI.showToast(message);
      return;
    }
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  // =========================================================================
  // TOOLTIP POSITIONING & VIEWPORT CLAMPING
  // =========================================================================
  function showClampedTooltip(stageEl, tooltipEl, anchorEl, htmlContent) {
    if (!stageEl || !tooltipEl || !anchorEl) return;

    tooltipEl.innerHTML = htmlContent;
    tooltipEl.hidden = false;

    const stageRect = stageEl.getBoundingClientRect();
    const anchorRect = anchorEl.getBoundingClientRect();
    const tipWidth = tooltipEl.offsetWidth;
    const tipHeight = tooltipEl.offsetHeight;

    const anchorCenterX = (anchorRect.left - stageRect.left) + (anchorRect.width / 2);
    const anchorTopY = anchorRect.top - stageRect.top;
    const anchorBottomY = anchorRect.bottom - stageRect.top;

    // Horizontal clamp within stage
    let left = anchorCenterX - (tipWidth / 2);
    const maxStageLeft = Math.max(8, stageRect.width - tipWidth - 8);
    left = Math.max(8, Math.min(left, maxStageLeft));

    // Additional viewport clamp (critical for 375px mobile)
    const viewportMargin = 8;
    const absLeft = stageRect.left + left;
    if (absLeft < viewportMargin) {
      left += (viewportMargin - absLeft);
    } else if (absLeft + tipWidth > window.innerWidth - viewportMargin) {
      left -= (absLeft + tipWidth - (window.innerWidth - viewportMargin));
    }
    left = Math.max(4, left);

    // Vertical placement: prefer above anchor, flip below if tight
    let top = anchorTopY - tipHeight - 10;
    if (top < 6) {
      top = anchorBottomY + 10;
    }
    const maxStageTop = Math.max(6, stageRect.height - tipHeight - 6);
    top = Math.max(6, Math.min(top, maxStageTop));

    tooltipEl.style.left = `${Math.round(left)}px`;
    tooltipEl.style.top = `${Math.round(top)}px`;
  }

  function hideTooltip(tooltipEl, containerSvg) {
    if (tooltipEl) tooltipEl.hidden = true;
    if (containerSvg) {
      containerSvg.querySelectorAll('.is-inspected').forEach((n) => n.classList.remove('is-inspected'));
    }
  }

  // =========================================================================
  // CHART A: WORKFLOW PHASES BAR CHART (4 PHASES x 3 MODES)
  // =========================================================================
  const CHART_A = {
    width: 620,
    height: 300,
    pad: { top: 24, right: 20, bottom: 52, left: 46 },
    bars: [],
    valueLabels: [],
    yTicks: []
  };

  function initChartA() {
    const svg = els.phasesSvg;
    svg.innerHTML = '';

    const { width, height, pad } = CHART_A;
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    // Defs for structured bar gradient
    const defs = createSvgEl('defs');
    const grad = createSvgEl('linearGradient', { id: 'barGradStructured', x1: '0', y1: '0', x2: '0', y2: '1' });
    grad.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': '#00d2ff' }));
    grad.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': '#3a7bd5' }));
    defs.appendChild(grad);

    const gradGeneric = createSvgEl('linearGradient', { id: 'barGradGeneric', x1: '0', y1: '0', x2: '0', y2: '1' });
    gradGeneric.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': '#fbbf24' }));
    gradGeneric.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': '#d97706' }));
    defs.appendChild(gradGeneric);

    svg.appendChild(defs);

    // Horizontal Gridlines & Y-axis tick labels (5 levels: 0, 1/4, 2/4, 3/4, 4/4)
    const gridGroup = createSvgEl('g', { class: 'chart-grid' });
    CHART_A.yTicks = [];
    for (let i = 0; i <= 4; i++) {
      const ratio = i / 4;
      const y = pad.top + plotH - (ratio * plotH);
      gridGroup.appendChild(createSvgEl('line', {
        x1: pad.left,
        y1: y,
        x2: pad.left + plotW,
        y2: y,
        class: 'svg-grid-line'
      }));
      const lbl = createSvgEl('text', {
        x: pad.left - 8,
        y: y + 4,
        'text-anchor': 'end',
        class: 'svg-axis-label'
      });
      lbl.textContent = '0m';
      gridGroup.appendChild(lbl);
      CHART_A.yTicks.push(lbl);
    }
    svg.appendChild(gridGroup);

    // Bars & X-axis labels
    const barsGroup = createSvgEl('g', { class: 'chart-bars-group' });
    const labelsGroup = createSvgEl('g', { class: 'chart-x-labels' });
    const groupWidth = plotW / PHASES.length;
    const modeKeys = ['manual', 'generic', 'structured'];
    const barWidth = 28;
    const barGap = 8;
    const groupInnerWidth = (modeKeys.length * barWidth) + ((modeKeys.length - 1) * barGap);

    CHART_A.bars = [];
    CHART_A.valueLabels = [];

    PHASES.forEach((phase, phaseIdx) => {
      const groupLeft = pad.left + (phaseIdx * groupWidth) + ((groupWidth - groupInnerWidth) / 2);
      const groupCenterX = pad.left + (phaseIdx * groupWidth) + (groupWidth / 2);

      // Phase label
      const xLabel = createSvgEl('text', {
        x: groupCenterX,
        y: pad.top + plotH + 24,
        'text-anchor': 'middle',
        class: 'svg-phase-label'
      });
      xLabel.textContent = phase.shortLabel;
      labelsGroup.appendChild(xLabel);

      modeKeys.forEach((modeKey, mIdx) => {
        const x = groupLeft + mIdx * (barWidth + barGap);
        const fill = modeKey === 'structured'
          ? 'url(#barGradStructured)'
          : modeKey === 'generic'
            ? 'url(#barGradGeneric)'
            : '#64748b';

        const rect = createSvgEl('rect', {
          x: x.toFixed(1),
          y: (pad.top + plotH).toFixed(1),
          width: barWidth,
          height: 0,
          rx: 5,
          fill,
          class: 'svg-bar',
          tabindex: '0',
          role: 'button',
          'data-phase-index': phaseIdx,
          'data-mode-key': modeKey
        });

        const valTxt = createSvgEl('text', {
          x: (x + barWidth / 2).toFixed(1),
          y: (pad.top + plotH - 6).toFixed(1),
          'text-anchor': 'middle',
          class: 'svg-bar-value'
        });
        valTxt.textContent = '';

        const inspectBar = () => {
          state.inspectedPhase = { phaseIdx, modeKey };
          svg.querySelectorAll('.svg-bar').forEach((b) => b.classList.remove('is-inspected'));
          rect.classList.add('is-inspected');

          const scenario = SCENARIOS[state.scenarioId];
          const minutes = scenario.phases[modeKey][phaseIdx];
          const manualMinutes = scenario.phases.manual[phaseIdx];
          const diffPct = manualMinutes > 0
            ? Math.round(((minutes - manualMinutes) / manualMinutes) * 100)
            : 0;
          const note = modeKey === 'manual'
            ? 'Baseline manuale di riferimento'
            : `${diffPct}% tempo rispetto al manuale (${manualMinutes} min)`;

          const html = `
            <div class="tooltip-title">${phase.fullLabel}</div>
            <div class="tooltip-row"><span>Modalità</span><strong>${MODES[modeKey].shortLabel}</strong></div>
            <div class="tooltip-row"><span>Tempo fase</span><strong>${minutes} min</strong></div>
            <div class="tooltip-note">${note}</div>
          `;
          showClampedTooltip(els.phasesStage, els.phasesTooltip, rect, html);
        };

        rect.addEventListener('mouseenter', inspectBar);
        rect.addEventListener('focus', inspectBar);
        rect.addEventListener('click', (e) => {
          e.stopPropagation();
          inspectBar();
        });
        rect.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inspectBar();
          } else if (e.key === 'Escape') {
            hideTooltip(els.phasesTooltip, svg);
          }
        });

        barsGroup.appendChild(rect);
        barsGroup.appendChild(valTxt);

        CHART_A.bars.push({ phaseIdx, modeKey, rect, valTxt });
      });
    });

    svg.appendChild(barsGroup);
    svg.appendChild(labelsGroup);

    els.phasesStage.addEventListener('mouseleave', () => {
      if (!svg.contains(document.activeElement)) {
        hideTooltip(els.phasesTooltip, svg);
      }
    });

    svg.addEventListener('focusout', () => {
      window.setTimeout(() => {
        if (!svg.contains(document.activeElement)) {
          hideTooltip(els.phasesTooltip, svg);
        }
      }, 0);
    });
  }

  function updateChartA() {
    const scenario = SCENARIOS[state.scenarioId];
    const { pad, height, yTicks, bars } = CHART_A;
    const plotH = height - pad.top - pad.bottom;

    const allValues = [
      ...scenario.phases.manual,
      ...scenario.phases.generic,
      ...scenario.phases.structured
    ];
    const rawMax = Math.max(...allValues, 10);
    const niceMax = Math.ceil(rawMax / 10) * 10;

    yTicks.forEach((lbl, idx) => {
      const val = Math.round((niceMax / 4) * idx);
      lbl.textContent = `${val}m`;
    });

    els.phasesSvg.setAttribute('data-scenario', state.scenarioId);
    els.phasesSvg.setAttribute('data-mode', state.mode);

    const activeTotal = scenario.phases[state.mode].reduce((acc, v) => acc + v, 0);
    els.phasesTotal.textContent = `Totale attivo: ${activeTotal} min`;

    bars.forEach(({ phaseIdx, modeKey, rect, valTxt }) => {
      const minutes = scenario.phases[modeKey][phaseIdx];
      const barH = Math.max(4, (minutes / niceMax) * plotH);
      const barY = pad.top + plotH - barH;
      const isActive = modeKey === state.mode;

      rect.setAttribute('y', barY.toFixed(1));
      rect.setAttribute('height', barH.toFixed(1));
      rect.setAttribute('opacity', isActive ? '1' : '0.35');
      rect.setAttribute('stroke', isActive ? '#f8fafc' : 'none');
      rect.setAttribute('stroke-width', isActive ? '1.2' : '0');
      rect.setAttribute('data-minutes', String(minutes));
      rect.setAttribute('data-active', isActive ? 'true' : 'false');
      rect.setAttribute(
        'aria-label',
        `${PHASES[phaseIdx].fullLabel}, ${MODES[modeKey].shortLabel}: ${minutes} minuti`
      );

      valTxt.setAttribute('y', (barY - 6).toFixed(1));
      valTxt.setAttribute('opacity', isActive ? '1' : '0.45');
      valTxt.textContent = `${minutes}m`;
    });

    hideTooltip(els.phasesTooltip, els.phasesSvg);
  }

  // =========================================================================
  // CHART B: 6-MONTH EFFICIENCY TREND (BASELINE vs ACTIVE MODE)
  // =========================================================================
  const CHART_B = {
    width: 620,
    height: 300,
    pad: { top: 24, right: 24, bottom: 44, left: 46 },
    baselinePath: null,
    activeArea: null,
    activePath: null,
    guideLine: null,
    nodes: []
  };

  function buildSmoothPath(points) {
    if (!points.length) return '';
    if (points.length === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midX = ((p0.x + p1.x) / 2).toFixed(1);
      d += ` C ${midX} ${p0.y.toFixed(1)}, ${midX} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    return d;
  }

  function initChartB() {
    const svg = els.trendSvg;
    svg.innerHTML = '';

    const { width, height, pad } = CHART_B;
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    // Gradient definitions for active area fill
    const defs = createSvgEl('defs');

    const areaStructured = createSvgEl('linearGradient', { id: 'areaGradStructured', x1: '0', y1: '0', x2: '0', y2: '1' });
    areaStructured.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': '#00d2ff', 'stop-opacity': '0.32' }));
    areaStructured.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': '#8b5cf6', 'stop-opacity': '0.02' }));
    defs.appendChild(areaStructured);

    const areaGeneric = createSvgEl('linearGradient', { id: 'areaGradGeneric', x1: '0', y1: '0', x2: '0', y2: '1' });
    areaGeneric.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': '#f59e0b', 'stop-opacity': '0.26' }));
    areaGeneric.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': '#f59e0b', 'stop-opacity': '0.02' }));
    defs.appendChild(areaGeneric);

    const areaManual = createSvgEl('linearGradient', { id: 'areaGradManual', x1: '0', y1: '0', x2: '0', y2: '1' });
    areaManual.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': '#64748b', 'stop-opacity': '0.2' }));
    areaManual.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': '#64748b', 'stop-opacity': '0.02' }));
    defs.appendChild(areaManual);

    svg.appendChild(defs);

    // Gridlines (0%, 25%, 50%, 75%, 100%)
    const gridGroup = createSvgEl('g', { class: 'chart-grid' });
    for (let i = 0; i <= 4; i++) {
      const pct = i * 25;
      const y = pad.top + plotH - ((pct / 100) * plotH);
      gridGroup.appendChild(createSvgEl('line', {
        x1: pad.left,
        y1: y,
        x2: pad.left + plotW,
        y2: y,
        class: 'svg-grid-line'
      }));
      const lbl = createSvgEl('text', {
        x: pad.left - 8,
        y: y + 4,
        'text-anchor': 'end',
        class: 'svg-axis-label'
      });
      lbl.textContent = `${pct}%`;
      gridGroup.appendChild(lbl);
    }
    svg.appendChild(gridGroup);

    // Guide line
    CHART_B.guideLine = createSvgEl('line', {
      x1: pad.left,
      y1: pad.top,
      x2: pad.left,
      y2: pad.top + plotH,
      class: 'svg-guide-line',
      opacity: '0'
    });
    svg.appendChild(CHART_B.guideLine);

    // Area + Paths
    CHART_B.activeArea = createSvgEl('path', {
      d: '',
      fill: 'url(#areaGradStructured)',
      class: 'svg-active-area'
    });
    CHART_B.baselinePath = createSvgEl('path', {
      id: 'trend-baseline-path',
      d: '',
      class: 'svg-baseline-path'
    });
    CHART_B.activePath = createSvgEl('path', {
      id: 'trend-active-path',
      d: '',
      stroke: '#00d2ff',
      class: 'svg-active-path'
    });

    svg.appendChild(CHART_B.activeArea);
    svg.appendChild(CHART_B.baselinePath);
    svg.appendChild(CHART_B.activePath);

    // X-axis month labels & interactive data nodes
    const labelsGroup = createSvgEl('g', { class: 'chart-x-labels' });
    const nodesGroup = createSvgEl('g', { class: 'chart-nodes-group' });
    CHART_B.nodes = [];

    MONTHS.forEach((monthLabel, mIdx) => {
      const x = pad.left + (mIdx * (plotW / (MONTHS.length - 1)));
      const xTxt = createSvgEl('text', {
        x: x.toFixed(1),
        y: pad.top + plotH + 24,
        'text-anchor': 'middle',
        class: 'svg-phase-label'
      });
      xTxt.textContent = monthLabel;
      labelsGroup.appendChild(xTxt);

      const nodeG = createSvgEl('g', {
        class: 'svg-node',
        tabindex: '0',
        role: 'button',
        'data-month-index': mIdx
      });

      const hit = createSvgEl('circle', {
        cx: x.toFixed(1),
        cy: (pad.top + plotH).toFixed(1),
        r: 18,
        fill: 'transparent'
      });

      const halo = createSvgEl('circle', {
        cx: x.toFixed(1),
        cy: (pad.top + plotH).toFixed(1),
        r: 11,
        class: 'svg-node-halo'
      });

      const dot = createSvgEl('circle', {
        cx: x.toFixed(1),
        cy: (pad.top + plotH).toFixed(1),
        r: 5,
        fill: '#00d2ff',
        stroke: '#090c15',
        'stroke-width': 2,
        class: 'svg-node-dot'
      });

      nodeG.appendChild(hit);
      nodeG.appendChild(halo);
      nodeG.appendChild(dot);

      const inspectMonth = () => {
        state.inspectedMonth = mIdx;
        svg.querySelectorAll('.svg-node').forEach((n) => n.classList.remove('is-inspected'));
        nodeG.classList.add('is-inspected');

        CHART_B.guideLine.setAttribute('x1', x.toFixed(1));
        CHART_B.guideLine.setAttribute('x2', x.toFixed(1));
        CHART_B.guideLine.setAttribute('opacity', '1');

        const scenario = SCENARIOS[state.scenarioId];
        const baseEff = scenario.trend.manual.efficiency[mIdx];
        const activeSeries = scenario.trend[state.mode];
        const activeEff = activeSeries.efficiency[mIdx];
        const hours = activeSeries.hoursSaved[mIdx];
        const cost = activeSeries.costAvoided[mIdx];
        const deltaPt = activeEff - baseEff;

        const html = `
          <div class="tooltip-title">${monthLabel} — ${MODES[state.mode].shortLabel}</div>
          <div class="tooltip-row"><span>Efficienza attiva</span><strong>${activeEff}%</strong></div>
          <div class="tooltip-row"><span>Baseline manuale</span><strong>${baseEff}%</strong></div>
          <div class="tooltip-row"><span>Ore recuperate</span><strong>+${hours} h</strong></div>
          <div class="tooltip-row"><span>Costi evitati</span><strong>€ ${cost.toLocaleString('it-IT')}</strong></div>
          <div class="tooltip-note">${deltaPt >= 0 ? `+${deltaPt}` : deltaPt} pt vs processo manuale</div>
        `;
        showClampedTooltip(els.trendStage, els.trendTooltip, dot, html);
      };

      nodeG.addEventListener('mouseenter', inspectMonth);
      nodeG.addEventListener('focus', inspectMonth);
      nodeG.addEventListener('click', (e) => {
        e.stopPropagation();
        inspectMonth();
      });
      nodeG.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          inspectMonth();
        } else if (e.key === 'Escape') {
          hideTooltip(els.trendTooltip, svg);
          CHART_B.guideLine.setAttribute('opacity', '0');
        }
      });

      nodesGroup.appendChild(nodeG);
      CHART_B.nodes.push({ mIdx, x, nodeG, hit, halo, dot });
    });

    svg.appendChild(labelsGroup);
    svg.appendChild(nodesGroup);

    els.trendStage.addEventListener('mouseleave', () => {
      if (!svg.contains(document.activeElement)) {
        hideTooltip(els.trendTooltip, svg);
        CHART_B.guideLine.setAttribute('opacity', '0');
      }
    });

    svg.addEventListener('focusout', () => {
      window.setTimeout(() => {
        if (!svg.contains(document.activeElement)) {
          hideTooltip(els.trendTooltip, svg);
          CHART_B.guideLine.setAttribute('opacity', '0');
        }
      }, 0);
    });
  }

  function updateChartB() {
    const scenario = SCENARIOS[state.scenarioId];
    const { pad, width, height, baselinePath, activePath, activeArea, nodes, guideLine } = CHART_B;
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const baseValues = scenario.trend.manual.efficiency;
    const activeValues = scenario.trend[state.mode].efficiency;

    const toPoint = (val, idx) => ({
      x: pad.left + (idx * (plotW / (MONTHS.length - 1))),
      y: pad.top + plotH - ((val / 100) * plotH)
    });

    const basePoints = baseValues.map(toPoint);
    const activePoints = activeValues.map(toPoint);

    const baseD = buildSmoothPath(basePoints);
    const activeD = buildSmoothPath(activePoints);
    const bottomY = (pad.top + plotH).toFixed(1);
    const areaD = `${activeD} L ${activePoints[activePoints.length - 1].x.toFixed(1)} ${bottomY} L ${activePoints[0].x.toFixed(1)} ${bottomY} Z`;

    const modeMeta = MODES[state.mode];
    const areaFill = state.mode === 'structured'
      ? 'url(#areaGradStructured)'
      : state.mode === 'generic'
        ? 'url(#areaGradGeneric)'
        : 'url(#areaGradManual)';

    baselinePath.setAttribute('d', baseD);
    activePath.setAttribute('d', activeD);
    activePath.setAttribute('stroke', modeMeta.color);
    activeArea.setAttribute('d', areaD);
    activeArea.setAttribute('fill', areaFill);

    els.trendSvg.setAttribute('data-scenario', state.scenarioId);
    els.trendSvg.setAttribute('data-mode', state.mode);

    // Update legend & delta badge
    const m6Delta = activeValues[5] - baseValues[5];
    els.trendDelta.textContent = m6Delta > 0
      ? `+${m6Delta} pt efficienza (Mese 6)`
      : '0 pt (Baseline Manuale)';
    els.trendActiveLegendLabel.textContent = modeMeta.shortLabel;
    const legendLine = els.trendActiveLegendItem.querySelector('.swatch-active-line');
    if (legendLine) {
      legendLine.classList.remove('is-manual', 'is-generic');
      if (state.mode === 'manual') legendLine.classList.add('is-manual');
      if (state.mode === 'generic') legendLine.classList.add('is-generic');
    }

    nodes.forEach(({ mIdx, nodeG, hit, halo, dot }) => {
      const pt = activePoints[mIdx];
      const yStr = pt.y.toFixed(1);
      hit.setAttribute('cy', yStr);
      halo.setAttribute('cy', yStr);
      dot.setAttribute('cy', yStr);
      dot.setAttribute('fill', modeMeta.color);
      nodeG.setAttribute('data-efficiency', String(activeValues[mIdx]));
      nodeG.setAttribute(
        'aria-label',
        `${MONTHS[mIdx]}, ${modeMeta.shortLabel}: efficienza ${activeValues[mIdx]} percento, ore recuperate ${scenario.trend[state.mode].hoursSaved[mIdx]}`
      );
    });

    guideLine.setAttribute('opacity', '0');
    hideTooltip(els.trendTooltip, els.trendSvg);
  }

  // =========================================================================
  // KPI CARDS & WORKBENCH RENDERING
  // =========================================================================
  function renderScenarioSummary() {
    const scenario = SCENARIOS[state.scenarioId];
    const modeMeta = MODES[state.mode];

    els.scenarioCategoryTag.textContent = scenario.category;
    els.scenarioActiveTitle.textContent = scenario.title;
    els.scenarioActiveDesc.textContent = scenario.description;

    els.scenarioModeBadge.classList.remove('is-manual', 'is-generic', 'is-structured');
    els.scenarioModeBadge.classList.add(modeMeta.badgeClass);
    els.modeBadgeValue.textContent = modeMeta.label;
  }

  function renderKPIs() {
    const scenario = SCENARIOS[state.scenarioId];
    const kpiSet = scenario.kpis[state.mode];

    kpiSet.forEach((item, idx) => {
      const labelEl = document.getElementById(`kpi-label-${idx}`);
      const valEl = document.getElementById(`kpi-value-${idx}`);
      const baseEl = document.getElementById(`kpi-baseline-${idx}`);
      const deltaEl = document.getElementById(`kpi-delta-${idx}`);

      if (labelEl) labelEl.textContent = item.label;
      if (valEl) valEl.textContent = item.value;
      if (baseEl) baseEl.textContent = item.baseline;
      if (deltaEl) {
        deltaEl.textContent = item.delta;
        deltaEl.classList.remove('delta-baseline', 'delta-moderate');
        if (item.deltaTone === 'baseline') deltaEl.classList.add('delta-baseline');
        if (item.deltaTone === 'moderate') deltaEl.classList.add('delta-moderate');
      }
    });
  }

  function renderWorkbench() {
    const scenario = SCENARIOS[state.scenarioId];
    const wb = scenario.workbench[state.mode];
    const modeMeta = MODES[state.mode];

    // Anatomy tags
    els.anatomyTags.innerHTML = '';
    wb.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'anatomy-tag';
      if (tag.tone === 'warn') span.classList.add('tag-warn');
      if (tag.tone === 'muted') span.classList.add('tag-muted');
      span.textContent = tag.text;
      els.anatomyTags.appendChild(span);
    });

    // Prompt text
    els.promptTextBox.textContent = wb.prompt;

    // Quality pill
    els.outputQualityPill.textContent = modeMeta.qualityLabel;
    els.outputQualityPill.classList.remove('is-manual', 'is-generic');
    if (state.mode === 'manual') els.outputQualityPill.classList.add('is-manual');
    if (state.mode === 'generic') els.outputQualityPill.classList.add('is-generic');

    // Output summary
    els.outputSummaryText.textContent = wb.outputSummary;

    // Output render
    els.outputRenderBox.innerHTML = '';
    if (wb.outputType === 'table') {
      const wrap = document.createElement('div');
      wrap.className = 'output-table-wrap';
      const table = document.createElement('table');
      table.className = 'output-table';

      const thead = document.createElement('thead');
      const headTr = document.createElement('tr');
      wb.headers.forEach((h) => {
        const th = document.createElement('th');
        th.textContent = h;
        headTr.appendChild(th);
      });
      thead.appendChild(headTr);
      table.appendChild(thead);

      const tbody = document.createElement('tbody');
      wb.rows.forEach((row) => {
        const tr = document.createElement('tr');
        row.forEach((cell) => {
          const td = document.createElement('td');
          if (typeof cell === 'object' && cell !== null) {
            const badge = document.createElement('span');
            badge.className = `prio-badge prio-${cell.tone}`;
            badge.textContent = cell.text;
            td.appendChild(badge);
          } else {
            td.textContent = cell;
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      wrap.appendChild(table);
      els.outputRenderBox.appendChild(wrap);
    } else {
      const ul = document.createElement('ul');
      ul.className = `output-list ${wb.outputTone === 'warn' ? 'list-warn' : 'list-manual'}`;
      wb.items.forEach((itemText) => {
        const li = document.createElement('li');
        const icon = document.createElement('i');
        icon.className = wb.outputTone === 'warn'
          ? 'fa-solid fa-triangle-exclamation'
          : 'fa-solid fa-clock-rotate-left';
        icon.setAttribute('aria-hidden', 'true');
        const span = document.createElement('span');
        span.textContent = itemText;
        li.appendChild(icon);
        li.appendChild(span);
        ul.appendChild(li);
      });
      els.outputRenderBox.appendChild(ul);
    }
  }

  function updateControlStates() {
    els.scenarioTabs.forEach((tab) => {
      const isSelected = tab.dataset.scenario === state.scenarioId;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    els.modePills.forEach((pill) => {
      const isPressed = pill.dataset.mode === state.mode;
      pill.classList.toggle('active', isPressed);
      pill.setAttribute('aria-pressed', isPressed ? 'true' : 'false');
    });
  }

  function renderAll() {
    updateControlStates();
    renderScenarioSummary();
    renderKPIs();
    renderWorkbench();
    updateChartA();
    updateChartB();
  }

  // =========================================================================
  // EVENT BINDINGS
  // =========================================================================
  function bindEvents() {
    els.scenarioTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextId = tab.dataset.scenario;
        if (!nextId || !SCENARIOS[nextId] || nextId === state.scenarioId) return;
        state.scenarioId = nextId;
        renderAll();
      });
    });

    els.modePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const nextMode = pill.dataset.mode;
        if (!nextMode || !MODES[nextMode] || nextMode === state.mode) return;
        state.mode = nextMode;
        renderAll();
      });
    });

    const fallbackCopyText = (text) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (_err) {
        copied = false;
      }
      document.body.removeChild(textarea);
      return copied;
    };

    if (els.copyPromptBtn) {
      els.copyPromptBtn.addEventListener('click', () => {
        const text = els.promptTextBox ? els.promptTextBox.textContent : '';
        if (!text) return;

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(text).catch(() => {
            fallbackCopyText(text);
          });
        } else {
          fallbackCopyText(text);
        }

        showToast('Prompt copiato negli appunti!');
      });
    }

    // Dismiss tooltips when clicking elsewhere
    document.addEventListener('click', () => {
      hideTooltip(els.phasesTooltip, els.phasesSvg);
      hideTooltip(els.trendTooltip, els.trendSvg);
      if (CHART_B.guideLine) CHART_B.guideLine.setAttribute('opacity', '0');
    });

    // Respect reduced-motion toggle dynamically if changed mid-session
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', () => {
          if (prefersReducedMotion()) {
            hideTooltip(els.phasesTooltip, els.phasesSvg);
            hideTooltip(els.trendTooltip, els.trendSvg);
          }
        });
      }
    }
  }

  // Initialize
  initChartA();
  initChartB();
  bindEvents();
  renderAll();
})();
