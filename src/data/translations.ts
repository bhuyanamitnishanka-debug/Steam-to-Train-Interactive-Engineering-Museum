import { Language, TabId } from '../types/steam';

export interface UITranslations {
  brandName: string;
  tabs: Record<TabId, string>;
  sim: {
    controlsTab: string;
    compareTab: string;
    buildTab: string;
    challengesTab: string;
    heatInput: string;
    waterLevel: string;
    explodedView: string;
    energyFlow: string;
    manualVent: string;
    play: string;
    pause: string;
    reset: string;
    boilerPressure: string;
    steamTemp: string;
    wheelRpm: string;
    thermalEfficiency: string;
    tractiveForce: string;
    safetyLabel: string;
    statusNormal: string;
    statusVenting: string;
    statusLowWater: string;
    statusStalled: string;
    cycleTitle: string;
    partInspectorTitle: string;
    partInspectorHint: string;
    compareTitle: string;
    buildTitle: string;
    buildSubtitle: string;
    challengesTitle: string;
    keyboardHint: string;
  };
  pioneers: {
    heading: string;
    subheading: string;
    problemSolvedLabel: string;
    breakthroughLabel: string;
    impactLabel: string;
    beforeLabel: string;
    afterLabel: string;
    gainLabel: string;
    loadSimulator: string;
    inspectBlueprint: string;
    mapTitle: string;
    mapSubtitle: string;
  };
  blueprints: {
    heading: string;
    subheading: string;
    drawingMeta: string;
    hotspotPrompt: string;
    zoomIn: string;
    zoomReset: string;
    quizHeading: string;
    quizSubtitle: string;
    nextQuestion: string;
    restartQuiz: string;
    scoreLabel: string;
  };
  playground: {
    heading: string;
    subheading: string;
    presetLabel: string;
    runFormula: string;
    resetFormula: string;
    exportCsv: string;
    telemetryHeading: string;
    recorderHeading: string;
    recorderSubtitle: string;
    startRecording: string;
    stopRecording: string;
    downloadVideo: string;
    activeCustomNotice: string;
  };
  workstation: {
    heading: string;
    subheading: string;
    tracksHeading: string;
    glossaryHeading: string;
    glossarySearchPlaceholder: string;
  };
  quizView: {
    heading: string;
    subheading: string;
    allStages: string;
    stagePrefix: string;
    questionOf: string;
    scoreLabel: string;
    accuracyLabel: string;
    nextQuestion: string;
    finishStage: string;
    nextStage: string;
    retakeQuiz: string;
    completedTitle: string;
    rankEarnedLabel: string;
    stageBreakdownTitle: string;
    reviewTitle: string;
    testInSimulator: string;
    ranks: {
      apprentice: string;
      technician: string;
      master: string;
      pioneer: string;
    };
  };
  footerText: string;
}

export const UI_TRANSLATIONS: Record<Language, UITranslations> = {
  en: {
    brandName: 'Steam-to-Train',
    tabs: {
      simulator: 'Simulator',
      pioneers: 'Pioneers',
      blueprints: 'Blueprints',
      quiz: 'Quiz',
      playground: 'Innovation Lab',
      workstation: 'Workstation',
    },
    sim: {
      controlsTab: 'Controls & Telemetry',
      compareTab: 'Compare Engines',
      buildTab: 'Build the Engine',
      challengesTab: 'Challenges',
      heatInput: 'Coal / Heat Input',
      waterLevel: 'Boiler Water Level',
      explodedView: 'Exploded View',
      energyFlow: 'Energy Flow',
      manualVent: 'Manual Steam Vent',
      play: 'Resume',
      pause: 'Pause',
      reset: 'Reset',
      boilerPressure: 'Boiler Pressure',
      steamTemp: 'Steam Temp',
      wheelRpm: 'Wheel / Flywheel',
      thermalEfficiency: 'Thermal Efficiency',
      tractiveForce: 'Tractive Force',
      safetyLabel: 'Safety Valve',
      statusNormal: 'NORMAL',
      statusVenting: 'VENTING EXCESS STEAM',
      statusLowWater: 'LOW WATER OVERHEAT',
      statusStalled: 'LOW HEAT · STALLED',
      cycleTitle: 'Thermodynamic Cycle Sequence',
      partInspectorTitle: 'Component Inspector',
      partInspectorHint: 'Enable Exploded View and click any highlighted component on the blueprint canvas to inspect its function and material.',
      compareTitle: 'Side-by-Side Engine Evolution Comparison',
      buildTitle: 'Assemble the Steam Engine',
      buildSubtitle: 'Select each component and place it into its matching engineering slot to unlock live steam operation.',
      challengesTitle: 'Engineering Safeguard & Performance Challenges',
      keyboardHint: 'Shortcuts: ← / → change stage · Space pause/resume · E exploded view',
    },
    pioneers: {
      heading: 'Engineering Evolution: Concept to Locomotive',
      subheading: 'Trace how each generation solved the mechanical and thermodynamic bottleneck left behind by the previous era.',
      problemSolvedLabel: 'Problem Solved from Previous Era',
      breakthroughLabel: 'Core Breakthrough',
      impactLabel: 'Industrial Impact',
      beforeLabel: 'Before',
      afterLabel: 'After',
      gainLabel: 'Engineering Gain',
      loadSimulator: 'Load in Simulator',
      inspectBlueprint: 'Inspect Blueprint',
      mapTitle: 'Historical Geography of Steam Innovation',
      mapSubtitle: 'Select a milestone site across Britain to inspect where each breakthrough took place.',
    },
    blueprints: {
      heading: 'Blueprint Studio & Accession Archive',
      subheading: 'Inspect high-resolution historical blueprints, interactive component hotspots, and test your understanding.',
      drawingMeta: 'Accession Plate',
      hotspotPrompt: 'Click numbered markers on the plate to inspect component function.',
      zoomIn: 'Zoom 1.6x',
      zoomReset: 'Fit Frame',
      quizHeading: 'Steam Engineering Assessment',
      quizSubtitle: 'Verify your understanding of thermodynamic bottlenecks, condensers, and locomotive mechanics.',
      nextQuestion: 'Next Question',
      restartQuiz: 'Retake Quiz',
      scoreLabel: 'Score',
    },
    playground: {
      heading: 'Thermodynamics Code Playground & Lab Recorder',
      subheading: 'Edit the live physics kernel, plot real-time multi-channel telemetry, export CSV datasets, or record .webm lab demos.',
      presetLabel: 'Workflow Preset',
      runFormula: 'Run Formula',
      resetFormula: 'Reset Standard Physics',
      exportCsv: 'Export Telemetry CSV',
      telemetryHeading: 'Live Multi-Channel Telemetry',
      recorderHeading: 'Simulation Video Lab Recorder',
      recorderSubtitle: 'Record the synchronized live engine canvas directly in your browser (.webm) for CAD reviews or Pull Requests.',
      startRecording: 'Start Recording',
      stopRecording: 'Stop & Preview',
      downloadVideo: 'Download Lab Video (.webm)',
      activeCustomNotice: 'Custom playground physics active in Simulator.',
    },
    workstation: {
      heading: 'Multi-Monitor One-CPU Engineering Workstation',
      subheading: 'A unified open-source workstation architecture pairing 3D CAD product modeling, live canvas simulation, and collaborative code workflows.',
      tracksHeading: 'Open-Source Contributor Tracks',
      glossaryHeading: 'Mechanical & Thermodynamic Glossary',
      glossarySearchPlaceholder: 'Filter terms (e.g. condenser, torque, boiler)...',
    },
    quizView: {
      heading: 'Multi-Stage Engineering Certification Quiz',
      subheading: 'Progress through three historical engineering stages covering Savery, Newcomen, Watt, Trevithick, Stephenson, and core thermodynamic laws.',
      allStages: 'All Stages (Full Exam)',
      stagePrefix: 'Stage',
      questionOf: 'Question',
      scoreLabel: 'Score',
      accuracyLabel: 'Accuracy',
      nextQuestion: 'Next Question',
      finishStage: 'Complete Assessment',
      nextStage: 'Advance to Next Stage',
      retakeQuiz: 'Retake Assessment',
      completedTitle: 'Assessment Complete',
      rankEarnedLabel: 'Awarded Engineering Rank',
      stageBreakdownTitle: 'Stage-by-Stage Performance',
      reviewTitle: 'Engineering Concept Review',
      testInSimulator: 'Test Era in Simulator',
      ranks: {
        apprentice: 'Museum Apprentice',
        technician: 'Boiler Technician',
        master: 'Master Engineer',
        pioneer: 'Steam Pioneer',
      },
    },
    footerText: 'Steam-to-Train Open Engineering Museum · Pure client-side HTML5 Canvas, CAD archive & STEM learning sandbox.',
  },
  hi: {
    brandName: 'स्टीम-टू-ट्रेन',
    tabs: {
      simulator: 'सिम्युलेटर',
      pioneers: 'वैज्ञानिक इतिहास',
      blueprints: 'ब्लूप्रिंट',
      quiz: 'प्रश्नोत्तरी',
      playground: 'इनोवेशन लैब',
      workstation: 'वर्कस्टेशन',
    },
    sim: {
      controlsTab: 'नियंत्रण और टेलीमेट्री',
      compareTab: 'इंजन तुलना',
      buildTab: 'इंजन असेंबली',
      challengesTab: 'चुनौतियाँ',
      heatInput: 'कोयला / ऊष्मा इनपुट',
      waterLevel: 'बॉयलर जल स्तर',
      explodedView: 'एक्सप्लोडेड व्यू',
      energyFlow: 'ऊर्जा प्रवाह',
      manualVent: 'मैनुअल भाप निकासी',
      play: 'जारी रखें',
      pause: 'रोकें',
      reset: 'रीसेट',
      boilerPressure: 'बॉयलर दाब',
      steamTemp: 'भाप तापमान',
      wheelRpm: 'पहिया / फ्लाईव्हील',
      thermalEfficiency: 'तापीय दक्षता',
      tractiveForce: 'कर्षण बल',
      safetyLabel: 'सुरक्षा वाल्व',
      statusNormal: 'सामान्य',
      statusVenting: 'अतिरिक्त भाप निकल रही है',
      statusLowWater: 'कम पानी · अत्यधिक ताप',
      statusStalled: 'कम ऊष्मा · इंजन रुका',
      cycleTitle: 'ऊष्मागतिकी चक्र क्रम',
      partInspectorTitle: 'पुर्जा निरीक्षक',
      partInspectorHint: 'पुर्जे का कार्य और धातु देखने के लिए एक्सप्लोडेड व्यू चालू करें और कैनवास पर किसी भाग पर क्लिक करें।',
      compareTitle: 'इंजन विकास की आमने-सामने तुलना',
      buildTitle: 'भाप इंजन असेंबल करें',
      buildSubtitle: 'सिमुलेशन अनलॉक करने के लिए प्रत्येक पुर्जे को उसके सही इंजीनियरिंग स्थान पर रखें।',
      challengesTitle: 'इंजीनियरिंग सुरक्षा एवं प्रदर्शन चुनौतियाँ',
      keyboardHint: 'शॉर्टकट: ← / → चरण बदलें · Space रोकें/चलाएँ · E एक्सप्लोडेड व्यू',
    },
    pioneers: {
      heading: 'इंजीनियरिंग विकास: विचार से लोकोमोटिव तक',
      subheading: 'जानें कि कैसे हर पीढ़ी ने पिछली तकनीक की ऊष्मागतिकी और यांत्रिक सीमाओं को हल किया।',
      problemSolvedLabel: 'पिछली समस्या का समाधान',
      breakthroughLabel: 'मुख्य आविष्कार',
      impactLabel: 'औद्योगिक प्रभाव',
      beforeLabel: 'पहले',
      afterLabel: 'बाद में',
      gainLabel: 'इंजीनियरिंग लाभ',
      loadSimulator: 'सिम्युलेटर में लोड करें',
      inspectBlueprint: 'ब्लूप्रिंट देखें',
      mapTitle: 'भाप नवाचार का ऐतिहासिक मानचित्र',
      mapSubtitle: 'प्रत्येक आविष्कार के स्थान का विवरण देखने के लिए मानचित्र बिंदु चुनें।',
    },
    blueprints: {
      heading: 'ब्लूप्रिंट स्टूडियो और अभिलेखागार',
      subheading: 'ऐतिहासिक तकनीकी ब्लूप्रिंट, इंटरैक्टिव हॉटस्पॉट और ज्ञान प्रश्नोत्तरी का अन्वेषण करें।',
      drawingMeta: 'ब्लूप्रिंट प्लेट',
      hotspotPrompt: 'पुर्जे की जानकारी देखने के लिए चित्र पर क्रमांकित बिंदुओं पर क्लिक करें।',
      zoomIn: 'ज़ूम 1.6x',
      zoomReset: 'फ़्रेम फिट',
      quizHeading: 'भाप इंजीनियरिंग ज्ञान परीक्षा',
      quizSubtitle: 'कंडेनसर, उच्च-दाब बॉयलर और लोकोमोटिव सिद्धांतों की अपनी समझ परखें।',
      nextQuestion: 'अगला प्रश्न',
      restartQuiz: 'फिर से शुरू करें',
      scoreLabel: 'अंक',
    },
    playground: {
      heading: 'थर्मोडायनामिक्स कोड प्लेग्राउंड और वीडियो लैब',
      subheading: 'लाइव भौतिकी सूत्र संपादित करें, टेलीमेट्री ग्राफ़ देखें, CSV निर्यात करें या .webm लैब वीडियो रिकॉर्ड करें।',
      presetLabel: 'वर्कफ़्लो प्रीसेट',
      runFormula: 'सूत्र चलाएँ',
      resetFormula: 'मानक भौतिकी रीसेट',
      exportCsv: 'CSV टेलीमेट्री निर्यात',
      telemetryHeading: 'लाइव मल्टी-चैनल टेलीमेट्री',
      recorderHeading: 'सिमुलेशन वीडियो लैब रिकॉर्डर',
      recorderSubtitle: 'CAD समीक्षा या पुल रिक्वेस्ट के लिए सीधे ब्राउज़र में लाइव इंजन कैनवास (.webm) रिकॉर्ड करें।',
      startRecording: 'रिकॉर्डिंग शुरू करें',
      stopRecording: 'रोकें और पूर्वावलोकन',
      downloadVideo: 'लैब वीडियो डाउनलोड करें (.webm)',
      activeCustomNotice: 'सिम्युलेटर में कस्टम प्लेग्राउंड भौतिकी सक्रिय है।',
    },
    workstation: {
      heading: 'मल्टी-मॉनिटर वन-CPU इंजीनियरिंग वर्कस्टेशन',
      subheading: '3D CAD डिज़ाइन, लाइव कैनवास सिमुलेशन और ओपन-सोर्स कोड सहयोग के लिए एकीकृत कार्यप्रणाली।',
      tracksHeading: 'ओपन-सोर्स योगदान ट्रैक',
      glossaryHeading: 'यांत्रिक और ऊष्मागतिकी शब्दावली',
      glossarySearchPlaceholder: 'शब्द खोजें (जैसे कंडेनसर, बॉयलर)...',
    },
    quizView: {
      heading: 'बहु-चरणीय इंजीनियरिंग प्रमाणन प्रश्नोत्तरी',
      subheading: 'सेवरी, न्यूकॉमेन, वॉट, ट्रेविथिक, स्टीफेंसन और ऊष्मागतिकी सिद्धांतों पर आधारित तीन क्रमिक चरण पूरे करें।',
      allStages: 'सभी चरण (पूर्ण परीक्षा)',
      stagePrefix: 'चरण',
      questionOf: 'प्रश्न',
      scoreLabel: 'अंक',
      accuracyLabel: 'सटीकता',
      nextQuestion: 'अगला प्रश्न',
      finishStage: 'परीक्षा समाप्त करें',
      nextStage: 'अगले चरण पर जाएँ',
      retakeQuiz: 'पुनः प्रयास करें',
      completedTitle: 'मूल्यांकन पूर्ण',
      rankEarnedLabel: 'प्राप्त इंजीनियरिंग पदवी',
      stageBreakdownTitle: 'चरण-वार प्रदर्शन',
      reviewTitle: 'इंजीनियरिंग अवधारणा समीक्षा',
      testInSimulator: 'सिम्युलेटर में परीक्षण करें',
      ranks: {
        apprentice: 'म्यूज़ियम अपरेंटिस (Museum Apprentice)',
        technician: 'बॉयलर तकनीशियन (Boiler Technician)',
        master: 'मास्टर इंजीनियर (Master Engineer)',
        pioneer: 'स्टीम पायनियर (Steam Pioneer)',
      },
    },
    footerText: 'स्टीम-टू-ट्रेन ओपन इंजीनियरिंग म्यूज़ियम · HTML5 कैनवास सिम्युलेटर और STEM शिक्षण मंच।',
  },
  or: {
    brandName: 'ଷ୍ଟିମ୍-ଟୁ-ଟ୍ରେନ୍',
    tabs: {
      simulator: 'ସିମ୍ୟୁଲେଟର୍',
      pioneers: 'ବୈଜ୍ଞାନିକ ଇତିହାସ',
      blueprints: 'ବ୍ଲୁପ୍ରିଣ୍ଟ',
      quiz: 'କୁଇଜ୍',
      playground: 'ଇନୋଭେସନ୍ ଲ୍ୟାବ୍',
      workstation: 'ୱର୍କଷ୍ଟେସନ୍',
    },
    sim: {
      controlsTab: 'ନିୟନ୍ତ୍ରଣ ଓ ଟେଲିମେଟ୍ରି',
      compareTab: 'ଇଞ୍ଜିନ୍ ତୁଳନା',
      buildTab: 'ଇଞ୍ଜିନ୍ ନିର୍ମାଣ',
      challengesTab: 'ଆହ୍ୱାନଗୁଡ଼ିକ',
      heatInput: 'କୋଇଲା / ତାପ ଇନପୁଟ୍',
      waterLevel: 'ବୟଲର ଜଳ ସ୍ତର',
      explodedView: 'ଏକ୍ସପ୍ଲୋଡେଡ୍ ଭ୍ୟୁ',
      energyFlow: 'ଶକ୍ତି ପ୍ରବାହ',
      manualVent: 'ମାନୁଆଲ୍ ବାଷ୍ପ ନିଷ୍କାସନ',
      play: 'ଚାଲୁ କରନ୍ତୁ',
      pause: 'ଅଟକାନ୍ତୁ',
      reset: 'ରିସେଟ୍',
      boilerPressure: 'ବୟଲର ଚାପ',
      steamTemp: 'ବାଷ୍ପ ତାପମାତ୍ରା',
      wheelRpm: 'ଚକ / ଫ୍ଲାଇହ୍ୱିଲ୍',
      thermalEfficiency: 'ତାପୀୟ ଦକ୍ଷତା',
      tractiveForce: 'ଟ୍ରାକ୍ଟିଭ୍ ବଳ',
      safetyLabel: 'ସୁରକ୍ଷା ଭାଲ୍‌ଭ',
      statusNormal: 'ସାଧାରଣ',
      statusVenting: 'ଅତ୍ୟଧିକ ବାଷ୍ପ ନିଷ୍କାସନ',
      statusLowWater: 'କମ୍ ପାଣି · ଅତ୍ୟଧିକ ତାପ',
      statusStalled: 'କମ୍ ତାପ · ଇଞ୍ଜିନ୍ ବନ୍ଦ',
      cycleTitle: 'ତାପଗତିକ ଚକ୍ର କ୍ରମ',
      partInspectorTitle: 'ଯନ୍ତ୍ରାଂଶ ନିରୀକ୍ଷକ',
      partInspectorHint: 'ଯନ୍ତ୍ରାଂଶର କାର୍ଯ୍ୟ ଦେଖିବା ପାଇଁ ଏକ୍ସପ୍ଲୋଡେଡ୍ ଭ୍ୟୁ ଅନ୍ କରି କାନଭାସରେ କ୍ଲିକ୍ କରନ୍ତୁ।',
      compareTitle: 'ଇଞ୍ଜିନ୍ ବିକାଶର ତୁଳନା',
      buildTitle: 'ବାଷ୍ପ ଇଞ୍ଜିନ୍ ଗଠନ କରନ୍ତୁ',
      buildSubtitle: 'ଇଞ୍ଜିନ୍ ଚଳାଇବା ପାଇଁ ପ୍ରତ୍ୟେକ ଯନ୍ତ୍ରାଂଶକୁ ସଠିକ୍ ସ୍ଥାନରେ ରଖନ୍ତୁ।',
      challengesTitle: 'ଇଞ୍ଜିନିୟରିଂ ସୁରକ୍ଷା ଓ ଦକ୍ଷତା ଆହ୍ୱାନ',
      keyboardHint: 'ସର୍ଟକଟ୍: ← / → ପର୍ଯ୍ୟାୟ · Space ରୋକନ୍ତୁ/ଚଲାନ୍ତୁ · E ଏକ୍ସପ୍ଲୋଡେଡ୍ ଭ୍ୟୁ',
    },
    pioneers: {
      heading: 'ଇଞ୍ଜିନିୟରିଂ ବିକାଶ: ଧାରଣାରୁ ରେଳ ଇଞ୍ଜିନ୍',
      subheading: 'ପ୍ରତ୍ୟେକ ପିଢ଼ିର ବୈଜ୍ଞାନିକ କିପରି ପୂର୍ବ ସମସ୍ୟାର ସମାଧାନ କଲେ ତାହା ଦେଖନ୍ତୁ।',
      problemSolvedLabel: 'ପୂର୍ବ ସମସ୍ୟାର ସମାଧାନ',
      breakthroughLabel: 'ମୂଳ ଉଦ୍ଭାବନ',
      impactLabel: 'ଶିଳ୍ପ ପ୍ରଭାବ',
      beforeLabel: 'ପୂର୍ବରୁ',
      afterLabel: 'ପରେ',
      gainLabel: 'ଇଞ୍ଜିନିୟରିଂ ଲାଭ',
      loadSimulator: 'ସିମ୍ୟୁଲେଟରରେ ଲୋଡ୍ କରନ୍ତୁ',
      inspectBlueprint: 'ବ୍ଲୁପ୍ରିଣ୍ଟ ଦେଖନ୍ତୁ',
      mapTitle: 'ବାଷ୍ପ ଉଦ୍ଭାବନର ଐତିହାସିକ ମାନଚିତ୍ର',
      mapSubtitle: 'ଉଦ୍ଭାବନ ସ୍ଥାନ ବିଷୟରେ ଜାଣିବା ପାଇଁ ମାନଚିତ୍ର ବିନ୍ଦୁ ଚୟନ କରନ୍ତୁ।',
    },
    blueprints: {
      heading: 'ବ୍ଲୁପ୍ରିଣ୍ଟ ଷ୍ଟୁଡିଓ ଓ ସଂଗ୍ରହାଳୟ',
      subheading: 'ଐତିହାସିକ ବ୍ଲୁପ୍ରିଣ୍ଟ, ଇଣ୍ଟରାକ୍ଟିଭ୍ ହଟସ୍ପଟ୍ ଏବଂ ଜ୍ଞାନ ପରୀକ୍ଷା ଦେଖନ୍ତୁ।',
      drawingMeta: 'ବ୍ଲୁପ୍ରିଣ୍ଟ ପ୍ଲେଟ୍',
      hotspotPrompt: 'ଯନ୍ତ୍ରାଂଶ ବିଷୟରେ ଜାଣିବାକୁ ଚିତ୍ରର ନମ୍ବର ବିନ୍ଦୁରେ କ୍ଲିକ୍ କରନ୍ତୁ।',
      zoomIn: 'ଜୁମ୍ 1.6x',
      zoomReset: 'ଫ୍ରେମ୍ ଫିଟ୍',
      quizHeading: 'ବାଷ୍ପ ଇଞ୍ଜିନିୟରିଂ ଜ୍ଞାନ ପରୀକ୍ଷା',
      quizSubtitle: 'କଣ୍ଡେନସର୍, ଉଚ୍ଚ-ଚାପ ବୟଲର ଏବଂ ଲୋକୋମୋଟିଭ୍ ବିଷୟରେ ଆପଣଙ୍କ ଜ୍ଞାନ ପରୀକ୍ଷା କରନ୍ତୁ।',
      nextQuestion: 'ପରବର୍ତ୍ତୀ ପ୍ରଶ୍ନ',
      restartQuiz: 'ପୁନଃ ଆରମ୍ଭ କରନ୍ତୁ',
      scoreLabel: 'ସ୍କୋର',
    },
    playground: {
      heading: 'ଥର୍ମୋଡାଇନାମିକ୍ସ କୋଡ୍ ପ୍ଲେଗ୍ରାଉଣ୍ଡ ଓ ଭିଡିଓ ଲ୍ୟାବ୍',
      subheading: 'ଫିଜିକ୍ସ ସୂତ୍ର ସମ୍ପାଦନ କରନ୍ତୁ, ଟେଲିମେଟ୍ରି ଗ୍ରାଫ୍ ଦେଖନ୍ତୁ, CSV ରପ୍ତାନି କରନ୍ତୁ କିମ୍ବା .webm ଭିଡିଓ ରେକର୍ଡ କରନ୍ତୁ।',
      presetLabel: 'ୱାର୍କଫ୍ଲୋ ପ୍ରିସେଟ୍',
      runFormula: 'ସୂତ୍ର ଚଲାନ୍ତୁ',
      resetFormula: 'ସାଧାରଣ ଫିଜିକ୍ସ ରିସେଟ୍',
      exportCsv: 'CSV ଟେଲିମେଟ୍ରି ରପ୍ତାନି',
      telemetryHeading: 'ଲାଇଭ୍ ମଲ୍ଟି-ଚ୍ୟାନେଲ୍ ଟେଲିମେଟ୍ରି',
      recorderHeading: 'ସିମ୍ୟୁଲେସନ୍ ଭିଡିଓ ଲ୍ୟାବ୍ ରେକର୍ଡର୍',
      recorderSubtitle: 'CAD ସମୀକ୍ଷା କିମ୍ବା Pull Request ପାଇଁ ବ୍ରାଉଜରରେ ଲାଇଭ୍ କାନଭାସ୍ (.webm) ରେକର୍ଡ କରନ୍ତୁ।',
      startRecording: 'ରେକର୍ଡିଂ ଆରମ୍ଭ କରନ୍ତୁ',
      stopRecording: 'ବନ୍ଦ କରନ୍ତୁ ଓ ଦେଖନ୍ତୁ',
      downloadVideo: 'ଲ୍ୟାବ୍ ଭିଡିଓ ଡାଉନଲୋଡ୍ (.webm)',
      activeCustomNotice: 'ସିମ୍ୟୁଲେଟରରେ କଷ୍ଟମ୍ ପ୍ଲେଗ୍ରାଉଣ୍ଡ ଫିଜିକ୍ସ ସକ୍ରିୟ ଅଛି।',
    },
    workstation: {
      heading: 'ମଲ୍ଟି-ମନିଟର୍ ୱାନ୍-CPU ଇଞ୍ଜିନିୟରିଂ ୱର୍କଷ୍ଟେସନ୍',
      subheading: '3D CAD ଡିଜାଇନ୍, ଲାଇଭ୍ କାନଭାସ୍ ସିମୁଲେସନ୍ ଏବଂ ଓପନ୍-ସୋର୍ସ କୋଡ୍ ସହଯୋଗ ପାଇଁ ଏକୀକୃତ ବ୍ୟବସ୍ଥା।',
      tracksHeading: 'ଓପନ୍-ସୋର୍ସ ଅବଦାନ ଟ୍ରାକ୍',
      glossaryHeading: 'ଯାନ୍ତ୍ରିକ ଓ ତାପଗତିକ ଶବ୍ଦକୋଷ',
      glossarySearchPlaceholder: 'ଶବ୍ଦ ଖୋଜନ୍ତୁ (ଯଥା କଣ୍ଡେନସର୍, ବୟଲର)...',
    },
    quizView: {
      heading: 'ବହୁ-ପର୍ଯ୍ୟାୟ ଇଞ୍ଜିନିୟରିଂ ପ୍ରମାଣପତ୍ର କୁଇଜ୍',
      subheading: 'ସେଭେରୀ, ନ୍ୟୁକୋମେନ୍, ୱାଟ୍, ଟ୍ରେଭିଥିକ୍, ଷ୍ଟିଫେନସନ୍ ଏବଂ ତାପଗତିକ ନିୟମ ଉପରେ ଆଧାରିତ ତିନୋଟି ପର୍ଯ୍ୟାୟ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ।',
      allStages: 'ସମସ୍ତ ପର୍ଯ୍ୟାୟ (ପୂର୍ଣ୍ଣ ପରୀକ୍ଷା)',
      stagePrefix: 'ପର୍ଯ୍ୟାୟ',
      questionOf: 'ପ୍ରଶ୍ନ',
      scoreLabel: 'ସ୍କୋର',
      accuracyLabel: 'ସଠିକତା',
      nextQuestion: 'ପରବର୍ତ୍ତୀ ପ୍ରଶ୍ନ',
      finishStage: 'ମୂଲ୍ୟାଙ୍କନ ସମାପ୍ତ କରନ୍ତୁ',
      nextStage: 'ପରବର୍ତ୍ତୀ ପର୍ଯ୍ୟାୟକୁ ଯାଆନ୍ତୁ',
      retakeQuiz: 'ପୁଣି ପରୀକ୍ଷା ଦିଅନ୍ତୁ',
      completedTitle: 'ମୂଲ୍ୟାଙ୍କନ ସମ୍ପୂର୍ଣ୍ଣ',
      rankEarnedLabel: 'ପ୍ରାପ୍ତ ଇଞ୍ଜିନିୟରିଂ ପଦବୀ',
      stageBreakdownTitle: 'ପର୍ଯ୍ୟାୟ-ଅନୁଯାୟୀ ପ୍ରଦର୍ଶନ',
      reviewTitle: 'ଇଞ୍ଜିନିୟରିଂ ଧାରଣା ସମୀକ୍ଷା',
      testInSimulator: 'ସିମ୍ୟୁଲେଟରରେ ପରୀକ୍ଷା କରନ୍ତୁ',
      ranks: {
        apprentice: 'ମ୍ୟୁଜିୟମ୍ ଆପ୍ରେଣ୍ଟିସ୍ (Museum Apprentice)',
        technician: 'ବୟଲର ଟେକ୍ନିସିଆନ୍ (Boiler Technician)',
        master: 'ମାଷ୍ଟର୍ ଇଞ୍ଜିନିୟର୍ (Master Engineer)',
        pioneer: 'ଷ୍ଟିମ୍ ପାୟୋନିୟର୍ (Steam Pioneer)',
      },
    },
    footerText: 'ଷ୍ଟିମ୍-ଟୁ-ଟ୍ରେନ୍ ଓପନ୍ ଇଞ୍ଜିନିୟରିଂ ମ୍ୟୁଜିୟମ୍ · HTML5 କାନଭାସ୍ ସିମୁଲେଟର୍ ଏବଂ STEM ଶିକ୍ଷା ମଞ୍ଚ।',
  },
};
