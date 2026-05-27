import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ARTICLES_CONTENT = {
  "prepararsi-visita": {
    title: "Come prepararsi a una visita medica",
    category: "Visite Mediche",
    intro: "Una buona preparazione alla visita medica fa risparmiare tempo, migliora la comunicazione con il medico e aiuta a ottenere una diagnosi più accurata. Ecco una guida pratica passo dopo passo.",
    content: [
      {
        heading: "Cosa portare con sé",
        text: "Prima della visita, raccoglie i seguenti documenti: la tessera sanitaria, eventuali esami precedenti (analisi del sangue, radiografie, ecografie), la lista completa dei farmaci attualmente assunti con le dosi, e gli appunti sui sintomi. Se hai una cartella clinica con diagnosi precedenti, portala con te — soprattutto se è la prima visita con un nuovo medico.",
      },
      {
        heading: "Annotare i sintomi",
        text: "Prima di entrare nello studio, annota con attenzione i tuoi sintomi: quando sono iniziati, quanto durano, se migliorano o peggiorano con determinate attività, se compaiono in certi orari o dopo i pasti. Più informazioni fornisci, più sarà facile per il medico capire la situazione e guidarti nella direzione giusta.",
      },
      {
        heading: "Durante la visita",
        text: "Non avere timore di fare domande. È tuo diritto capire la diagnosi, la terapia proposta, gli eventuali esami da effettuare e i possibili effetti collaterali dei farmaci. Se non hai capito qualcosa, chiedi di ripetere o spiegare in modo più semplice. Puoi anche prendere appunti.",
      },
      {
        heading: "Dopo la visita",
        text: "Segui attentamente le indicazioni ricevute. Se ti è stato prescritto un farmaco, leggi il foglietto illustrativo e contatta il medico se noti effetti indesiderati. Se sono stati richiesti esami, eseguili nei tempi consigliati e riporta i risultati al medico per una valutazione.",
      },
    ],
  },
  "pressione-alta": {
    title: "Pressione alta: cosa fare nella vita quotidiana",
    category: "Cuore e Circolazione",
    intro: "L'ipertensione arteriosa, comunemente detta pressione alta, è una delle condizioni croniche più diffuse in Italia. Spesso asintomatica, può danneggiare silenziosamente cuore, reni e arterie nel tempo. Gestirla bene è possibile con le giuste abitudini.",
    content: [
      {
        heading: "Cos'è la pressione alta",
        text: "Si parla di pressione alta (ipertensione) quando i valori superano i 140/90 mmHg in modo persistente. È una condizione molto comune, soprattutto con l'avanzare dell'età, ma può colpire anche giovani adulti. Il rischio principale è che spesso non dà sintomi evidenti finché non provoca danni a organi vitali.",
      },
      {
        heading: "Alimentazione e stile di vita",
        text: "Ridurre il sale (non più di 5 grammi al giorno), limitare i cibi elaborati e gli insaccati, mangiare tanta frutta e verdura fresca, bere almeno 1,5 litri di acqua al giorno ed evitare l'alcol in eccesso sono i cambiamenti più efficaci. Il sovrappeso è un fattore di rischio importante: anche una piccola riduzione del peso può abbassare significativamente i valori pressori.",
      },
      {
        heading: "Attività fisica",
        text: "L'attività fisica regolare è uno dei rimedi più potenti contro la pressione alta. Bastano 30 minuti di camminata a passo svelto al giorno per notare benefici in poche settimane. Sport come nuoto, ciclismo e yoga sono ottimi. Evita invece sport ad alta intensità senza prima consultare il medico.",
      },
      {
        heading: "Controlli regolari",
        text: "Misura la pressione regolarmente, sia a casa con strumenti affidabili che dal medico. Tieni un diario con le misurazioni: data, ora e valori. Questo aiuta il medico a valutare l'andamento nel tempo e adattare eventualmente la terapia. Non sospendere mai i farmaci antipertensivi senza indicazione medica.",
      },
      {
        heading: "Quando preoccuparsi",
        text: "Consulta il medico se hai mal di testa frequenti e intensi (soprattutto alla nuca), capogiri, visione offuscata, ronzii alle orecchie o sensazione di palpitazioni. In caso di valori molto elevati (superiori a 180/110) o sintomi gravi come dolore al petto, recati al pronto soccorso.",
      },
    ],
  },
  "esami-sangue": {
    title: "Esami del sangue: guida semplice",
    category: "Esami Diagnostici",
    intro: "Gli esami del sangue sono uno strumento essenziale per monitorare la salute e rilevare precocemente molte malattie. Capire come prepararsi e come leggere i risultati ti aiuta a trarre il massimo da ogni controllo.",
    content: [
      {
        heading: "A cosa servono",
        text: "Gli esami del sangue permettono di controllare il funzionamento degli organi principali (fegato, reni, tiroide), monitorare i livelli di colesterolo e glicemia, individuare infezioni o stati infiammatori e verificare l'efficacia di una terapia farmacologica. Sono spesso la prima cosa che il medico richiede in caso di sintomi generici come stanchezza o perdita di peso.",
      },
      {
        heading: "Come prepararsi",
        text: "Per la maggior parte degli esami è necessario essere a digiuno da almeno 8-12 ore (acqua naturale è permessa). La sera prima evita cibi grassi, alcol e attività fisica intensa. Se assumi farmaci, chiedi al medico se devono essere sospesi temporaneamente. Arriva al laboratorio rilassato: lo stress e la corsa possono alterare alcuni valori.",
      },
      {
        heading: "Dopo il prelievo",
        text: "Bevi un bicchiere d'acqua e, se hai sofferto in passato di svenimenti durante i prelievi, avvisa subito l'infermiere. Evita sforzi fisici nelle ore successive. I tempi per ricevere i risultati variano in base al laboratorio, generalmente dalle 24 alle 72 ore.",
      },
      {
        heading: "Interpretazione dei risultati",
        text: "Non cercare di interpretare da solo i risultati degli esami: i valori 'normali' dipendono dall'età, dal sesso, dalla storia clinica e dai farmaci assunti. Porta sempre i referti al tuo medico, che saprà valutarli nel contesto della tua salute generale. Un valore leggermente fuori range non è necessariamente un problema grave.",
      },
    ],
  },
  "medico-base": {
    title: "Quando rivolgersi al medico di base",
    category: "Prevenzione",
    intro: "Il medico di medicina generale (comunemente chiamato medico di base o di famiglia) è la prima figura a cui rivolgersi per qualsiasi problema di salute. Capire quando e come contattarlo ti aiuta a ricevere le cure giuste al momento giusto.",
    content: [
      {
        heading: "Quando contattarlo",
        text: "Rivolgiti al medico di base in caso di febbre persistente oltre 48 ore, dolori continui o ricorrenti, stanchezza insolita, cambiamenti improvvisi nel peso, insonnia, difficoltà respiratorie lievi, sintomi digestivi che non passano. Non aspettare che i sintomi diventino insopportabili: intervenire presto spesso significa cure più semplici ed efficaci.",
      },
      {
        heading: "Prevenzione e controlli periodici",
        text: "Anche in assenza di sintomi, è importante eseguire controlli periodici: la pressione arteriosa almeno una volta l'anno, gli esami del sangue (glicemia, colesterolo, emocromo) ogni 1-2 anni in base all'età, e una valutazione generale annuale con il medico. La prevenzione è la migliore cura.",
      },
      {
        heading: "Come comunicare al meglio i sintomi",
        text: "Spiega chiaramente al medico quando sono iniziati i sintomi, quanto durano, se sono peggiorati o migliorati, cosa li aggrava e cosa li allevia. Se puoi, scrivi tutto prima della visita. Porta con te i referti di esami recenti e la lista dei farmaci che assumi. Una buona comunicazione accelera la diagnosi.",
      },
      {
        heading: "Quando andare al pronto soccorso",
        text: "Alcune situazioni richiedono intervento immediato: dolore al petto intenso, difficoltà respiratoria grave, paralisi improvvisa, perdita di coscienza, trauma cranico, o emorragie. In questi casi, chiama il 118 o recati direttamente al pronto soccorso senza aspettare il medico di base.",
      },
    ],
  },
  "farmaci-sicurezza": {
    title: "Farmaci: uso corretto e sicurezza",
    category: "Farmaci",
    intro: "I farmaci sono strumenti preziosi per combattere le malattie, ma usati in modo scorretto possono causare danni seri. Conoscere le regole di base per un uso sicuro è fondamentale per chiunque.",
    content: [
      {
        heading: "Seguire sempre le indicazioni del medico",
        text: "Non cambiare le dosi, non interrompere la terapia prima del tempo e non saltare le assunzioni senza motivo. Se il medico ha prescritto un antibiotico per 7 giorni, è necessario completare il ciclo anche se ci si sente meglio dopo 3 giorni: interrompere prima favorisce la resistenza batterica.",
      },
      {
        heading: "Attenzione alle interazioni farmacologiche",
        text: "Informa sempre il medico su tutti i farmaci, integratori, vitamine e rimedi erboristici che stai assumendo. Alcuni farmaci interagiscono tra loro in modo pericoloso — ad esempio, alcuni antidolorifici possono interferire con i farmaci anticoagulanti. Non dare mai per scontato che un farmaco 'naturale' sia automaticamente sicuro.",
      },
      {
        heading: "Conservazione corretta",
        text: "Tieni i farmaci in un luogo fresco, asciutto e lontano dalla luce diretta (generalmente non in bagno, dove l'umidità è alta). Conservali fuori dalla portata dei bambini. Controlla sempre la data di scadenza e smaltisci i farmaci scaduti nelle apposite farmacie — non buttarli nell'immondizia o nel water.",
      },
      {
        heading: "Errori comuni da evitare",
        text: "Evita l'automedicazione prolungata: farmaci da banco come antidolorifici e antinfiammatori possono avere effetti collaterali seri se assunti a lungo. Non usare farmaci prescritti ad altri, anche se i sintomi sembrano simili. Non raddoppiare la dose se hai saltato un'assunzione.",
      },
    ],
  },
  "colesterolo": {
    title: "Colesterolo alto: cause, rischi e come ridurlo",
    category: "Cuore e Circolazione",
    intro: "Il colesterolo alto (ipercolesterolemia) è uno dei principali fattori di rischio per le malattie cardiovascolari. Eppure è spesso asintomatico e si scopre solo con un esame del sangue. Capire come funziona e come gestirlo può fare una grande differenza per la salute del cuore.",
    content: [
      {
        heading: "Colesterolo 'buono' e 'cattivo'",
        text: "Il colesterolo si divide in LDL (detto 'cattivo' perché tende a depositarsi nelle arterie) e HDL (detto 'buono' perché trasporta il colesterolo al fegato per eliminarlo). L'obiettivo è avere LDL basso e HDL alto. I valori ideali variano in base alla storia clinica e ai fattori di rischio individuali: il medico ti dirà quali target raggiungere.",
      },
      {
        heading: "Cause dell'ipercolesterolemia",
        text: "Le cause più comuni sono l'alimentazione ricca di grassi saturi (carni rosse, formaggi stagionati, burro, fritture), il sovrappeso, la sedentarietà e il fumo. In alcuni casi la predisposizione genetica gioca un ruolo importante: è la cosiddetta ipercolesterolemia familiare, che richiede attenzione anche in persone giovani e magre.",
      },
      {
        heading: "Come ridurlo con l'alimentazione",
        text: "Aumenta il consumo di frutta, verdura, legumi e cereali integrali. Prediligi pesce (soprattutto salmone, sgombro, sardine) e olio extravergine di oliva. Riduci i cibi industriali, i dolci confezionati e le carni lavorate. Le fibre solubili presenti in avena, legumi e mela aiutano a ridurre il colesterolo LDL.",
      },
      {
        heading: "Attività fisica e farmaci",
        text: "L'attività fisica aerobica regolare (almeno 150 minuti a settimana di camminata, nuoto o bici) aumenta il colesterolo HDL e aiuta a ridurre quello LDL. Quando lo stile di vita non è sufficiente, il medico può prescrivere farmaci specifici (statine o altri) che sono molto efficaci e generalmente ben tollerati.",
      },
    ],
  },
  "diabete-prevenzione": {
    title: "Diabete di tipo 2: prevenzione e stile di vita",
    category: "Prevenzione",
    intro: "Il diabete di tipo 2 è una delle malattie croniche più diffuse al mondo, ma in molti casi può essere prevenuto o ritardato con semplici cambiamenti nello stile di vita. La diagnosi precoce è fondamentale per evitare le complicanze.",
    content: [
      {
        heading: "Cos'è il diabete di tipo 2",
        text: "Nel diabete di tipo 2 il corpo non usa correttamente l'insulina (resistenza insulinica) e nel tempo può smettere di produrne a sufficienza. Questo porta a un aumento della glicemia (zucchero nel sangue) che, se non controllato, può danneggiare reni, occhi, nervi e cuore. A differenza del tipo 1, il tipo 2 si sviluppa spesso lentamente in età adulta.",
      },
      {
        heading: "Fattori di rischio",
        text: "I principali fattori di rischio includono: sovrappeso e obesità (specialmente il grasso addominale), sedentarietà, alimentazione ricca di zuccheri e carboidrati raffinati, familiarità (genitori o fratelli con diabete), ipertensione, colesterolo alto e valori di glicemia già al limite (pre-diabete). L'età superiore ai 45 anni è anch'essa un fattore.",
      },
      {
        heading: "Come prevenirlo",
        text: "La buona notizia è che il diabete di tipo 2 è spesso prevenibile. Mantenere un peso sano, fare attività fisica regolare (anche solo 30 minuti di camminata al giorno), ridurre zuccheri, bibite dolci e cibi ultraprocessati, e consumare più fibre e cereali integrali sono le strategie più efficaci. Anche una perdita del 5-7% del peso corporeo riduce significativamente il rischio.",
      },
      {
        heading: "Monitoraggio e diagnosi precoce",
        text: "Se hai fattori di rischio, chiedi al medico di controllare regolarmente la glicemia a digiuno e l'emoglobina glicata. La diagnosi precoce permette di intervenire con cambiamenti nello stile di vita prima di dover ricorrere ai farmaci. Il medico di famiglia è il tuo punto di riferimento principale per il monitoraggio e la gestione di questa condizione.",
      },
    ],
  },
  "stress-salute": {
    title: "Stress e salute: come il corpo reagisce e cosa fare",
    category: "Benessere",
    intro: "Lo stress è una reazione naturale dell'organismo a situazioni di pressione. In piccole dosi può essere utile, ma quando diventa cronico inizia a danneggiare la salute fisica e mentale. Riconoscere i segnali è il primo passo per gestirlo.",
    content: [
      {
        heading: "Come lo stress agisce sul corpo",
        text: "In risposta allo stress, il corpo rilascia cortisolo e adrenalina: la pressione sale, il battito accelera, i muscoli si contraggono. A breve termine questi meccanismi sono utili. A lungo termine, lo stress cronico può causare problemi cardiovascolari, abbassare le difese immunitarie, disturbare il sonno, peggiorare la digestione e favorire ansia e depressione.",
      },
      {
        heading: "Segnali di stress cronico",
        text: "Stanchezza persistente, insonnia o sonno non riposante, mal di testa frequenti, tensione muscolare (spalle, collo, schiena), difficoltà di concentrazione, irritabilità, palpitazioni, disturbi digestivi e frequenti raffreddori sono tutti possibili segnali di un carico di stress eccessivo. Se questi sintomi persistono, parlane con il tuo medico.",
      },
      {
        heading: "Strategie per gestirlo",
        text: "L'attività fisica regolare è uno degli antistress più efficaci: libera endorfine e riduce i livelli di cortisolo. Tecniche di respirazione profonda, meditazione mindfulness e yoga aiutano a calmare il sistema nervoso. Dedicare tempo alle relazioni sociali, a hobby e al riposo è altrettanto importante quanto lavorare. Imparare a dire 'no' e stabilire confini sani è una competenza fondamentale.",
      },
      {
        heading: "Quando chiedere aiuto",
        text: "Se lo stress interferisce con la vita quotidiana, con il lavoro o con le relazioni per più di qualche settimana, è importante chiedere aiuto professionale. Il medico di famiglia può essere un ottimo primo punto di riferimento: può escludere cause fisiche e, se necessario, indirizzarti verso uno psicologo o uno specialista.",
      },
    ],
  },
  "influenza-raffreddore": {
    title: "Influenza e raffreddore: differenze e come curarsi",
    category: "Malattie Comuni",
    intro: "Influenza e raffreddore vengono spesso confuse, ma sono malattie molto diverse per intensità, durata e rischi. Capire la differenza aiuta a curarsi nel modo giusto e a sapere quando è necessario il medico.",
    content: [
      {
        heading: "Le differenze principali",
        text: "Il raffreddore ha un inizio graduale con naso che cola, mal di gola e starnuti, raramente febbre alta e in genere passa in 5-7 giorni. L'influenza invece esordisce bruscamente con febbre alta (38-40°C), dolori muscolari intensi, mal di testa, brividi, stanchezza marcata. L'influenza può durare 1-2 settimane e lasciare spossatezza per giorni dopo la guarigione.",
      },
      {
        heading: "Come curarsi a casa",
        text: "Per entrambe le malattie, il riposo è fondamentale. Bevi molti liquidi (acqua, brodo, tisane) per evitare la disidratazione. Tieniti al caldo ma non sudare eccessivamente. Antipiretici e antidolorifici (come paracetamolo o ibuprofene) aiutano a gestire la febbre e i dolori, ma non curano il virus. Non usare antibiotici: influenza e raffreddore sono causati da virus, gli antibiotici non servono.",
      },
      {
        heading: "Quando chiamare il medico",
        text: "Contatta il medico se la febbre supera i 39,5°C o persiste oltre 4-5 giorni, se compaiono difficoltà respiratorie, dolore al petto, confusione mentale, se i sintomi migliorano ma poi peggiorano di nuovo (possibile sovrainfezione batterica), o se sei in una categoria a rischio (anziani, bambini piccoli, donne in gravidanza, persone con malattie croniche).",
      },
      {
        heading: "Prevenzione",
        text: "Il modo migliore per prevenire l'influenza è il vaccino antinfluenzale, raccomandato ogni anno in autunno specialmente per gli anziani, i bambini, le persone con malattie croniche e i lavoratori della sanità. Lavarsi spesso le mani, evitare di toccarsi il viso e arieggiare gli ambienti sono misure semplici ma efficaci contro entrambi i virus.",
      },
    ],
  },
  "apnee-notturne": {
    title: "Apnee notturne: sintomi, rischi e cosa fare",
    category: "Sonno e Respiro",
    intro: "Le apnee notturne (o OSAS, sindrome delle apnee ostruttive del sonno) sono un disturbo del sonno in cui la respirazione si interrompe ripetutamente durante la notte. Spesso sottovalutate, possono avere conseguenze serie sulla salute cardiovascolare e sulla qualità della vita.",
    content: [
      {
        heading: "Come riconoscerle",
        text: "Il segnale più comune è il russamento forte e irregolare, con pause silenziose seguite da sbuffi o risvegli bruschi. Chi soffre di apnee di solito non se ne accorge da solo: spesso è il partner a notare le pause respiratorie. Durante il giorno i sintomi più frequenti sono stanchezza persistente nonostante il sonno, sonnolenza diurna, difficoltà di concentrazione, mal di testa mattutino e irritabilità.",
      },
      {
        heading: "Fattori di rischio",
        text: "Il sovrappeso (soprattutto il grasso al collo) è il fattore di rischio principale, ma anche la conformazione anatomica (collo corto e largo, tonsille grandi, mandibola arretrata), il consumo di alcol e sedativi, il fumo, l'età superiore ai 40 anni e il sesso maschile aumentano la probabilità di sviluppare apnee notturne.",
      },
      {
        heading: "Rischi per la salute",
        text: "Le apnee notturne non trattate aumentano significativamente il rischio di ipertensione arteriosa, malattie cardiache, ictus, diabete e incidenti stradali dovuti alla sonnolenza al volante. Il cuore e il cervello subiscono ripetute privazioni di ossigeno durante la notte, il che nel tempo causa danni cumulativi.",
      },
      {
        heading: "Diagnosi e trattamento",
        text: "Se sospetti di soffrire di apnee notturne, parlane con il tuo medico di base. Esistono esami specifici (polisonnografia o monitoraggio notturno a domicilio) per la diagnosi. Il trattamento principale è il CPAP, un dispositivo che mantiene le vie aeree aperte durante il sonno. Perdere peso, evitare alcol prima di dormire e dormire sul fianco sono misure complementari utili.",
      },
    ],
  },
};

export default function ArticoloSanitario() {
  const { id } = useParams();
  const article = ARTICLES_CONTENT[id];

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Articolo non trovato</h1>
          <Link to="/guide-sanitarie" className="text-primary hover:underline">
            ← Torna alle Guide Sanitarie
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-5">
          <Link to="/guide-sanitarie" className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2 text-base font-medium">
            <ArrowLeft className="w-5 h-5" />
            Torna alle Guide Sanitarie
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Categoria */}
        <span className="text-sm font-semibold text-primary uppercase tracking-wide">{article.category}</span>

        {/* Titolo */}
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-snug">
          {article.title}
        </h1>

        {/* Intro */}
        {article.intro && (
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 border-l-4 border-primary/30 pl-4">
            {article.intro}
          </p>
        )}

        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-10 text-sm text-amber-900 leading-relaxed">
          ⚠️ <strong>Disclaimer medico:</strong> Le informazioni presenti in questo articolo hanno scopo puramente informativo e non sostituiscono il parere, la diagnosi o la terapia del proprio medico di fiducia.
        </div>

        {/* Contenuto */}
        <div className="space-y-8">
          {article.content.map((section, idx) => (
            <div key={idx}>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-3">
                {section.heading}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {section.text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Box */}
        <div className="mt-12 bg-primary/5 border border-primary/20 rounded-2xl p-6">
          <h3 className="font-heading text-lg font-bold text-foreground mb-2">Hai domande specifiche?</h3>
          <p className="text-base text-muted-foreground mb-4">
            Per qualsiasi dubbio sulla tua salute, la Dott.ssa Eva Lo Greco è a tua disposizione. Puoi prenotare una visita direttamente online.
          </p>
          <Link
            to="/prenota?medico=eva"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            Prenota una visita →
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-14 pt-6 border-t border-border">
          <Link
            to="/guide-sanitarie"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium text-base"
          >
            <ArrowLeft className="w-4 h-4" />
            Torna a tutte le guide sanitarie
          </Link>
        </div>
      </div>
    </div>
  );
}