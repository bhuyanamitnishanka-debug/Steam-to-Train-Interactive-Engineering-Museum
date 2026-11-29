import {
  BlueprintAsset,
  EnginePartInfo,
  GlossaryTerm,
  HistoricalSite,
  Pioneer,
  QuizQuestion,
  QuizStageMeta,
  StageDefinition,
} from '../types/steam';

export const STAGES: StageDefinition[] = [
  {
    id: 1,
    year: 1712,
    inventor: 'Thomas Newcomen',
    shortTitle: {
      en: 'Stage 1 · Atmospheric Piston (1712)',
      hi: 'चरण 1 · वायुमंडलीय पिस्टन (1712)',
      or: 'ପର୍ଯ୍ୟାୟ ୧ · ବାୟୁମଣ୍ଡଳୀୟ ପିଷ୍ଟନ୍ (୧୭୧୨)',
    },
    fullTitle: {
      en: 'Stage 1: Newcomen Atmospheric Engine (1712)',
      hi: 'चरण 1: न्यूकॉमेन वायुमंडलीय इंजन (1712)',
      or: 'ପର୍ଯ୍ୟାୟ ୧: ନ୍ୟୁକୋମେନ୍ ବାୟୁମଣ୍ଡଳୀୟ ଇଞ୍ଜିନ୍ (୧୭୧୨)',
    },
    engineType: {
      en: 'Atmospheric Vacuum Beam Engine',
      hi: 'वायुमंडलीय वैक्यूम बीम इंजन',
      or: 'ବାୟୁମଣ୍ଡଳୀୟ ଭାକ୍ୟୁମ୍ ବିମ୍ ଇଞ୍ଜିନ୍',
    },
    description: {
      en: 'Steam fills beneath the brass piston and is cooled inside the same cylinder with cold water spray, creating a partial vacuum so atmospheric air pressure pushes the piston down.',
      hi: 'भाप पीतल के पिस्टन के नीचे भरती है और उसी सिलेंडर में ठंडे पानी से ठंडी होकर आंशिक वैक्यूम बनाती है, जिससे वायुमंडलीय दबाव पिस्टन को नीचे धकेलता है।',
      or: 'ବାଷ୍ପ ପିତ୍ତଳ ପିଷ୍ଟନ୍ ତଳେ ଭରିଯାଏ ଏବଂ ସେହି ସିଲିଣ୍ଡର ଭିତରେ ଥଣ୍ଡା ପାଣିରେ ଥଣ୍ଡା ହୋଇ ଶୂନ୍ୟସ୍ଥାନ ସୃଷ୍ଟି କରେ, ଯାହାଦ୍ୱାରା ବାୟୁଚାପ ପିଷ୍ଟନକୁ ତଳକୁ ଠେଲିଦିଏ।',
    },
    previousBottleneck: {
      en: 'Savery pumps could not lift water safely from deep mines.',
      hi: 'सेवरी का पंप गहरी खदानों से सुरक्षित पानी नहीं निकाल पाता था।',
      or: 'ସେଭେରୀ ପମ୍ପ ଗଭୀର ଖଣିରୁ ନିରାପଦରେ ପାଣି ଉଠାଇ ପାରୁନଥିଲା।',
    },
    keyBreakthrough: {
      en: 'Piston-and-cylinder coupled to a rocking timber beam for deep mine drainage.',
      hi: 'गहरी खदानों से पानी निकालने के लिए पिस्टन-सिलेंडर को रॉकिंग बीम से जोड़ा गया।',
      or: 'ଗଭୀର ଖଣିରୁ ପାଣି ନିଷ୍କାସନ ପାଇଁ ପିଷ୍ଟନ୍-ସିଲିଣ୍ଡରକୁ ବିମ୍ ସହିତ ଯୋଡ଼ାଗଲା।',
    },
    maxEfficiencyLabel: '~1.5–2% (Early Atmospheric)',
    cycleSteps: {
      en: [
        '1. Low-pressure steam fills cylinder beneath piston.',
        '2. Cold water jet condenses steam inside the same cylinder.',
        '3. Partial vacuum forms below piston.',
        '4. Atmospheric pressure pushes piston down, lifting mine pump rod.',
      ],
      hi: [
        '1. कम दबाव की भाप पिस्टन के नीचे सिलेंडर भरती है।',
        '2. ठंडे पानी की फुहार उसी सिलेंडर में भाप को संघनित करती है।',
        '3. पिस्टन के नीचे आंशिक वैक्यूम बनता है।',
        '4. वायुमंडलीय दाब पिस्टन को नीचे दबाता है जिससे पंप रॉड ऊपर उठती है।',
      ],
      or: [
        '୧. କମ୍ ଚାପର ବାଷ୍ପ ପିଷ୍ଟନ୍ ତଳେ ସିଲିଣ୍ଡରକୁ ଭରିଦିଏ।',
        '୨. ଥଣ୍ଡା ପାଣି ସିଲିଣ୍ଡର ଭିତରେ ବାଷ୍ପକୁ ଘନୀଭୂତ କରେ।',
        '୩. ପିଷ୍ଟନ୍ ତଳେ ଆଂଶିକ ଶୂନ୍ୟସ୍ଥାନ ସୃଷ୍ଟି ହୁଏ।',
        '୪. ବାୟୁମଣ୍ଡଳୀୟ ଚାପ ପିଷ୍ଟନକୁ ତଳକୁ ଠେଲେ ଏବଂ ଖଣି ପମ୍ପ ରଡ୍ ଉଠାଏ।',
      ],
    },
    comparison: {
      fuelEfficiency: 'Very Low (~1.5%)',
      operatingPressure: 'Atmospheric (~15 PSI)',
      flywheel: false,
      separateCondenser: false,
      mobility: 'Stationary (Mine House)',
      primaryApplication: 'Deep Coal Mine Drainage',
    },
  },
  {
    id: 2,
    year: 1769,
    inventor: 'James Watt',
    shortTitle: {
      en: 'Stage 2 · Separate Condenser (1769)',
      hi: 'चरण 2 · पृथक कंडेनसर (1769)',
      or: 'ପର୍ଯ୍ୟାୟ ୨ · ପୃଥକ୍ କଣ୍ଡେନସର୍ (୧୭୬୯)',
    },
    fullTitle: {
      en: 'Stage 2: James Watt Separate Condenser Engine (1769)',
      hi: 'चरण 2: जेम्स वॉट पृथक कंडेनसर इंजन (1769)',
      or: 'ପର୍ଯ୍ୟାୟ ୨: ଜେମ୍ସ ୱାଟ୍ ପୃଥକ୍ କଣ୍ଡେନସର୍ ଇଞ୍ଜିନ୍ (୧୭୬୯)',
    },
    engineType: {
      en: 'Rotary Beam & Separate Condenser',
      hi: 'रोटरी बीम एवं पृथक कंडेनसर',
      or: 'ରୋଟାରୀ ବିମ୍ ଓ ପୃଥକ୍ କଣ୍ଡେନସର୍',
    },
    description: {
      en: 'Exhaust steam is routed into a separate cooled condenser chamber, keeping the main working cylinder continuously hot while a heavy flywheel smooths rotary output.',
      hi: 'बची हुई भाप को एक अलग ठंडे कंडेनसर कक्ष में भेजा जाता है, जिससे मुख्य सिलेंडर लगातार गर्म रहता है और भारी फ्लाईव्हील घूर्णन को सुचारू बनाता है।',
      or: 'ବାଷ୍ପକୁ ଏକ ଅଲଗା ଥଣ୍ଡା କଣ୍ଡେନସର୍ କୋଠରୀକୁ ପଠାଯାଏ, ଯାହା ମୂଳ ସିଲିଣ୍ଡରକୁ ଗରମ ରଖେ ଏବଂ ଫ୍ଲାଇହ୍ୱିଲ୍ ଘୂର୍ଣ୍ଣନକୁ ସ୍ଥିର କରେ।',
    },
    previousBottleneck: {
      en: 'Newcomen wasted ~75% of coal reheating a cooled cylinder every stroke.',
      hi: 'न्यूकॉमेन इंजन हर स्ट्रोक में ठंडे सिलेंडर को दोबारा गर्म करने में 75% कोयला बर्बाद करता था।',
      or: 'ନ୍ୟୁକୋମେନ୍ ଇଞ୍ଜିନ୍ ପ୍ରତି ଷ୍ଟ୍ରୋକରେ ଥଣ୍ଡା ସିଲିଣ୍ଡରକୁ ଗରମ କରିବାରେ ୭୫% କୋଇଲା ନଷ୍ଟ କରୁଥିଲା।',
    },
    keyBreakthrough: {
      en: 'Separate condenser + steam jacket + flywheel for continuous factory rotary power.',
      hi: 'पृथक कंडेनसर, स्टीम जैकेट और कारखानों के लिए निरंतर रोटरी फ्लाईव्हील।',
      or: 'ପୃଥକ୍ କଣ୍ଡେନସର୍, ଷ୍ଟିମ୍ ଜ୍ୟାକେଟ୍ ଏବଂ କାରଖାନା ପାଇଁ ନିରନ୍ତର ଘୂର୍ଣ୍ଣନ ଶକ୍ତି।',
    },
    maxEfficiencyLabel: '~4–6% (75% Fuel Savings)',
    cycleSteps: {
      en: [
        '1. Steam enters insulated hot working cylinder.',
        '2. Valve opens to route exhaust steam into separate cooled condenser.',
        '3. Main cylinder stays hot—cutting coal consumption by ~75%.',
        '4. Sun-and-planet / crank linkage turns heavy flywheel smoothly.',
      ],
      hi: [
        '1. भाप गर्म और इंसुलेटेड मुख्य सिलेंडर में प्रवेश करती है।',
        '2. वाल्व खुलने पर भाप अलग ठंडे कंडेनसर में जाती है।',
        '3. मुख्य सिलेंडर गर्म रहता है जिससे कोयले की खपत 75% घटती है।',
        '4. क्रैंक लिंकेज भारी फ्लाईव्हील को सुचारू रूप से घुमाता है।',
      ],
      or: [
        '୧. ବାଷ୍ପ ଗରମ ମୁଖ୍ୟ ସିଲିଣ୍ଡର ଭିତରକୁ ପ୍ରବେଶ କରେ।',
        '୨. ଭାଲ୍‌ଭ ଖୋଲିବା ପରେ ବାଷ୍ପ ଅଲଗା ଥଣ୍ଡା କଣ୍ଡେନସର୍ ଭିତରକୁ ଯାଏ।',
        '୩. ମୁଖ୍ୟ ସିଲିଣ୍ଡର ଗରମ ରୁହେ—କୋଇଲା ଖର୍ଚ୍ଚ ୭୫% କମିଯାଏ।',
        '୪. କ୍ରାଙ୍କ୍ ଲିଙ୍କେଜ୍ ଭାରୀ ଫ୍ଲାଇହ୍ୱିଲକୁ ସହଜରେ ଘୂରାଏ।',
      ],
    },
    comparison: {
      fuelEfficiency: 'Moderate (~5%, 4x better)',
      operatingPressure: 'Low (~20–25 PSI)',
      flywheel: true,
      separateCondenser: true,
      mobility: 'Stationary (Mills & Factories)',
      primaryApplication: 'Textile Mills & Rotary Machinery',
    },
  },
  {
    id: 3,
    year: 1804,
    inventor: 'Richard Trevithick',
    shortTitle: {
      en: 'Stage 3 · High-Pressure Boiler (1804)',
      hi: 'चरण 3 · उच्च-दाब बॉयलर (1804)',
      or: 'ପର୍ଯ୍ୟାୟ ୩ · ଉଚ୍ଚ-ଚାପ ବୟଲର (୧୮୦୪)',
    },
    fullTitle: {
      en: 'Stage 3: Trevithick High-Pressure Boiler (1804)',
      hi: 'चरण 3: ट्रेविथिक उच्च-दाब बॉयलर (1804)',
      or: 'ପର୍ଯ୍ୟାୟ ୩: ଟ୍ରେଭିଥିକ୍ ଉଚ୍ଚ-ଚାପ ବୟଲର (୧୮୦୪)',
    },
    engineType: {
      en: 'Compact High-Pressure "Strong Steam" Engine',
      hi: 'कॉम्पैक्ट उच्च-दाब "स्ट्रॉन्ग स्टीम" इंजन',
      or: 'କମ୍ପାକ୍ଟ ଉଚ୍ଚ-ଚାପ "ଷ୍ଟ୍ରଙ୍ଗ୍ ଷ୍ଟିମ୍" ଇଞ୍ଜିନ୍',
    },
    description: {
      en: 'Eliminates the bulky condenser entirely by using high-pressure steam pushing directly against the piston and venting spent steam up a chimney—making the engine light enough for rails.',
      hi: 'भारी कंडेनसर को हटाकर उच्च-दाब वाली भाप से सीधे पिस्टन को चलाया गया और चिमनी से निकास किया गया, जिससे इंजन पटरियों पर चलने लायक हल्का बन गया।',
      or: 'ଭାରୀ କଣ୍ଡେନସରକୁ ହଟାଇ ଉଚ୍ଚ-ଚାପ ବାଷ୍ପ ଦ୍ୱାରା ସିଧାସଳଖ ପିଷ୍ଟନ୍ ଚଳାଗଲା, ଯାହା ଇଞ୍ଜିନକୁ ରେଳପଥ ପାଇଁ ହାଲୁକା କରିଦେଲା।',
    },
    previousBottleneck: {
      en: 'Watt engines were too heavy and bulky to propel themselves on wheels.',
      hi: 'वॉट के इंजन इतने बड़े और भारी थे कि पहियों पर खुद नहीं चल सकते थे।',
      or: 'ୱାଟଙ୍କ ଇଞ୍ଜିନ୍ ଏତେ ଭାରୀ ଥିଲା ଯେ ଏହା ଚକ ଉପରେ ନିଜେ ଗତି କରିପାରୁ ନଥିଲା।',
    },
    keyBreakthrough: {
      en: 'High-pressure wrought-iron boiler + chimney exhaust draft, enabling mobile rail engines.',
      hi: 'उच्च-दाब बॉयलर और चिमनी ड्राफ्ट, जिससे विश्व का पहला रेल इंजन संभव हुआ।',
      or: 'ଉଚ୍ଚ-ଚାପ ବୟଲର ଓ ଚିମିନି ଡ୍ରାଫ୍ଟ, ଯାହା ବିଶ୍ୱର ପ୍ରଥମ ରେଳ ଇଞ୍ଜିନ୍ ସମ୍ଭବ କଲା।',
    },
    maxEfficiencyLabel: '~7–8% (Compact Mobile Power)',
    cycleSteps: {
      en: [
        '1. Return-flue boiler builds pressurized "strong steam" (40–100+ PSI).',
        '2. High-pressure steam drives compact horizontal cylinder directly.',
        '3. Spent steam exhausts through chimney stack, boosting furnace draft.',
        '4. Geared connecting rod drives flanged rail wheels at Penydarren.',
      ],
      hi: [
        '1. रिटर्न-फ्लू बॉयलर उच्च-दाब "स्ट्रॉन्ग स्टीम" (40–100+ PSI) बनाता है।',
        '2. उच्च दाब भाप छोटे क्षैतिज सिलेंडर को सीधे चलाती है।',
        '3. निकास भाप चिमनी से निकलकर भट्टी में हवा का प्रवाह बढ़ाती है।',
        '4. गियर वाली कनेक्टिंग रॉड रेल पहियों को घुमाती है।',
      ],
      or: [
        '୧. ରିଟର୍ଣ୍ଣ-ଫ୍ଲୁ ବୟଲର ଉଚ୍ଚ-ଚାପ ବାଷ୍ପ (40–100+ PSI) ସୃଷ୍ଟି କରେ।',
        '୨. ଉଚ୍ଚ ଚାପ ବାଷ୍ପ ଛୋଟ ସିଲିଣ୍ଡରକୁ ସିଧାସଳଖ ଚଳାଏ।',
        '୩. ନିଷ୍କାସିତ ବାଷ୍ପ ଚିମିନି ଦେଇ ବାହାରି ନିଆଁକୁ ତେଜ କରେ।',
        '୪. ଗିଅର୍ ଯୁକ୍ତ କନେକ୍ଟିଂ ରଡ୍ ରେଳ ଚକକୁ ଘୂରାଏ।',
      ],
    },
    comparison: {
      fuelEfficiency: 'Higher (~7%)',
      operatingPressure: 'High (45–110 PSI)',
      flywheel: true,
      separateCondenser: false,
      mobility: 'Mobile (First Rail Trials)',
      primaryApplication: 'Penydarren Tramway & Portable Power',
    },
  },
  {
    id: 4,
    year: 1829,
    inventor: 'George & Robert Stephenson',
    shortTitle: {
      en: 'Stage 4 · Rocket Locomotive (1829)',
      hi: 'चरण 4 · रॉकेट लोकोमोटिव (1829)',
      or: 'ପର୍ଯ୍ୟାୟ ୪ · ରକେଟ୍ ଲୋକୋମୋଟିଭ୍ (୧୮୨୯)',
    },
    fullTitle: {
      en: "Stage 4: Stephenson's Rocket Locomotive Drive (1829)",
      hi: 'चरण 4: स्टीफेंसन का रॉकेट लोकोमोटिव (1829)',
      or: 'ପର୍ଯ୍ୟାୟ ୪: ଷ୍ଟିଫେନସନଙ୍କ ରକେଟ୍ ଲୋକୋମୋଟିଭ୍ (୧୮୨୯)',
    },
    engineType: {
      en: 'Multi-Tube Fire Boiler & Direct-Drive Locomotive',
      hi: 'मल्टी-ट्यूब फायर बॉयलर एवं डायरेक्ट-ड्राइव लोकोमोटिव',
      or: 'ମଲ୍ଟି-ଟ୍ୟୁବ୍ ଫାୟାର୍ ବୟଲର ଓ ଡାଇରେକ୍ଟ-ଡ୍ରାଇଭ୍ ଲୋକୋମୋଟିଭ୍',
    },
    description: {
      en: 'Combines a water-jacketed firebox, 25 copper fire-tubes for massive heat-transfer area, and a blastpipe chimney draft driving angled pistons connected directly to large front wheels.',
      hi: 'वॉटर-जैकेट फायरबॉक्स, 25 तांबे की ट्यूबों वाला बॉयलर और ब्लास्टपाइप चिमनी ड्राफ्ट मिलकर सीधे आगे के बड़े पहियों को तेज़ गति से चलाते हैं।',
      or: 'ୱାଟର୍-ଜ୍ୟାକେଟ୍ ଫାୟାରବକ୍ସ, ୨୫ଟି ତମ୍ବା ନଳୀ ବିଶିଷ୍ଟ ବୟଲର ଏବଂ ବ୍ଲାଷ୍ଟପାଇପ୍ ଚିମିନି ସିଧାସଳଖ ଆଗ ବଡ଼ ଚକଗୁଡ଼ିକୁ ଦ୍ରୁତ ଗତିରେ ଚଳାଏ।',
    },
    previousBottleneck: {
      en: 'Early locomotives ran out of steam rapidly during sustained commercial speeds.',
      hi: 'शुरुआती लोकोमोटिव लगातार तेज़ गति पर पर्याप्त भाप बनाए रखने में असफल रहते थे।',
      or: 'ପ୍ରାରମ୍ଭିକ ଲୋକୋମୋଟିଭ୍ ନିରନ୍ତର ଦ୍ରୁତ ଗତିରେ ଯଥେଷ୍ଟ ବାଷ୍ପ ଉତ୍ପାଦନ କରିପାରୁ ନଥିଲା।',
    },
    keyBreakthrough: {
      en: '25-tube fire boiler + steam blastpipe + direct crankpin wheel drive (Rainhill Trials winner).',
      hi: '25-ट्यूब बॉयलर, स्टीम ब्लास्टपाइप और डायरेक्ट क्रैंकपिन व्हील ड्राइव।',
      or: '୨୫-ଟ୍ୟୁବ୍ ବୟଲର, ଷ୍ଟିମ୍ ବ୍ଲାଷ୍ଟପାଇପ୍ ଏବଂ ଡାଇରେକ୍ଟ କ୍ରାଙ୍କପିନ୍ ହ୍ୱିଲ୍ ଡ୍ରାଇଭ୍।',
    },
    maxEfficiencyLabel: '~10–12% (Commercial Rail Speed)',
    cycleSteps: {
      en: [
        '1. Water-jacketed firebox sends hot flue gases through 25 copper boiler tubes.',
        '2. High-surface heating boils water rapidly even at 30 mph.',
        '3. Angled cylinders push crossheads and connecting rods directly onto front crankpins.',
        '4. Exhaust blastpipe shoots steam up chimney, pulling fresh oxygen through coal fire.',
      ],
      hi: [
        '1. फायरबॉक्स की गर्म गैसें 25 तांबे की बॉयलर ट्यूबों से होकर गुजरती हैं।',
        '2. अधिक सतह क्षेत्र से 30 मील/घंटा की गति पर भी तेज़ी से भाप बनती है।',
        '3. तिरछे सिलेंडर क्रॉसहेड और कनेक्टिंग रॉड से सीधे बड़े पहिये घुमाते हैं।',
        '4. ब्लास्टपाइप से निकली भाप चिमनी में तेज़ ड्राफ्ट बनाकर आग को तेज करती है।',
      ],
      or: [
        '୧. ଫାୟାରବକ୍ସର ଗରମ ଗ୍ୟାସ୍ ୨୫ଟି ତମ୍ବା ବୟଲର ନଳୀ ଦେଇ ପ୍ରବାହିତ ହୁଏ।',
        '୨. ଅଧିକ ତାପ ପୃଷ୍ଠ ଯୋଗୁଁ ଦ୍ରୁତ ଗତିରେ ମଧ୍ୟ ପ୍ରଚୁର ବାଷ୍ପ ସୃଷ୍ଟି ହୁଏ।',
        '୩. ତେରଛା ସିଲିଣ୍ଡର କନେକ୍ଟିଂ ରଡ୍ ସାହାଯ୍ୟରେ ସିଧାସଳଖ ଆଗ ବଡ଼ ଚକ ଘୂରାଏ।',
        '୪. ବ୍ଲାଷ୍ଟପାଇପ୍ ବାଷ୍ପ ଚିମିନି ଦେଇ ବାହାରି କୋଇଲା ନିଆଁକୁ ଅଧିକ ପ୍ରଜ୍ୱଳିତ କରେ।',
      ],
    },
    comparison: {
      fuelEfficiency: 'Best in Era (~10–12%)',
      operatingPressure: 'High (50–130+ PSI)',
      flywheel: false,
      separateCondenser: false,
      mobility: 'High-Speed Rail (30 mph)',
      primaryApplication: 'Inter-City Passenger & Freight Rail',
    },
  },
];

export const ENGINE_PARTS: EnginePartInfo[] = [
  {
    id: 'boiler',
    stages: [1, 2, 3, 4],
    material: 'Riveted Wrought Iron / Copper Fire Tubes',
    name: {
      en: 'Firebox & Boiler',
      hi: 'फायरबॉक्स और बॉयलर',
      or: 'ଫାୟାରବକ୍ସ ଓ ବୟଲର',
    },
    functionDesc: {
      en: 'Transfers thermal energy from burning coal into pressurized water and steam. Rocket added 25 copper fire-tubes to multiply heating surface area.',
      hi: 'जलते कोयले की ऊष्मा को पानी में स्थानांतरित कर दाबयुक्त भाप बनाता है। रॉकेट में 25 तांबे की ट्यूबें जोड़ी गईं।',
      or: 'ଜଳୁଥିବା କୋଇଲାର ତାପକୁ ପାଣିକୁ ଦେଇ ଚାପଯୁକ୍ତ ବାଷ୍ପ ସୃଷ୍ଟି କରେ। ରକେଟରେ ୨୫ଟି ତମ୍ବା ନଳୀ ବ୍ୟବହୃତ ହୋଇଥିଲା।',
    },
    historicalNote: {
      en: 'Boiler strength limited early engines until Trevithick mastered wrought-iron high-pressure vessels.',
      hi: 'ट्रेविथिक के उच्च-दाब रॉट-आयरन बॉयलर से पहले कमज़ोर बॉयलर सबसे बड़ी बाधा थे।',
      or: 'ଟ୍ରେଭିଥିକଙ୍କ ଉଚ୍ଚ-ଚାପ ବୟଲର ପୂର୍ବରୁ ଦୁର୍ବଳ ବୟଲର ମୁଖ୍ୟ ପ୍ରତିବନ୍ଧକ ଥିଲା।',
    },
  },
  {
    id: 'cylinder',
    stages: [1, 2, 3, 4],
    material: 'Bored Cast Iron / Brass',
    name: {
      en: 'Cylinder & Piston',
      hi: 'सिलेंडर और पिस्टन',
      or: 'ସିଲିଣ୍ଡର ଓ ପିଷ୍ଟନ୍',
    },
    functionDesc: {
      en: 'Converts steam pressure differentials (F = ΔP · A) into linear reciprocating mechanical motion.',
      hi: 'भाप के दाबांतर (F = ΔP · A) को सीधी रेखीय यांत्रिक गति में बदलता है।',
      or: 'ବାଷ୍ପ ଚାପ ପାର୍ଥକ୍ୟ (F = ΔP · A) କୁ ସରଳରେଖୀୟ ଯାନ୍ତ୍ରିକ ଗତିରେ ପରିଣତ କରେ।',
    },
    historicalNote: {
      en: 'John Wilkinson’s precision cannon-boring machine in 1774 enabled Watt’s tight cylinder tolerances.',
      hi: '1774 में विल्किंसन की बोरिंग मशीन ने वॉट के सटीक सिलेंडर निर्माण को संभव बनाया।',
      or: '୧୭୭୪ରେ ୱିଲକିନସନଙ୍କ ବୋରିଂ ମେସିନ୍ ୱାଟଙ୍କ ସଠିକ୍ ସିଲିଣ୍ଡର ନିର୍ମାଣ ସମ୍ଭବ କରିଥିଲା।',
    },
  },
  {
    id: 'condenser',
    stages: [2],
    material: 'Submerged Copper & Cast Iron Chamber',
    name: {
      en: 'Separate Condenser',
      hi: 'पृथक कंडेनसर',
      or: 'ପୃଥକ୍ କଣ୍ଡେନସର୍',
    },
    functionDesc: {
      en: 'Condenses exhaust steam back to water in an isolated cold chamber so the main steam cylinder never cools down.',
      hi: 'एक अलग ठंडे कक्ष में भाप को पानी में बदलता है ताकि मुख्य सिलेंडर कभी ठंडा न हो।',
      or: 'ଏକ ଅଲଗା ଥଣ୍ଡା କୋଠରୀରେ ବାଷ୍ପକୁ ପାଣିରେ ପରିଣତ କରେ ଯେପରି ମୂଳ ସିଲିଣ୍ଡର ଥଣ୍ଡା ନହୁଏ।',
    },
    historicalNote: {
      en: 'James Watt’s 1765–1769 breakthrough cut coal consumption by roughly 75%.',
      hi: 'जेम्स वॉट के इस 1769 के आविष्कार ने कोयले की खपत लगभग 75% कम कर दी।',
      or: 'ଜେମ୍ସ ୱାଟଙ୍କ ୧୭୬୯ର ଏହି ଉଦ୍ଭାବନ କୋଇଲା ଖର୍ଚ୍ଚ ପ୍ରାୟ ୭୫% କମାଇ ଦେଇଥିଲା।',
    },
  },
  {
    id: 'wheel',
    stages: [1, 2, 3, 4],
    material: 'Cast Iron Rim / Wrought Iron Tires',
    name: {
      en: 'Flywheel / Locomotive Drive Wheel',
      hi: 'फ्लाईव्हील / लोकोमोटिव ड्राइव व्हील',
      or: 'ଫ୍ଲାଇହ୍ୱିଲ୍ / ଲୋକୋମୋଟିଭ୍ ଡ୍ରାଇଭ୍ ଚକ',
    },
    functionDesc: {
      en: 'In stationary engines, stores rotational inertia for smooth factory torque; in Rocket, directly converts crankpin thrust into rail traction.',
      hi: 'स्थिर इंजनों में घूर्णन ऊर्जा संचित करता है; रॉकेट में सीधे क्रैंकपिन के बल से पटरी पर गति प्रदान करता है।',
      or: 'ସ୍ଥିର ଇଞ୍ଜିନରେ ଘୂର୍ଣ୍ଣନ ଶକ୍ତି ସଞ୍ଚୟ କରେ; ରକେଟରେ ସିଧାସଳଖ ରେଳ ଧାରଣାରେ ଗତି ପ୍ରଦାନ କରେ।',
    },
    historicalNote: {
      en: 'Direct crankpin drive on Rocket eliminated heavy intermediate gears.',
      hi: 'रॉकेट में सीधे क्रैंकपिन ड्राइव ने भारी गियर प्रणाली की आवश्यकता समाप्त कर दी।',
      or: 'ରକେଟରେ ଡାଇରେକ୍ଟ କ୍ରାଙ୍କପିନ୍ ଡ୍ରାଇଭ୍ ଭାରୀ ଗିଅରର ଆବଶ୍ୟକତା ଦୂର କଲା।',
    },
  },
  {
    id: 'blastpipe',
    stages: [3, 4],
    material: 'Tapered Iron Exhaust Nozzle & Chimney',
    name: {
      en: 'Steam Blastpipe & Chimney',
      hi: 'स्टीम ब्लास्टपाइप और चिमनी',
      or: 'ଷ୍ଟିମ୍ ବ୍ଲାଷ୍ଟପାଇପ୍ ଓ ଚିମିନି',
    },
    functionDesc: {
      en: 'Channels spent cylinder steam upward inside the chimney to create a partial vacuum that pulls fresh air through the burning coal bed.',
      hi: 'बची हुई भाप को चिमनी के भीतर ऊपर भेजता है जिससे कोयले की भट्टी में ताज़ी हवा खिंचती है।',
      or: 'ନିଷ୍କାସିତ ବାଷ୍ପକୁ ଚିମିନି ଭିତରେ ଉପରକୁ ପଠାଇ କୋଇଲା ନିଆଁକୁ ଅଧିକ ବାୟୁ ଟାଣି ଆଣେ।',
    },
    historicalNote: {
      en: 'Created a self-regulating feedback loop: faster speed -> more exhaust -> hotter fire -> more steam!',
      hi: 'इसने एक स्व-नियंत्रित चक्र बनाया: तेज़ गति -> अधिक भाप निकास -> तेज़ आग -> अधिक शक्ति!',
      or: 'ଏହା ଏକ ସ୍ୱୟଂ-ନିୟନ୍ତ୍ରିତ ଚକ୍ର ସୃଷ୍ଟି କଲା: ଅଧିକ ଗତି -> ଅଧିକ ବାଷ୍ପ -> ଅଧିକ ନିଆଁ -> ଅଧିକ ଶକ୍ତି!',
    },
  },
];

export const PIONEERS: Pioneer[] = [
  {
    id: 'savery',
    year: 1698,
    name: 'Thomas Savery',
    title: {
      en: 'The Steam Pump Pioneer',
      hi: 'स्टीम पंप के अग्रदूत',
      or: 'ବାଷ୍ପ ପମ୍ପର ଅଗ୍ରଦୂତ',
    },
    lifespan: 'c. 1650 – 1715',
    location: 'London & Cornwall, England',
    simulatorStage: 1,
    blueprintId: 'bp-savery',
    problem: {
      en: 'Deep tin and coal mines flooded relentlessly, forcing costly teams of hundreds of horses to haul water buckets continuously.',
      hi: 'गहरी टिन और कोयला खदानों में लगातार पानी भर जाता था, जिसे निकालने के लिए सैकड़ों घोड़ों का सहारा लेना पड़ता था।',
      or: 'ଗଭୀର କୋଇଲା ଓ ଟିଣ ଖଣିରେ ପାଣି ଭରି ଯାଉଥିଲା, ଯାହା ନିଷ୍କାସନ ପାଇଁ ଶହ ଶହ ଘୋଡ଼ା ନିୟୋଜିତ ହେଉଥିଲେ।',
    },
    solvedFromPrevious: {
      en: 'Replaced animal-powered bucket chains with direct steam condensation suction.',
      hi: 'जानवरों द्वारा खींची जाने वाली बाल्टी प्रणालियों की जगह भाप के वैक्यूम सक्शन का उपयोग किया।',
      or: 'ପଶୁଚାଳିତ ପାଣି ଉଠା ଯନ୍ତ୍ର ବଦଳରେ ବାଷ୍ପ ଚାପ ଓ ଶୂନ୍ୟସ୍ଥାନର ବ୍ୟବହାର କଲେ।',
    },
    breakthrough: {
      en: 'Patented the "Miner’s Friend" (1698)—a pistonless steam pump that used alternating steam pressure and water-cooled vacuum to draw water upward.',
      hi: '1698 में बिना पिस्टन वाला "माइनर्स फ्रेंड" भाप पंप बनाया जिसने वैक्यूम और भाप दाब से पानी ऊपर खींचा।',
      or: '୧୬୯୮ରେ ବିନା ପିଷ୍ଟନରେ "ମାଇନର୍ସ ଫ୍ରେଣ୍ଡ" ବାଷ୍ପ ପମ୍ପ ଉଦ୍ଭାବନ କଲେ।',
    },
    impact: {
      en: 'Proved for the first time in history that thermal energy from coal could perform industrial pumping work.',
      hi: 'इतिहास में पहली बार सिद्ध किया कि कोयले की ऊष्मा से औद्योगिक पंपिंग कार्य किया जा सकता है।',
      or: 'ଇତିହାସରେ ପ୍ରଥମ ଥର ପାଇଁ ପ୍ରମାଣ କଲେ ଯେ କୋଇଲାର ତାପ ଶକ୍ତି ଶିଳ୍ପ କାମ କରିପାରିବ।',
    },
    formula: {
      title: 'Hydrostatic Suction Lift',
      equation: 'P = ρ · g · h',
      explanation: {
        en: 'Required steam pressure rises directly with water column height h; atmospheric vacuum alone caps suction at ~9–10 m.',
        hi: 'पानी को ऊँचाई h तक उठाने के लिए आवश्यक दाब ऊँचाई के अनुपात में बढ़ता है; वायुमंडलीय सक्शन ~9–10 मीटर तक सीमित था।',
        or: 'ପାଣିକୁ h ଉଚ୍ଚତାକୁ ଉଠାଇବା ପାଇଁ ଆବଶ୍ୟକ ଚାପ ଉଚ୍ଚତା ସହିତ ବଢ଼େ; ବାୟୁମଣ୍ଡଳୀୟ ଶୂନ୍ୟସ୍ଥାନ ପ୍ରାୟ ୧୦ ମିଟର ପର୍ଯ୍ୟନ୍ତ ସୀମିତ ଥିଲା।',
      },
    },
    beforeAfter: {
      before: {
        en: '500 horses required to drain a single deep mine shaft.',
        hi: 'एक गहरी खदान खाली करने के लिए 500 घोड़ों की आवश्यकता।',
        or: 'ଗୋଟିଏ ଗଭୀର ଖଣି ଖାଲି କରିବାକୁ ୫୦୦ ଘୋଡ଼ା ଦରକାର ହେଉଥିଲା।',
      },
      after: {
        en: 'Thermal coal-fired vessel lifts water without animal labor.',
        hi: 'कोयले से चलने वाले पात्र ने बिना पशु श्रम के पानी उठाया।',
        or: 'କୋଇଲା ଚାଳିତ ବାଷ୍ପ ଯନ୍ତ୍ର ବିନା ପଶୁ ଶ୍ରମରେ ପାଣି ଉଠାଇଲା।',
      },
      gain: {
        en: 'First practical industrial bridge from heat to mechanical work.',
        hi: 'ऊष्मा से यांत्रिक कार्य का पहला व्यावहारिक औद्योगिक सेतु।',
        or: 'ତାପରୁ ଯାନ୍ତ୍ରିକ କାର୍ଯ୍ୟର ପ୍ରଥମ ଶିଳ୍ପ ପ୍ରୟୋଗ।',
      },
    },
  },
  {
    id: 'newcomen',
    year: 1712,
    name: 'Thomas Newcomen',
    title: {
      en: 'Atmospheric Beam Engine Architect',
      hi: 'वायुमंडलीय बीम इंजन निर्माता',
      or: 'ବାୟୁମଣ୍ଡଳୀୟ ବିମ୍ ଇଞ୍ଜିନ୍ ନିର୍ମାତା',
    },
    lifespan: '1664 – 1729',
    location: 'Dudley Castle, Coalbrookdale, England',
    simulatorStage: 1,
    blueprintId: 'bp-newcomen',
    problem: {
      en: 'Savery’s high-pressure boiler vessels ruptured frequently when lifting water out of deeper mines.',
      hi: 'गहरी खदानों के लिए आवश्यक उच्च दाब से सेवरी के बॉयलर अक्सर फट जाते थे।',
      or: 'ଗଭୀର ଖଣିରୁ ପାଣି ଉଠାଇବା ବେଳେ ଉଚ୍ଚ ଚାପ ଯୋଗୁଁ ସେଭେରୀଙ୍କ ବୟଲର ଫାଟି ଯାଉଥିଲା।',
    },
    solvedFromPrevious: {
      en: 'Eliminated dangerous high-pressure boilers by pairing a low-pressure steam cylinder and brass piston with atmospheric air pressure.',
      hi: 'कम दाब वाले सिलेंडर और पीतल के पिस्टन को वायुमंडलीय दाब से जोड़कर खतरनाक बॉयलर विस्फोट समाप्त किए।',
      or: 'କମ୍ ଚାପ ସିଲିଣ୍ଡର ଓ ପିତ୍ତଳ ପିଷ୍ଟନ୍ ସହିତ ବାୟୁମଣ୍ଡଳୀୟ ଚାପ ବ୍ୟବହାର କରି ବିପଦଜନକ ଉଚ୍ଚ ଚାପ ଦୂର କଲେ।',
    },
    breakthrough: {
      en: 'Constructed the 1712 atmospheric engine at Conygree Coalworks: cold water injected into the cylinder condensed steam, letting air weight drive the rocking beam.',
      hi: '1712 में डडली कैसल में वायुमंडलीय इंजन बनाया जिसमें सिलेंडर में ठंडा पानी छिड़ककर वैक्यूम से बीम चलाई गई।',
      or: '୧୭୧୨ରେ ବାୟୁମଣ୍ଡଳୀୟ ଇଞ୍ଜିନ୍ ନିର୍ମାଣ କଲେ ଯେଉଁଥିରେ ସିଲିଣ୍ଡର ଭିତରେ ଥଣ୍ଡା ପାଣି ଦ୍ୱାରା ଶୂନ୍ୟସ୍ଥାନ ସୃଷ୍ଟି କରାଗଲା।',
    },
    impact: {
      en: 'Powered mine drainage across Britain and Europe for over 60 years, unlocking deep coal reserves.',
      hi: '60 से अधिक वर्षों तक ब्रिटेन की खदानों को चलाया और गहरे कोयला भंडार खोले।',
      or: '୬୦ ବର୍ଷରୁ ଅଧିକ ସମୟ ଧରି ବ୍ରିଟେନର ଖଣିରୁ ପାଣି ନିଷ୍କାସନ କରି କୋଇଲା ଉତ୍ତୋଳନ ସମ୍ଭବ କଲା।',
    },
    formula: {
      title: 'Atmospheric Piston Force',
      equation: 'F = ΔP · A',
      explanation: {
        en: 'Force equals pressure difference across piston (~14.7 PSI max) multiplied by cylinder cross-sectional area A.',
        hi: 'बल बराबर पिस्टन पर दाबांतर (ΔP) गुणा सिलेंडर का क्षेत्रफल (A)।',
        or: 'ବଳ = ପିଷ୍ଟନ୍ ଉପରେ ଚାପ ପାର୍ଥକ୍ୟ (ΔP) × ସିଲିଣ୍ଡର କ୍ଷେତ୍ରଫଳ (A)।',
      },
    },
    beforeAfter: {
      before: {
        en: 'Depth limited by solder joints and Savery boiler rupture risk.',
        hi: 'बॉयलर फटने के डर से खदान की गहराई सीमित थी।',
        or: 'ବୟଲର ଫାଟିବା ଭୟରେ ଖଣିର ଗଭୀରତା ସୀମିତ ଥିଲା।',
      },
      after: {
        en: 'Safe atmospheric pressure operates at ~1–2 PSI boiler gauge.',
        hi: 'सुरक्षित वायुमंडलीय दाब के साथ बिना विस्फोट खदान की गहराई दोगुनी हुई।',
        or: 'ନିରାପଦ କମ୍ ଚାପରେ ଗଭୀର ଖଣିରୁ ସହଜରେ ପାଣି ନିଷ୍କାସନ।',
      },
      gain: {
        en: 'Introduced the piston-and-cylinder—the core heart of modern engines.',
        hi: 'पिस्टन-और-सिलेंडर की शुरुआत, जो आज भी हर इंजन का मूल है।',
        or: 'ପିଷ୍ଟନ୍-ଏବଂ-ସିଲିଣ୍ଡରର ଆରମ୍ଭ, ଯାହା ଆଧୁନିକ ଇଞ୍ଜିନର ମୂଳଦୁଆ।',
      },
    },
  },
  {
    id: 'watt',
    year: 1769,
    name: 'James Watt',
    title: {
      en: 'Thermodynamic Efficiency & Rotary Pioneer',
      hi: 'तापीय दक्षता और रोटरी शक्ति के जनक',
      or: 'ତାପୀୟ ଦକ୍ଷତା ଓ ରୋଟାରୀ ଶକ୍ତିର ଜନକ',
    },
    lifespan: '1736 – 1819',
    location: 'Glasgow & Birmingham, Britain',
    simulatorStage: 2,
    blueprintId: 'bp-watt',
    problem: {
      en: 'Newcomen’s engine quenched the hot cylinder with cold water on every stroke, wasting ~75% of all coal burned just reheating cast iron.',
      hi: 'न्यूकॉमेन इंजन हर स्ट्रोक में गर्म सिलेंडर को ठंडा कर देता था, जिससे 75% कोयला केवल लोहा गर्म करने में बर्बाद होता था।',
      or: 'ନ୍ୟୁକୋମେନ୍ ଇଞ୍ଜିନ୍ ପ୍ରତି ଷ୍ଟ୍ରୋକରେ ସିଲିଣ୍ଡରକୁ ଥଣ୍ଡା କରୁଥିବାରୁ ୭୫% କୋଇଲା କେବଳ ଲୁହା ଗରମ କରିବାରେ ନଷ୍ଟ ହେଉଥିଲା।',
    },
    solvedFromPrevious: {
      en: 'Separated condensation into an external cold chamber so the working cylinder stayed continuously hot.',
      hi: 'संघनन (कंडेंसेशन) को एक अलग ठंडे कक्ष में स्थानांतरित किया ताकि मुख्य सिलेंडर हमेशा गर्म रहे।',
      or: 'ଘନୀଭବନ ପ୍ରକ୍ରିୟାକୁ ଏକ ପୃଥକ୍ ଥଣ୍ଡା କୋଠରୀକୁ ସ୍ଥାନାନ୍ତର କରି ମୁଖ୍ୟ ସିଲିଣ୍ଡରକୁ ସର୍ବଦା ଗରମ ରଖିଲେ।',
    },
    breakthrough: {
      en: 'Patented the Separate Condenser (1769), steam-jacketed double-acting cylinder, centrifugal governor, and flywheel rotary gearing.',
      hi: '1769 में पृथक कंडेनसर, डबल-एक्टिंग सिलेंडर, सेंट्रीफ्यूगल गवर्नर और फ्लाईव्हील का आविष्कार किया।',
      or: '୧୭୬୯ରେ ପୃଥକ୍ କଣ୍ଡେନସର୍, ଗଭର୍ଣ୍ଣର୍ ଏବଂ ଫ୍ଲାଇହ୍ୱିଲ୍ ଉଦ୍ଭାବନ କଲେ।',
    },
    impact: {
      en: 'Cut coal costs by 75% and transformed steam from a stationary mine pump into universal rotary factory power.',
      hi: 'कोयला लागत 75% घटाई और भाप शक्ति को कारखानों और मिलों तक पहुँचाया।',
      or: 'କୋଇଲା ଖର୍ଚ୍ଚ ୭୫% କମାଇଲେ ଏବଂ ବାଷ୍ପ ଶକ୍ତିକୁ କାରଖାନା ଓ ମିଲ୍ ପର୍ଯ୍ୟନ୍ତ ପହଞ୍ଚାଇଲେ।',
    },
    formula: {
      title: 'Mechanical Power & Horsepower',
      equation: 'P = W / t  (1 HP = 746 W)',
      explanation: {
        en: 'Watt defined Horsepower (33,000 ft·lbf/min) to quantify continuous rotary work delivered by his engines.',
        hi: 'वॉट ने अपने इंजनों की सतत कार्य क्षमता मापने के लिए अश्वशक्ति (1 HP = 746 W) की परिभाषा दी।',
        or: 'ୱାଟ୍ ନିଜ ଇଞ୍ଜିନର କ୍ଷମତା ମାପିବା ପାଇଁ ହର୍ସପାୱାର୍ (1 HP = 746 W) ନିରୂପଣ କଲେ।',
      },
    },
    beforeAfter: {
      before: {
        en: '75% latent heat lost every cycle cooling the main cylinder.',
        hi: 'हर चक्र में मुख्य सिलेंडर ठंडा होने से 75% ऊष्मा की बर्बादी।',
        or: 'ପ୍ରତି ଚକ୍ରରେ ସିଲିଣ୍ଡର ଥଣ୍ଡା ହେବା ଯୋଗୁଁ ୭୫% ତାପ ନଷ୍ଟ ହେଉଥିଲା।',
      },
      after: {
        en: 'Isothermal hot cylinder + cold condenser quadruples fuel economy.',
        hi: 'गर्म सिलेंडर और अलग कंडेनसर से ईंधन दक्षता 4 गुना बढ़ी।',
        or: 'ଗରମ ସିଲିଣ୍ଡର ଓ ପୃଥକ୍ କଣ୍ଡେନସର୍ ଯୋଗୁଁ ଇନ୍ଧନ ଦକ୍ଷତା ୪ ଗୁଣ ବଢ଼ିଲା।',
      },
      gain: {
        en: 'Enabled factories anywhere—not just beside coal mines.',
        hi: 'अब कारखाने केवल कोयला खदानों के पास नहीं, बल्कि कहीं भी लग सकते थे।',
        or: 'କାରଖାନାଗୁଡ଼ିକ କେବଳ କୋଇଲା ଖଣି ପାଖରେ ନୁହେଁ, ଯେକୌଣସି ସ୍ଥାନରେ ସ୍ଥାପନ ହୋଇପାରିଲା।',
      },
    },
  },
  {
    id: 'trevithick',
    year: 1804,
    name: 'Richard Trevithick',
    title: {
      en: 'High-Pressure Steam & First Locomotive',
      hi: 'उच्च-दाब भाप और प्रथम लोकोमोटिव',
      or: 'ଉଚ୍ଚ-ଚାପ ବାଷ୍ପ ଓ ପ୍ରଥମ ଲୋକୋମୋଟିଭ୍',
    },
    lifespan: '1771 – 1833',
    location: 'Camborne & Penydarren, Wales',
    simulatorStage: 3,
    blueprintId: 'bp-trevithick',
    problem: {
      en: 'Watt’s low-pressure condenser engines were building-sized monsters far too heavy to carry their own weight on rails.',
      hi: 'वॉट के कम-दाब कंडेनसर इंजन इमारत जितने बड़े और भारी थे, जो पटरियों पर चलने में असमर्थ थे।',
      or: 'ୱାଟଙ୍କ କମ୍-ଚାପ ଇଞ୍ଜିନ୍ ବିଶାଳ ଓ ଭାରୀ ଥିଲା, ଯାହା ରେଳପଥରେ ନିଜ ଓଜନ ବୋହି ପାରୁନଥିଲା।',
    },
    solvedFromPrevious: {
      en: 'Discarded the heavy condenser entirely and engineered compact wrought-iron boilers holding high-pressure "strong steam".',
      hi: 'भारी कंडेनसर को हटाकर छोटे रॉट-आयरन बॉयलर में उच्च-दाब भाप तैयार की।',
      or: 'ଭାରୀ କଣ୍ଡେନସରକୁ ହଟାଇ ଛୋଟ ବୟଲରରେ ଉଚ୍ଚ-ଚାପ ବାଷ୍ପ ଉତ୍ପାଦନ କଲେ।',
    },
    breakthrough: {
      en: 'Built the world’s first working railway steam locomotive at Penydarren Ironworks (February 1804), hauling 10 tons of iron and 70 passengers 9 miles.',
      hi: 'फरवरी 1804 में पेनीडारेन में दुनिया का पहला रेल स्टीम लोकोमोटिव चलाया जिसने 10 टन लोहा और 70 यात्री खींचे।',
      or: '୧୮୦୪ ଫେବୃଆରୀରେ ପେନିଡାରେନ୍ ଠାରେ ବିଶ୍ୱର ପ୍ରଥମ ରେଳ ବାଷ୍ପ ଲୋକୋମୋଟିଭ୍ ଚଳାଇଲେ।',
    },
    impact: {
      en: 'Proved smooth iron wheels on iron rails have enough friction to pull heavy loads using steam power.',
      hi: 'सिद्ध किया कि लोहे की पटरियों पर लोहे के चिकने पहिए भारी माल खींचने में सक्षम हैं।',
      or: 'ପ୍ରମାଣ କଲେ ଯେ ଲୁହା ଧାରଣାରେ ଲୁହା ଚକ ବାଷ୍ପ ଶକ୍ତିରେ ଭାରୀ ମାଲ୍ ଟାଣିପାରିବ।',
    },
    formula: {
      title: 'Cylinder Tractive Effort',
      equation: 'T = (P · d² · L) / D',
      explanation: {
        en: 'High pressure P enabled much smaller piston diameter d and stroke L to generate locomotive wheel pull T.',
        hi: 'उच्च दाब P के कारण छोटे पिस्टन व्यास d से भी अधिक कर्षण बल T प्राप्त हुआ।',
        or: 'ଉଚ୍ଚ ଚାପ P ଯୋଗୁଁ ଛୋଟ ପିଷ୍ଟନ୍ ଦ୍ୱାରା ମଧ୍ୟ ଅଧିକ ଟ୍ରାକ୍ଟିଭ୍ ବଳ T ମିଳିପାରିଲା।',
      },
    },
    beforeAfter: {
      before: {
        en: 'Engines bolted inside multi-story masonry engine houses.',
        hi: 'इंजन बड़ी ईंट की इमारतों के अंदर स्थिर बंधे रहते थे।',
        or: 'ଇଞ୍ଜିନଗୁଡ଼ିକ ବଡ଼ କୋଠା ଭିତରେ ସ୍ଥିର ଭାବେ ବନ୍ଧା ରହୁଥିଲା।',
      },
      after: {
        en: 'Compact high-pressure boiler mounted directly onto rail chassis.',
        hi: 'हल्का उच्च-दाब बॉयलर सीधे रेल चेसिस पर स्थापित हुआ।',
        or: 'ହାଲୁକା ଉଚ୍ଚ-ଚାପ ବୟଲର ସିଧାସଳଖ ରେଳ ଚେସିସ୍ ଉପରେ ବସିଲା।',
      },
      gain: {
        en: 'Birth of mobile land transportation.',
        hi: 'मोबाइल थल परिवहन युग का जन्म।',
        or: 'ଚଳମାନ ସ୍ଥଳ ପରିବହନ ଯୁଗର ଆରମ୍ଭ।',
      },
    },
  },
  {
    id: 'stephenson',
    year: 1829,
    name: 'George & Robert Stephenson',
    title: {
      en: 'Father of Railways & Rocket Blueprint',
      hi: 'रेलवे के जनक और रॉकेट लोकोमोटिव',
      or: 'ରେଳବାଇର ଜନକ ଓ ରକେଟ୍ ଲୋକୋମୋଟିଭ୍',
    },
    lifespan: '1781 – 1859',
    location: 'Killingworth & Rainhill, England',
    simulatorStage: 4,
    blueprintId: 'bp-rocket',
    problem: {
      en: 'Early locomotives suffered from weak steam generation—running out of boiler pressure after a few miles at low speed.',
      hi: 'शुरुआती लोकोमोटिव कुछ मील चलने के बाद ही पर्याप्त भाप नहीं बना पाते थे और धीमे पड़ जाते थे।',
      or: 'ପ୍ରାରମ୍ଭିକ ଲୋକୋମୋଟିଭ୍ ଅଳ୍ପ ବାଟ ଗଲା ପରେ ବାଷ୍ପ ଶେଷ ହୋଇ ଧୀମା ହୋଇଯାଉଥିଲା।',
    },
    solvedFromPrevious: {
      en: 'Combined a 25-tube fire boiler (multiplying heating surface) with a narrowed steam blastpipe that fanned the firebox automatically as speed increased.',
      hi: '25 तांबे की ट्यूबों वाले बॉयलर और संकीर्ण ब्लास्टपाइप को जोड़ा जिससे गति बढ़ने पर आग खुद तेज होती थी।',
      or: '୨୫ଟି ତମ୍ବା ନଳୀ ବିଶିଷ୍ଟ ବୟଲର ଓ ବ୍ଲାଷ୍ଟପାଇପ୍ ଯୋଡ଼ିଲେ, ଯାହା ଗତି ବଢ଼ିଲେ ନିଆଁକୁ ସ୍ୱତଃ ତେଜ କରୁଥିଲା।',
    },
    breakthrough: {
      en: 'Built "Stephenson’s Rocket" (1829), dominating the Rainhill Trials at 30 mph and establishing the blueprint for every steam locomotive for the next century.',
      hi: '1829 में "स्टीफेंसन रॉकेट" बनाया जिसने रेनहिल ट्रायल में 30 मील/घंटा की रफ्तार से जीत हासिल की।',
      or: '୧୮୨୯ରେ "ଷ୍ଟିଫେନସନ୍ ରକେଟ୍" ନିର୍ମାଣ କରି ରେନହିଲ୍ ପରୀକ୍ଷାରେ ଘଣ୍ଟାପ୍ରତି ୩୦ ମାଇଲ୍ ବେଗରେ ବିଜୟୀ ହେଲେ।',
    },
    impact: {
      en: 'Launched the Liverpool & Manchester Railway—sparking the global railway network, standard gauge (1,435 mm), and modern transport.',
      hi: 'लिवरपूल-मैनचेस्टर रेलवे की शुरुआत की, जिसने विश्वव्यापी रेल नेटवर्क और स्टैंडर्ड गेज को जन्म दिया।',
      or: 'ଲିଭରପୁଲ୍-ମଞ୍ଚେଷ୍ଟର ରେଳପଥ ଆରମ୍ଭ କଲେ, ଯାହା ବିଶ୍ୱ ରେଳ ନେଟୱାର୍କର ମୂଳଦୁଆ ପକାଇଲା।',
    },
    formula: {
      title: 'Locomotive Thermal Efficiency',
      equation: 'η = (W_out / Q_in) × 100%',
      explanation: {
        en: 'Multi-tube heat exchange + blastpipe combustion raised sustained steam generation rate dramatically.',
        hi: 'मल्टी-ट्यूब ऊष्मा विनिमय और ब्लास्टपाइप दहन ने निरंतर भाप उत्पादन और दक्षता को कई गुना बढ़ाया।',
        or: 'ମଲ୍ଟି-ଟ୍ୟୁବ୍ ତାପ ବିନିମୟ ଓ ବ୍ଲାଷ୍ଟପାଇପ୍ ଦହନ ନିରନ୍ତର ବାଷ୍ପ ଉତ୍ପାଦନକୁ ବହୁଗୁଣିତ କଲା।',
      },
    },
    beforeAfter: {
      before: {
        en: 'Single flue pipe starved the boiler of heat at speed.',
        hi: 'एकल फ्लू पाइप गति बढ़ने पर पर्याप्त भाप नहीं बना पाता था।',
        or: 'ଗୋଟିଏ ଫ୍ଲୁ ପାଇପ୍ ଦ୍ରୁତ ଗତିରେ ଯଥେଷ୍ଟ ବାଷ୍ପ ଦେଇପାରୁ ନଥିଲା।',
      },
      after: {
        en: '25 copper fire-tubes + blastpipe sustain 30 mph commercial service.',
        hi: '25 तांबे की ट्यूबें और ब्लास्टपाइप 30 मील/घंटा की निरंतर गति देते हैं।',
        or: '୨୫ଟି ତମ୍ବା ନଳୀ ଓ ବ୍ଲାଷ୍ଟପାଇପ୍ ନିରନ୍ତର ୩୦ ମାଇଲ୍ ବେଗ ପ୍ରଦାନ କଲା।',
      },
      gain: {
        en: 'Standard architecture of the global Steam Railway Age.',
        hi: 'वैश्विक भाप रेलवे युग की मानक इंजीनियरिंग संरचना।',
        or: 'ବିଶ୍ୱ ବାଷ୍ପ ରେଳ ଯୁଗର ମାନକ ଇଞ୍ଜିନିୟରିଂ ସଂରଚନା।',
      },
    },
  },
];

export const BLUEPRINTS: BlueprintAsset[] = [
  {
    id: 'bp-watt',
    pioneerId: 'watt',
    drawingNo: 'WATT-SC-01',
    scale: '1:25',
    year: 1769,
    imagePath: '/assets/aistudio/image_ed068c53.png',
    title: {
      en: "James Watt's Separate Condenser Engine (1769)",
      hi: 'जेम्स वॉट का पृथक कंडेनसर इंजन (1769)',
      or: 'ଜେମ୍ସ ୱାଟଙ୍କ ପୃଥକ୍ କଣ୍ଡେନସର୍ ଇଞ୍ଜିନ୍ (୧୭୬୯)',
    },
    subtitle: {
      en: 'Primary Accession Blueprint · Insulated hot cylinder with external cold condenser and rotary flywheel',
      hi: 'मुख्य ब्लूप्रिंट प्लेट · पृथक ठंडे कंडेनसर और रोटरी फ्लाईव्हील के साथ गर्म सिलेंडर',
      or: 'ମୂଳ ବ୍ଲୁପ୍ରିଣ୍ଟ ପ୍ଲେଟ୍ · ପୃଥକ୍ ଥଣ୍ଡା କଣ୍ଡେନସର୍ ଓ ରୋଟାରୀ ଫ୍ଲାଇହ୍ୱିଲ୍ ସହିତ ଗରମ ସିଲିଣ୍ଡର',
    },
    notes: {
      before: {
        en: 'Newcomen cooled the main cylinder every stroke, wasting 75% of coal energy.',
        hi: 'न्यूकॉमेन हर स्ट्रोक में मुख्य सिलेंडर ठंडा करता था, जिससे 75% कोयला व्यर्थ होता था।',
        or: 'ନ୍ୟୁକୋମେନ୍ ପ୍ରତି ଷ୍ଟ୍ରୋକରେ ମୁଖ୍ୟ ସିଲିଣ୍ଡରକୁ ଥଣ୍ଡା କରୁଥିବାରୁ ୭୫% କୋଇଲା ନଷ୍ଟ ହେଉଥିଲା।',
      },
      after: {
        en: 'Condensation moved to a submerged external vessel while the cylinder stays steam-hot.',
        hi: 'संघनन एक अलग ठंडे पात्र में होता है और मुख्य सिलेंडर भाप से गर्म रहता है।',
        or: 'ଘନୀଭବନ ଏକ ଅଲଗା ଥଣ୍ଡା ପାତ୍ରରେ ହୁଏ ଏବଂ ମୁଖ୍ୟ ସିଲିଣ୍ଡର ଗରମ ରୁହେ।',
      },
      gain: {
        en: '4× fuel efficiency improvement + continuous rotary flywheel torque.',
        hi: '4 गुना ईंधन दक्षता में सुधार + सतत रोटरी फ्लाईव्हील टॉर्क।',
        or: '୪ ଗୁଣ ଇନ୍ଧନ ଦକ୍ଷତା ବୃଦ୍ଧି + ନିରନ୍ତର ରୋଟାରୀ ଫ୍ଲାଇହ୍ୱିଲ୍ ଟର୍କ।',
      },
    },
    hotspots: [
      {
        id: 'watt-boiler',
        xPct: 22,
        yPct: 43,
        label: { en: '1. Steam Boiler', hi: '1. भाप बॉयलर', or: '୧. ବାଷ୍ପ ବୟଲର' },
        detail: {
          en: 'Produces low-pressure saturated steam routed continuously to the insulated cylinder jacket.',
          hi: 'कम दाब की संतृप्त भाप बनाता है जिसे लगातार इंसुलेटेड सिलेंडर में भेजा जाता है।',
          or: 'କମ୍ ଚାପର ବାଷ୍ପ ଉତ୍ପାଦନ କରି ନିରନ୍ତର ସିଲିଣ୍ଡରକୁ ପଠାଏ।',
        },
      },
      {
        id: 'watt-cylinder',
        xPct: 45,
        yPct: 51,
        label: { en: '2. Hot Working Cylinder', hi: '2. गर्म कार्यशील सिलेंडर', or: '୨. ଗରମ କାର୍ଯ୍ୟକାରୀ ସିଲିଣ୍ଡର' },
        detail: {
          en: 'Kept hot at ~100°C at all times by a steam jacket so incoming steam never wastes energy warming iron walls.',
          hi: 'स्टीम जैकेट से हमेशा गर्म रहता है ताकि आने वाली भाप की ऊर्जा दीवारों को गर्म करने में नष्ट न हो।',
          or: 'ଷ୍ଟିମ୍ ଜ୍ୟାକେଟ୍ ଦ୍ୱାରା ସର୍ବଦା ଗରମ ରୁହେ ଯେପରି ବାଷ୍ପର ତାପ ନଷ୍ଟ ନହୁଏ।',
        },
      },
      {
        id: 'watt-condenser',
        xPct: 43,
        yPct: 79,
        label: { en: '3. Separate Cooled Condenser', hi: '3. पृथक ठंडा कंडेनसर', or: '୩. ପୃଥକ୍ ଥଣ୍ଡା କଣ୍ଡେନସର୍' },
        detail: {
          en: 'Submerged in a cold water cistern; exhaust steam rushes in and condenses instantly, creating vacuum suction.',
          hi: 'ठंडे पानी की टंकी में डूबा कक्ष जहां भाप तुरंत पानी बनकर वैक्यूम बनाती है।',
          or: 'ଥଣ୍ଡା ପାଣି ଟାଙ୍କିରେ ବୁଡ଼ି ରହିଥିବା କୋଠରୀ ଯେଉଁଠି ବାଷ୍ପ ତୁରନ୍ତ ପାଣି ହୋଇ ଶୂନ୍ୟସ୍ଥାନ ସୃଷ୍ଟି କରେ।',
        },
      },
      {
        id: 'watt-beam',
        xPct: 58,
        yPct: 21,
        label: { en: '4. Walking Beam & Parallel Motion', hi: '4. वॉकिंग बीम', or: '୪. ୱାକିଂ ବିମ୍' },
        detail: {
          en: 'Transfers reciprocating piston pull across to the connecting rod and governor linkage.',
          hi: 'पिस्टन की सीधी गति को कनेक्टिंग रॉड और गवर्नर तक पहुँचाता है।',
          or: 'ପିଷ୍ଟନର ଗତିକୁ କନେକ୍ଟିଂ ରଡ୍ ଏବଂ ଗଭର୍ଣ୍ଣରକୁ ସ୍ଥାନାନ୍ତର କରେ।',
        },
      },
      {
        id: 'watt-flywheel',
        xPct: 76,
        yPct: 50,
        label: { en: '5. Heavy Cast-Iron Flywheel', hi: '5. भारी फ्लाईव्हील', or: '୫. ଭାରୀ ଫ୍ଲାଇହ୍ୱିଲ୍' },
        detail: {
          en: 'Stores rotational inertia to carry the crank smoothly past dead-center points.',
          hi: 'घूर्णन जड़त्व संचित कर क्रैंक को डेड-सेंटर बिंदुओं के पार सुचारू रूप से घुमाता है।',
          or: 'ଘୂର୍ଣ୍ଣନ ଜଡ଼ତ୍ୱ ସଞ୍ଚୟ କରି କ୍ରାଙ୍କକୁ ସହଜରେ ଘୂରାଇବାରେ ସାହାଯ୍ୟ କରେ।',
        },
      },
    ],
  },
  {
    id: 'bp-rocket',
    pioneerId: 'stephenson',
    drawingNo: 'ROCKET-1829-02',
    scale: '1:20',
    year: 1829,
    imagePath: '/assets/aistudio/image_00fa0203.png',
    title: {
      en: "Stephenson's Rocket Locomotive (1829)",
      hi: 'स्टीफेंसन का रॉकेट लोकोमोटिव (1829)',
      or: 'ଷ୍ଟିଫେନସନଙ୍କ ରକେଟ୍ ଲୋକୋମୋଟିଭ୍ (୧୮୨୯)',
    },
    subtitle: {
      en: 'Primary Accession Blueprint · 25-tube copper fire boiler, steam blastpipe & angled direct-drive cylinders',
      hi: 'मुख्य ब्लूप्रिंट प्लेट · 25-ट्यूब कॉपर बॉयलर, ब्लास्टपाइप और सीधे ड्राइव पहिए',
      or: 'ମୂଳ ବ୍ଲୁପ୍ରିଣ୍ଟ ପ୍ଲେଟ୍ · ୨୫-ଟ୍ୟୁବ୍ ତମ୍ବା ବୟଲର, ବ୍ଲାଷ୍ଟପାଇପ୍ ଓ ସିଧା ଡ୍ରାଇଭ୍ ଚକ',
    },
    notes: {
      before: {
        en: 'Single-flue boilers ran out of steam under sustained railway loads.',
        hi: 'सिंगल-फ्लू बॉयलर लगातार रेल भार पर भाप बनाए रखने में विफल रहते थे।',
        or: 'ସିଙ୍ଗଲ୍-ଫ୍ଲୁ ବୟଲର ନିରନ୍ତର ରେଳ ଭାରରେ ଯଥେଷ୍ଟ ବାଷ୍ପ ଦେଇପାରୁ ନଥିଲା।',
      },
      after: {
        en: '25 copper fire-tubes + blastpipe chimney draft sustain 30 mph speeds.',
        hi: '25 तांबे की ट्यूबों और ब्लास्टपाइप ने 30 मील/घंटा की रफ्तार संभव बनाई।',
        or: '୨୫ଟି ତମ୍ବା ନଳୀ ଓ ବ୍ଲାଷ୍ଟପାଇପ୍ ଘଣ୍ଟାପ୍ରତି ୩୦ ମାଇଲ୍ ବେଗ ସମ୍ଭବ କଲା।',
      },
      gain: {
        en: 'Standardized modern steam locomotive thermal & mechanical layout.',
        hi: 'आधुनिक भाप लोकोमोटिव का मानक यांत्रिक और तापीय ढांचा।',
        or: 'ଆଧୁନିକ ବାଷ୍ପ ଲୋକୋମୋଟିଭର ମାନକ ଇଞ୍ଜିନିୟରିଂ ଗଠନ।',
      },
    },
    hotspots: [
      {
        id: 'rocket-firebox',
        xPct: 36,
        yPct: 48,
        label: { en: '1. Water-Jacketed Firebox', hi: '1. वॉटर-जैकेट फायरबॉक्स', or: '୧. ୱାଟର୍-ଜ୍ୟାକେଟ୍ ଫାୟାରବକ୍ସ' },
        detail: {
          en: 'Surrounds the coal fire with boiler water on five sides, capturing radiant heat before gases enter the tubes.',
          hi: 'कोयले की आग को चारों ओर से पानी से घेरता है ताकि अधिकतम विकिरण ऊष्मा अवशोषित हो।',
          or: 'କୋଇଲା ନିଆଁକୁ ଚାରିପଟୁ ପାଣିରେ ଘେରି ରଖେ ଯେପରି ଅଧିକ ତାପ ଶୋଷଣ ହୁଏ।',
        },
      },
      {
        id: 'rocket-tubes',
        xPct: 48,
        yPct: 56,
        label: { en: '2. 25-Tube Copper Boiler', hi: '2. 25-ट्यूब कॉपर बॉयलर', or: '୨. ୨୫-ଟ୍ୟୁବ୍ ତମ୍ବା ବୟଲର' },
        detail: {
          en: '25 three-inch copper tubes pass hot gases through the water barrel, multiplying heat-transfer surface area.',
          hi: '25 तांबे की नलियां गर्म गैसों को पानी से गुजारकर ऊष्मा विनिमय सतह को कई गुना बढ़ाती हैं।',
          or: '୨୫ଟି ତମ୍ବା ନଳୀ ଗରମ ଗ୍ୟାସକୁ ପାଣି ମଧ୍ୟ ଦେଇ ନେଇ ତାପ ବିନିମୟ କ୍ଷେତ୍ରକୁ ବହୁଗୁଣିତ କରେ।',
        },
      },
      {
        id: 'rocket-blastpipe',
        xPct: 68,
        yPct: 35,
        label: { en: '3. Steam Blastpipe & Chimney', hi: '3. स्टीम ब्लास्टपाइप और चिमनी', or: '୩. ଷ୍ଟିମ୍ ବ୍ଲାଷ୍ଟପାଇପ୍ ଓ ଚିମିନି' },
        detail: {
          en: 'Directs exhaust steam up the tall chimney, creating strong vacuum suction that fans the coal fire hotter as speed rises.',
          hi: 'निकास भाप को चिमनी में ऊपर भेजकर तेज हवा का खिंचाव बनाता है जिससे आग और तेज जलती है।',
          or: 'ନିଷ୍କାସିତ ବାଷ୍ପକୁ ଚିମିନି ଦେଇ ଉପରକୁ ପଠାଇ ନିଆଁକୁ ଆହୁରି ତେଜ କରେ।',
        },
      },
      {
        id: 'rocket-cylinder',
        xPct: 73,
        yPct: 61,
        label: { en: '4. Angled Cylinder & Crosshead', hi: '4. तिरछा सिलेंडर व क्रॉसहेड', or: '୪. ତେରଛା ସିଲିଣ୍ଡର ଓ କ୍ରସହେଡ୍' },
        detail: {
          en: 'Mounted at ~35° angle so piston rods drive the large front wheel crankpins directly without gear loss.',
          hi: 'लगभग 35° कोण पर लगा सिलेंडर बिना गियर के सीधे आगे के बड़े पहिये घुमाता है।',
          or: '୩୫° କୋଣରେ ଲାଗିଥିବା ସିଲିଣ୍ଡର ବିନା ଗିଅରରେ ସିଧାସଳଖ ଆଗ ଚକକୁ ଘୂରାଏ।',
        },
      },
      {
        id: 'rocket-wheel',
        xPct: 60,
        yPct: 69,
        label: { en: '5. Large Front Driving Wheel', hi: '5. बड़ा फ्रंट ड्राइव व्हील', or: '୫. ବଡ଼ ଆଗ ଡ୍ରାଇଭ୍ ଚକ' },
        detail: {
          en: '4 ft 8.5 in wrought-iron spoked wheel delivering high speed and steady rail traction.',
          hi: '4 फीट 8.5 इंच का बड़ा ड्राइविंग व्हील जो उच्च गति और रेल पकड़ प्रदान करता है।',
          or: '୪ ଫୁଟ ୮.୫ ଇଞ୍ଚର ବଡ଼ ଚକ ଯାହା ଉଚ୍ଚ ବେଗ ଓ ରେଳ ଧାରଣା ଉପରେ ଦୃଢ଼ତା ପ୍ରଦାନ କରେ।',
        },
      },
    ],
  },
  {
    id: 'bp-watt-cycle',
    pioneerId: 'watt',
    drawingNo: 'WATT-CYCLE-02',
    scale: 'Schematic',
    year: 1769,
    imagePath: '/assets/aistudio/image_5dec16dd.png',
    title: {
      en: 'Watt Separate Condenser Cycle (6-Step Process)',
      hi: 'वॉट पृथक कंडेनसर चक्र (6-चरणीय प्रक्रिया)',
      or: 'ୱାଟ୍ ପୃଥକ୍ କଣ୍ଡେନସର୍ ଚକ୍ର (୬-ସୋପାନ ପ୍ରକ୍ରିୟା)',
    },
    subtitle: {
      en: 'Didactic Cycle Plate · Numbered thermal flow from boiler to cylinder to condenser',
      hi: 'शैक्षिक चक्र प्लेट · बॉयलर से सिलेंडर और कंडेनसर तक ऊष्मा प्रवाह',
      or: 'ଶିକ୍ଷାଗତ ଚକ୍ର ପ୍ଲେଟ୍ · ବୟଲରରୁ ସିଲିଣ୍ଡର ଏବଂ କଣ୍ଡେନସରକୁ ତାପ ପ୍ରବାହ',
    },
    notes: {
      before: {
        en: 'Single vessel performed both heating and cooling, causing severe thermal shock.',
        hi: 'एक ही बर्तन में गर्म और ठंडा दोनों कार्य होने से भारी ऊर्जा हानि होती थी।',
        or: 'ଗୋଟିଏ ପାତ୍ରରେ ଗରମ ଓ ଥଣ୍ଡା ଉଭୟ ହେବାରୁ ପ୍ରବଳ ତାପ ହାନି ହେଉଥିଲା।',
      },
      after: {
        en: 'Valves (2) and (4) isolate the hot cylinder from the cold water condenser (5).',
        hi: 'वाल्व (2) और (4) गर्म सिलेंडर को ठंडे कंडेनसर (5) से पूरी तरह अलग रखते हैं।',
        or: 'ଭାଲ୍‌ଭ (୨) ଓ (୪) ଗରମ ସିଲିଣ୍ଡରକୁ ଥଣ୍ଡା କଣ୍ଡେନସର୍ (୫) ଠାରୁ ଅଲଗା ରଖେ।',
      },
      gain: {
        en: 'Clear conceptual bridge for students studying thermodynamic phase change.',
        hi: 'ऊष्मागतिकी और अवस्था परिवर्तन सीखने वाले छात्रों के लिए स्पष्ट मॉडल।',
        or: 'ତାପଗତି ବିଜ୍ଞାନ ଓ ଅବସ୍ଥା ପରିବର୍ତ୍ତନ ଶିଖୁଥିବା ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ ସରଳ ମଡେଲ୍।',
      },
    },
    hotspots: [
      {
        id: 'cycle-1',
        xPct: 24,
        yPct: 64,
        label: { en: 'Step 1 · Steam Boiler', hi: 'चरण 1 · बॉयलर', or: 'ସୋପାନ ୧ · ବୟଲର' },
        detail: {
          en: 'Coal firebox heats water to produce saturated steam.',
          hi: 'कोयले की आग पानी को गर्म कर संतृप्त भाप बनाती है।',
          or: 'କୋଇଲା ନିଆଁ ପାଣିକୁ ଗରମ କରି ବାଷ୍ପ ଉତ୍ପାଦନ କରେ।',
        },
      },
      {
        id: 'cycle-2',
        xPct: 45,
        yPct: 38,
        label: { en: 'Step 2–3 · Hot Cylinder Stroke', hi: 'चरण 2–3 · गर्म सिलेंडर', or: 'ସୋପାନ ୨–୩ · ଗରମ ସିଲିଣ୍ଡର' },
        detail: {
          en: 'Steam valve (2) opens; steam expands beneath piston (3) pushing piston rod upward.',
          hi: 'वाल्व (2) खुलने पर भाप पिस्टन (3) को ऊपर धकेलती है।',
          or: 'ଭାଲ୍‌ଭ (୨) ଖୋଲିବା ପରେ ବାଷ୍ପ ପିଷ୍ଟନ୍ (୩) କୁ ଉପରକୁ ଠେଲେ।',
        },
      },
      {
        id: 'cycle-3',
        xPct: 72,
        yPct: 62,
        label: { en: 'Step 4–6 · Condenser Vacuum', hi: 'चरण 4–6 · कंडेनसर वैक्यूम', or: 'ସୋପାନ ୪–୬ · କଣ୍ଡେନସର୍ ଶୂନ୍ୟସ୍ଥାନ' },
        detail: {
          en: 'Exhaust valve (4) routes steam into cooled condenser (5); rapid condensation creates vacuum pulling piston down (6).',
          hi: 'वाल्व (4) भाप को ठंडे कंडेनसर (5) में भेजता है, जिससे बने वैक्यूम से पिस्टन नीचे आता है (6)।',
          or: 'ଭାଲ୍‌ଭ (୪) ବାଷ୍ପକୁ ଥଣ୍ଡା କଣ୍ଡେନସର୍ (୫) କୁ ପଠାଏ ଏବଂ ଶୂନ୍ୟସ୍ଥାନ ପିଷ୍ଟନକୁ ତଳକୁ ଟାଣେ (୬)।',
        },
      },
    ],
  },
  {
    id: 'bp-watt-archival',
    pioneerId: 'watt',
    drawingNo: 'WATT-ARCH-03',
    scale: 'Archival Plate',
    year: 1775,
    imagePath: '/assets/aistudio/image_32324ad6.png',
    title: {
      en: 'Historical Watt Pumping Engine Cutaway',
      hi: 'ऐतिहासिक वॉट पंपिंग इंजन कटअवे',
      or: 'ଐତିହାସିକ ୱାଟ୍ ପମ୍ପିଂ ଇଞ୍ଜିନ୍ କଟ୍-ଅୱେ',
    },
    subtitle: {
      en: 'Archival Section · Timber walking beam, steam-jacketed cylinder, vacuum pump & hot well',
      hi: 'ऐतिहासिक अनुभाग · वॉकिंग बीम, स्टीम जैकेट, वैक्यूम पंप और हॉट वेल',
      or: 'ଐତିହାସିକ ବିଭାଗ · ୱାକିଂ ବିମ୍, ଷ୍ଟିମ୍ ଜ୍ୟାକେଟ୍, ଭାକ୍ୟୁମ୍ ପମ୍ପ ଓ ହଟ୍ ୱେଲ୍',
    },
    notes: {
      before: {
        en: 'Condensate water accumulated inside main cylinders.',
        hi: 'मुख्य सिलेंडर के अंदर ही ठंडा पानी जमा हो जाता था।',
        or: 'ମୂଳ ସିଲିଣ୍ଡର ଭିତରେ ହିଁ ଥଣ୍ଡା ପାଣି ଜମା ହେଉଥିଲା।',
      },
      after: {
        en: 'Dedicated air/vacuum pump clears condensed water into the hot well for boiler reuse.',
        hi: 'वैक्यूम पंप संघनित गर्म पानी को पुनः बॉयलर उपयोग के लिए हॉट वेल में भेजता है।',
        or: 'ଭାକ୍ୟୁମ୍ ପମ୍ପ ଗରମ ପାଣିକୁ ପୁନଃ ବ୍ୟବହାର ପାଇଁ ହଟ୍ ୱେଲକୁ ପଠାଏ।',
      },
      gain: {
        en: 'Closed-loop feedwater preheating preserved additional fuel.',
        hi: 'बंद लूप फीडवाटर हीटिंग से अतिरिक्त ईंधन की बचत हुई।',
        or: 'ବନ୍ଦ ଲୁପ୍ ଫିଡୱାଟର୍ ହିଟିଂ ଅତିରିକ୍ତ ଇନ୍ଧନ ବଞ୍ଚାଇଲା।',
      },
    },
    hotspots: [
      {
        id: 'arch-beam',
        xPct: 48,
        yPct: 16,
        label: { en: 'Timber Walking Beam', hi: 'वॉकिंग बीम', or: 'ୱାକିଂ ବିମ୍' },
        detail: {
          en: 'Arched timber ends with iron chains keep piston rods pulling vertically.',
          hi: 'लोहे की जंजीरों वाले मेहराबदार सिरे पिस्टन रॉड को सीधा रखते हैं।',
          or: 'ଲୁହା ଶିକୁଳି ଥିବା ଧନୁଆକାର ଅଂଶ ପିଷ୍ଟନ୍ ରଡକୁ ସିଧା ରଖେ।',
        },
      },
      {
        id: 'arch-condenser',
        xPct: 68,
        yPct: 81,
        label: { en: 'Submerged Condenser & Vacuum Pump', hi: 'कंडेनसर और वैक्यूम पंप', or: 'କଣ୍ଡେନସର୍ ଓ ଭାକ୍ୟୁମ୍ ପମ୍ପ' },
        detail: {
          en: 'Vacuum pump extracts air and warm condensate into the hot well for boiler feed.',
          hi: 'वैक्यूम पंप हवा और गर्म पानी को निकालकर हॉट वेल में भेजता है।',
          or: 'ଭାକ୍ୟୁମ୍ ପମ୍ପ ପବନ ଓ ଗରମ ପାଣିକୁ ବାହାର କରି ହଟ୍ ୱେଲକୁ ପଠାଏ।',
        },
      },
    ],
  },
  {
    id: 'bp-savery',
    pioneerId: 'savery',
    drawingNo: 'SAVERY-1698-SVG',
    scale: '1:20 Vector',
    year: 1698,
    svgType: 'savery',
    title: {
      en: "Thomas Savery's Miner's Friend Pump (1698)",
      hi: 'थॉमस सेवरी का माइनर्स फ्रेंड पंप (1698)',
      or: 'ଥୋମାସ୍ ସେଭେରୀଙ୍କ ମାଇନର୍ସ ଫ୍ରେଣ୍ଡ୍ ପମ୍ପ (୧୬୯୮)',
    },
    subtitle: {
      en: 'Technical Vector Blueprint · Twin condensing receivers with suction and delivery check valves',
      hi: 'तकनीकी वेक्टर ब्लूप्रिंट · सक्शन और डिलीवरी वाल्व के साथ जुड़वां पात्र',
      or: 'ଯାନ୍ତ୍ରିକ ଭେକ୍ଟର ବ୍ଲୁପ୍ରିଣ୍ଟ · ସକ୍ସନ୍ ଓ ଡେଲିଭରୀ ଭାଲ୍‌ଭ ସହିତ ଯମଜ ପାତ୍ର',
    },
    notes: {
      before: {
        en: 'Horse-gins and bucket chains.',
        hi: 'घोड़े और बाल्टी जंजीरें।',
        or: 'ଘୋଡ଼ା ଏବଂ ବାଲ୍‌ଟି ଶିକୁଳି।',
      },
      after: {
        en: 'Pistonless steam suction and pressure lift.',
        hi: 'बिना पिस्टन के भाप सक्शन और दाब उत्थान।',
        or: 'ବିନା ପିଷ୍ଟନରେ ବାଷ୍ପ ସକ୍ସନ୍ ଓ ଚାପ ଉତ୍ତୋଳନ।',
      },
      gain: {
        en: 'First patented industrial steam machine.',
        hi: 'पहली पेटेंट प्राप्त औद्योगिक भाप मशीन।',
        or: 'ପ୍ରଥମ ପେଟେଣ୍ଟ ପ୍ରାପ୍ତ ଶିଳ୍ପ ବାଷ୍ପ ଯନ୍ତ୍ର।',
      },
    },
    hotspots: [],
  },
  {
    id: 'bp-newcomen',
    pioneerId: 'newcomen',
    drawingNo: 'NEWCOMEN-1712-SVG',
    scale: '1:30 Vector',
    year: 1712,
    svgType: 'newcomen',
    title: {
      en: 'Thomas Newcomen Atmospheric Engine (1712)',
      hi: 'थॉमस न्यूकॉमेन वायुमंडलीय इंजन (1712)',
      or: 'ଥୋମାସ୍ ନ୍ୟୁକୋମେନ୍ ବାୟୁମଣ୍ଡଳୀୟ ଇଞ୍ଜିନ୍ (୧୭୧୨)',
    },
    subtitle: {
      en: 'Technical Vector Blueprint · Open-top cylinder, water spray jet & mine pump beam',
      hi: 'तकनीकी वेक्टर ब्लूप्रिंट · खुला सिलेंडर, पानी स्प्रे जेट और खदान पंप बीम',
      or: 'ଯାନ୍ତ୍ରିକ ଭେକ୍ଟର ବ୍ଲୁପ୍ରିଣ୍ଟ · ଖୋଲା ସିଲିଣ୍ଡର, ପାଣି ସ୍ପ୍ରେ ଜେଟ୍ ଓ ଖଣି ପମ୍ପ ବିମ୍',
    },
    notes: {
      before: {
        en: 'High boiler pressure risk limited pumping depth.',
        hi: 'उच्च बॉयलर दाब के जोखिम ने गहराई को सीमित किया।',
        or: 'ଉଚ୍ଚ ବୟଲର ଚାପର ବିପଦ ଗଭୀରତାକୁ ସୀମିତ କରିଥିଲା।',
      },
      after: {
        en: 'Atmospheric air pressure pushes piston safely at 1–2 PSI boiler steam.',
        hi: 'सुरक्षित 1–2 PSI भाप और वायुमंडलीय दाब से गहराई तक पंपिंग।',
        or: 'ନିରାପଦ ୧–୨ PSI ବାଷ୍ପ ଓ ବାୟୁମଣ୍ଡଳୀୟ ଚାପରେ ଗଭୀର ପମ୍ପିଂ।',
      },
      gain: {
        en: 'Introduced the mechanical piston and cylinder.',
        hi: 'यांत्रिक पिस्टन और सिलेंडर की शुरुआत।',
        or: 'ଯାନ୍ତ୍ରିକ ପିଷ୍ଟନ୍ ଓ ସିଲିଣ୍ଡରର ଆରମ୍ଭ।',
      },
    },
    hotspots: [],
  },
  {
    id: 'bp-trevithick',
    pioneerId: 'trevithick',
    drawingNo: 'TREV-1804-SVG',
    scale: '1:18 Vector',
    year: 1804,
    svgType: 'trevithick',
    title: {
      en: 'Richard Trevithick Penydarren Locomotive (1804)',
      hi: 'रिचर्ड ट्रेविथिक पेनीडारेन लोकोमोटिव (1804)',
      or: 'ରିଚାର୍ଡ ଟ୍ରେଭିଥିକ୍ ପେନିଡାରେନ୍ ଲୋକୋମୋଟିଭ୍ (୧୮୦୪)',
    },
    subtitle: {
      en: 'Technical Vector Blueprint · Return-flue high-pressure boiler, geared flywheel & flanged rail wheels',
      hi: 'तकनीकी वेक्टर ब्लूप्रिंट · रिटर्न-फ्लू उच्च-दाब बॉयलर और रेल पहिए',
      or: 'ଯାନ୍ତ୍ରିକ ଭେକ୍ଟର ବ୍ଲୁପ୍ରିଣ୍ଟ · ରିଟର୍ଣ୍ଣ-ଫ୍ଲୁ ଉଚ୍ଚ-ଚାପ ବୟଲର ଓ ରେଳ ଚକ',
    },
    notes: {
      before: {
        en: 'Stationary condensing engines were immobile.',
        hi: 'कंडेनसर वाले स्थिर इंजन गतिहीन थे।',
        or: 'କଣ୍ଡେନସର୍ ଯୁକ୍ତ ସ୍ଥିର ଇଞ୍ଜିନ୍ ଚଳପ୍ରଚଳ ହୋଇପାରୁ ନଥିଲା।',
      },
      after: {
        en: 'High-pressure steam eliminates condenser and propels rail wagon.',
        hi: 'उच्च-दाब भाप ने कंडेनसर हटाकर रेल वाहन को चलाया।',
        or: 'ଉଚ୍ଚ-ଚାପ ବାଷ୍ପ କଣ୍ଡେନସରକୁ ହଟାଇ ରେଳ ଯାନକୁ ଚଳାଇଲା।',
      },
      gain: {
        en: 'First self-propelled steam locomotive on iron rails.',
        hi: 'लोहे की पटरियों पर चलने वाला पहला स्व-चालित भाप लोकोमोटिव।',
        or: 'ଲୁହା ଧାରଣାରେ ଚାଲିଥିବା ପ୍ରଥମ ସ୍ୱୟଂଚାଳିତ ବାଷ୍ପ ଲୋକୋମୋଟିଭ୍।',
      },
    },
    hotspots: [],
  },
];

export const HISTORICAL_SITES: HistoricalSite[] = [
  {
    id: 'cornwall',
    name: 'Cornwall & Camborne',
    region: 'Southwest England',
    year: 1698,
    pioneer: 'Savery & Trevithick',
    x: 24,
    y: 84,
    significance: {
      en: 'Tin and copper mines drove both Savery’s first steam pump (1698) and Trevithick’s high-pressure steam carriages (1801).',
      hi: 'टिन और तांबे की खदानों ने सेवरी के पंप (1698) और ट्रेविथिक के उच्च-दाब इंजन (1801) को प्रेरित किया।',
      or: 'ଟିଣ ଓ ତମ୍ବା ଖଣି ସେଭେରୀଙ୍କ ପମ୍ପ (୧୬୯୮) ଏବଂ ଟ୍ରେଭିଥିକଙ୍କ ଉଚ୍ଚ-ଚାପ ଇଞ୍ଜିନକୁ ପ୍ରେରଣା ଦେଇଥିଲା।',
    },
  },
  {
    id: 'coalbrookdale',
    name: 'Coalbrookdale & Dudley',
    region: 'West Midlands',
    year: 1712,
    pioneer: 'Thomas Newcomen',
    x: 47,
    y: 57,
    significance: {
      en: 'Site of the first 1712 Newcomen atmospheric beam engine and iron cylinder casting.',
      hi: '1712 के पहले न्यूकॉमेन वायुमंडलीय इंजन और लोहे के सिलेंडर निर्माण का केंद्र।',
      or: '୧୭୧୨ର ପ୍ରଥମ ନ୍ୟୁକୋମେନ୍ ବାୟୁମଣ୍ଡଳୀୟ ଇଞ୍ଜିନ୍ ଓ ଲୁହା ସିଲିଣ୍ଡର ନିର୍ମାଣ ସ୍ଥଳ।',
    },
  },
  {
    id: 'birmingham',
    name: 'Birmingham (Soho)',
    region: 'West Midlands',
    year: 1769,
    pioneer: 'James Watt & Matthew Boulton',
    x: 54,
    y: 60,
    significance: {
      en: 'Boulton & Watt Soho Manufactory mass-produced Separate Condenser rotary engines for Britain.',
      hi: 'बोल्टन और वॉट की सोहो फैक्ट्री ने पूरे ब्रिटेन के लिए पृथक कंडेनसर इंजन बनाए।',
      or: 'ବୋଲଟନ୍ ଓ ୱାଟଙ୍କ ସୋହୋ କାରଖାନା ବ୍ରିଟେନ ପାଇଁ ପୃଥକ୍ କଣ୍ଡେନସର୍ ଇଞ୍ଜିନ୍ ନିର୍ମାଣ କରିଥିଲା।',
    },
  },
  {
    id: 'penydarren',
    name: 'Penydarren Ironworks',
    region: 'South Wales',
    year: 1804,
    pioneer: 'Richard Trevithick',
    x: 39,
    y: 68,
    significance: {
      en: 'World’s first railway steam locomotive journey (9 miles, 10 tons of iron, Feb 1804).',
      hi: 'दुनिया की पहली रेलवे स्टीम लोकोमोटिव यात्रा (फरवरी 1804, 10 टन लोहा)।',
      or: 'ବିଶ୍ୱର ପ୍ରଥମ ରେଳ ବାଷ୍ପ ଲୋକୋମୋଟିଭ୍ ଯାତ୍ରା (ଫେବୃଆରୀ ୧୮୦୪)।',
    },
  },
  {
    id: 'rainhill',
    name: 'Rainhill & Killingworth',
    region: 'Northwest / Northeast England',
    year: 1829,
    pioneer: 'George & Robert Stephenson',
    x: 48,
    y: 44,
    significance: {
      en: 'Rainhill Trials (1829): Stephenson’s Rocket won at 30 mph, launching inter-city passenger rail.',
      hi: 'रेनहिल ट्रायल (1829): स्टीफेंसन के रॉकेट ने 30 मील/घंटा गति से आधुनिक रेलवे की शुरुआत की।',
      or: 'ରେନହିଲ୍ ପରୀକ୍ଷା (୧୮୨୯): ଷ୍ଟିଫେନସନଙ୍କ ରକେଟ୍ ୩୦ ମାଇଲ୍ ବେଗରେ ଆଧୁନିକ ରେଳବାଇ ଆରମ୍ଭ କଲା।',
    },
  },
];

export const QUIZ_STAGES: QuizStageMeta[] = [
  {
    id: 1,
    era: '1698 – 1712',
    title: {
      en: 'Vacuum & Atmospheric Pumping',
      hi: 'वैक्यूम और वायुमंडलीय पंपिंग',
      or: 'ଶୂନ୍ୟସ୍ଥାନ ଓ ବାୟୁମଣ୍ଡଳୀୟ ପମ୍ପିଂ',
    },
    subtitle: {
      en: 'Savery, Newcomen, hydrostatic suction, and atmospheric piston mechanics',
      hi: 'सेवरी, न्यूकॉमेन, द्रवस्थैतिक सक्शन और वायुमंडलीय पिस्टन यांत्रिकी',
      or: 'ସେଭେରୀ, ନ୍ୟୁକୋମେନ୍, ହାଇଡ୍ରୋଷ୍ଟାଟିକ୍ ସକ୍ସନ୍ ଓ ବାୟୁମଣ୍ଡଳୀୟ ପିଷ୍ଟନ୍',
    },
  },
  {
    id: 2,
    era: '1769 – 1785',
    title: {
      en: 'Thermal Efficiency & Rotary Power',
      hi: 'तापीय दक्षता और रोटरी शक्ति',
      or: 'ତାପୀୟ ଦକ୍ଷତା ଓ ରୋଟାରୀ ଶକ୍ତି',
    },
    subtitle: {
      en: 'James Watt’s Separate Condenser, latent heat preservation, horsepower, and flywheels',
      hi: 'जेम्स वॉट का पृथक कंडेनसर, ऊष्मा संरक्षण, अश्वशक्ति और फ्लाईव्हील',
      or: 'ଜେମ୍ସ ୱାଟଙ୍କ ପୃଥକ୍ କଣ୍ଡେନସର୍, ତାପ ସଂରକ୍ଷଣ, ହର୍ସପାୱାର୍ ଓ ଫ୍ଲାଇହ୍ୱିଲ୍',
    },
  },
  {
    id: 3,
    era: '1804 – 1829',
    title: {
      en: 'High-Pressure & Railway Locomotion',
      hi: 'उच्च-दाब और रेलवे लोकोमोटिव',
      or: 'ଉଚ୍ଚ-ଚାପ ଓ ରେଳ ଲୋକୋମୋଟିଭ୍',
    },
    subtitle: {
      en: 'Trevithick, Stephenson’s Rocket, multi-tube boilers, blastpipes, and boiler safety',
      hi: 'ट्रेविथिक, स्टीफेंसन रॉकेट, मल्टी-ट्यूब बॉयलर, ब्लास्टपाइप और बॉयलर सुरक्षा',
      or: 'ଟ୍ରେଭିଥିକ୍, ଷ୍ଟିଫେନସନ୍ ରକେଟ୍, ମଲ୍ଟି-ଟ୍ୟୁବ୍ ବୟଲର ଓ ବୟଲର ସୁରକ୍ଷା',
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Stage 1: Savery & Newcomen
  {
    id: 'q1-1',
    stage: 1,
    pioneerRef: 'Thomas Savery (1698)',
    formulaRef: 'P = ρ · g · h',
    simulatorStage: 1,
    question: {
      en: 'What physical limit prevented Thomas Savery’s 1698 atmospheric-suction pump from lifting water directly from ultra-deep mines?',
      hi: '1698 में थॉमस सेवरी का पंप अत्यधिक गहरी खदानों से सीधे पानी ऊपर क्यों नहीं खींच पाता था?',
      or: '୧୬୯୮ରେ ଥୋମାସ୍ ସେଭେରୀଙ୍କ ପମ୍ପ ଅତ୍ୟଧିକ ଗଭୀର ଖଣିରୁ ସିଧାସଳଖ ପାଣି କାହିଁକି ଉଠାଇ ପାରୁନଥିଲା?',
    },
    options: {
      en: [
        'Atmospheric suction alone cannot pull a water column higher than ~10 meters (P = ρgh)',
        'Copper pipes melted at room temperature',
        'Coal could not burn underground without electricity',
        'The flywheel spun too quickly for mine shafts',
      ],
      hi: [
        'केवल वायुमंडलीय सक्शन ~10 मीटर से अधिक ऊँचाई तक पानी नहीं खींच सकता (P = ρgh)',
        'तांबे के पाइप सामान्य तापमान पर पिघल जाते थे',
        'बिजली के बिना कोयला नहीं जल सकता था',
        'फ्लाईव्हील बहुत तेज़ घूमता था',
      ],
      or: [
        'କେବଳ ବାୟୁମଣ୍ଡଳୀୟ ସକ୍ସନ୍ ~୧୦ ମିଟରରୁ ଅଧିକ ଉଚ୍ଚତାକୁ ପାଣି ଟାଣିପାରେ ନାହିଁ (P = ρgh)',
        'ତମ୍ବା ପାଇପ୍ ସାଧାରଣ ତାପମାତ୍ରାରେ ତରଳି ଯାଉଥିଲା',
        'ବିଦ୍ୟୁତ୍ ବିନା କୋଇଲା ଜଳିପାରୁ ନଥିଲା',
        'ଫ୍ଲାଇହ୍ୱିଲ୍ ଅତ୍ୟଧିକ ବେଗରେ ଘୂରୁଥିଲା',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: '1 atmosphere (~101.3 kPa) supports only ~10.3 m of water height; lifting deeper required risky high boiler pressure in Savery’s solder-jointed vessels.',
      hi: '1 वायुमंडलीय दाब केवल ~10.3 मीटर पानी के स्तंभ को संभाल सकता है; इससे गहराई के लिए खतरनाक उच्च दाब की आवश्यकता होती थी।',
      or: '୧ ବାୟୁମଣ୍ଡଳୀୟ ଚାପ କେବଳ ~୧୦.୩ ମିଟର ପାଣି ଉଠାଇପାରେ; ଅଧିକ ଗଭୀରତା ପାଇଁ ଉଚ୍ଚ ଚାପ ଦରକାର ହେଉଥିଲା।',
    },
  },
  {
    id: 'q1-2',
    stage: 1,
    pioneerRef: 'Thomas Newcomen (1712)',
    formulaRef: 'F = ΔP · A',
    simulatorStage: 1,
    question: {
      en: 'In Thomas Newcomen’s 1712 engine, what actually pushed the piston downward on the power stroke?',
      hi: '1712 के थॉमस न्यूकॉमेन इंजन में पावर स्ट्रोक के दौरान पिस्टन को नीचे किस बल ने धकेला?',
      or: '୧୭୧୨ର ଥୋମାସ୍ ନ୍ୟୁକୋମେନ୍ ଇଞ୍ଜିନରେ ପାୱାର୍ ଷ୍ଟ୍ରୋକ୍ ସମୟରେ ପିଷ୍ଟନକୁ ତଳକୁ କିଏ ଠେଲିଥିଲା?',
    },
    options: {
      en: [
        'Outside atmospheric air pressure acting against the partial vacuum created by condensed steam',
        'High-pressure 150 PSI steam pushing from above',
        'A geared counterweight flywheel below the boiler',
        'Magnetic attraction from iron pump rods',
      ],
      hi: [
        'संघनित भाप से बने आंशिक वैक्यूम के विरुद्ध बाहरी वायुमंडलीय हवा का दबाव',
        'ऊपर से 150 PSI उच्च दाब भाप का धक्का',
        'बॉयलर के नीचे लगा गियर फ्लाईव्हील',
        'लोहे की छड़ों का चुंबकीय आकर्षण',
      ],
      or: [
        'ଘନୀଭୂତ ବାଷ୍ପ ଦ୍ୱାରା ସୃଷ୍ଟି ଶୂନ୍ୟସ୍ଥାନ ବିରୁଦ୍ଧରେ ବାହାର ବାୟୁମଣ୍ଡଳୀୟ ଚାପ',
        'ଉପରୁ ୧୫୦ PSI ଉଚ୍ଚ-ଚାପ ବାଷ୍ପ',
        'ବୟଲର ତଳେ ଥିବା ଗିଅର୍ ଫ୍ଲାଇହ୍ୱିଲ୍',
        'ଲୁହା ରଡର ଚୁମ୍ବକୀୟ ଆକର୍ଷଣ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Cold water sprayed inside the cylinder condensed steam, dropping internal pressure so ~14.7 PSI atmospheric air drove the piston down safely.',
      hi: 'सिलेंडर के अंदर ठंडे पानी के छिड़काव से वैक्यूम बनता था, जिससे बाहरी वायुमंडलीय दाब पिस्टन को सुरक्षित रूप से नीचे दबाता था।',
      or: 'ସିଲିଣ୍ଡର ଭିତରେ ଥଣ୍ଡା ପାଣି ବାଷ୍ପକୁ ଘନୀଭୂତ କରି ଶୂନ୍ୟସ୍ଥାନ ସୃଷ୍ଟି କରୁଥିଲା, ଫଳରେ ବାୟୁଚାପ ପିଷ୍ଟନକୁ ତଳକୁ ଠେଲୁଥିଲା।',
    },
  },
  {
    id: 'q1-3',
    stage: 1,
    pioneerRef: 'Phase Change Physics',
    formulaRef: 'V_steam ≈ 1,600 × V_water',
    simulatorStage: 1,
    question: {
      en: 'Why does condensing steam back into liquid water inside a sealed cylinder create a strong vacuum?',
      hi: 'एक बंद सिलेंडर में भाप को वापस पानी में संघनित करने पर शक्तिशाली वैक्यूम क्यों बनता है?',
      or: 'ବନ୍ଦ ସିଲିଣ୍ଡର ଭିତରେ ବାଷ୍ପକୁ ପୁଣି ପାଣିରେ ପରିଣତ କଲେ ପ୍ରବଳ ଶୂନ୍ୟସ୍ଥାନ କାହିଁକି ସୃଷ୍ଟି ହୁଏ?',
    },
    options: {
      en: [
        'Liquid water occupies roughly 1,600 times less volume than steam at atmospheric pressure',
        'Water freezes into solid ice instantly inside the boiler',
        'Condensation destroys water molecules completely',
        'Steam turns into heavier coal gas when cooled',
      ],
      hi: [
        'वायुमंडलीय दाब पर द्रव पानी का आयतन भाप की तुलना में लगभग 1,600 गुना कम होता है',
        'बॉयलर के अंदर पानी तुरंत बर्फ बन जाता है',
        'संघनन पानी के अणुओं को पूरी तरह नष्ट कर देता है',
        'ठंडा होने पर भाप भारी कोयला गैस बन जाती है',
      ],
      or: [
        'ବାୟୁମଣ୍ଡଳୀୟ ଚାପରେ ତରଳ ପାଣିର ଆୟତନ ବାଷ୍ପ ତୁଳନାରେ ପ୍ରାୟ ୧,୬୦୦ ଗୁଣ କମ୍',
        'ବୟଲର ଭିତରେ ପାଣି ତୁରନ୍ତ ବରଫ ହୋଇଯାଏ',
        'ଘନୀଭବନ ପାଣି ଅଣୁକୁ ନଷ୍ଟ କରିଦିଏ',
        'ଥଣ୍ଡା ହେଲେ ବାଷ୍ପ କୋଇଲା ଗ୍ୟାସ୍ ହୋଇଯାଏ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'When steam collapses into liquid droplets, its volume shrinks by ~1,600×, causing an immediate sharp pressure drop.',
      hi: 'जब भाप वापस पानी की बूंदों में बदलती है, तो आयतन 1,600 गुना घट जाता है जिससे तुरंत कम दाब (वैक्यूम) बनता है।',
      or: 'ବାଷ୍ପ ତରଳ ଜଳବିନ୍ଦୁରେ ପରିଣତ ହେଲେ ଆୟତନ ~୧,୬୦୦ ଗୁଣ କମିଯାଏ ଏବଂ ତୁରନ୍ତ ଶୂନ୍ୟସ୍ଥାନ ସୃଷ୍ଟି ହୁଏ।',
    },
  },
  // Stage 2: James Watt
  {
    id: 'q2-1',
    stage: 2,
    pioneerRef: 'James Watt (1769)',
    formulaRef: '~75% Fuel Reduction',
    simulatorStage: 2,
    question: {
      en: 'Why did James Watt’s Separate Condenser reduce coal consumption by roughly 75% compared to Newcomen’s engine?',
      hi: 'न्यूकॉमेन की तुलना में जेम्स वॉट के पृथक कंडेनसर ने कोयले की खपत लगभग 75% क्यों कम कर दी?',
      or: 'ନ୍ୟୁକୋମେନଙ୍କ ତୁଳନାରେ ଜେମ୍ସ ୱାଟଙ୍କ ପୃଥକ୍ କଣ୍ଡେନସର୍ କୋଇଲା ଖର୍ଚ୍ଚ ପ୍ରାୟ ୭୫% କାହିଁକି କମାଇ ଦେଲା?',
    },
    options: {
      en: [
        'It kept the main working cylinder continuously hot while cooling steam in an external vessel',
        'It doubled the pressure inside the boiler to 200 PSI',
        'It eliminated the piston and used a water turbine instead',
        'It burned liquid oil instead of coal',
      ],
      hi: [
        'इसने मुख्य सिलेंडर को लगातार गर्म रखा और भाप को बाहरी पात्र में ठंडा किया',
        'इसने बॉयलर दाब को 200 PSI तक दोगुना कर दिया',
        'इसने पिस्टन हटाकर पानी के टरबाइन का उपयोग किया',
        'इसमें कोयले की जगह तेल का उपयोग किया गया',
      ],
      or: [
        'ଏହା ମୂଳ ସିଲିଣ୍ଡରକୁ ସର୍ବଦା ଗରମ ରଖିଲା ଏବଂ ବାଷ୍ପକୁ ବାହାର ପାତ୍ରରେ ଥଣ୍ଡା କଲା',
        'ଏହା ବୟଲର ଚାପକୁ ୨୦୦ PSI କୁ ଦ୍ୱିଗୁଣିତ କଲା',
        'ଏହା ପିଷ୍ଟନ୍ ହଟାଇ ଜଳ ଟରବାଇନ୍ ବ୍ୟବହାର କଲା',
        'ଏଥିରେ କୋଇଲା ବଦଳରେ ତେଲ ବ୍ୟବହାର ହେଲା',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Newcomen sprayed cold water inside the main cylinder every stroke, wasting huge energy reheating cold iron. Watt isolated cooling in a separate chamber.',
      hi: 'न्यूकॉमेन हर स्ट्रोक में मुख्य सिलेंडर को ठंडा करता था। वॉट ने ठंडक को अलग कंडेनसर में भेजकर मुख्य सिलेंडर को गर्म रखा।',
      or: 'ନ୍ୟୁକୋମେନ୍ ପ୍ରତି ଷ୍ଟ୍ରୋକରେ ମୂଳ ସିଲିଣ୍ଡରକୁ ଥଣ୍ଡା କରୁଥିଲେ। ୱାଟ୍ ଶୀତଳୀକରଣକୁ ଅଲଗା କଣ୍ଡେନସରକୁ ନେଇଗଲେ।',
    },
  },
  {
    id: 'q2-2',
    stage: 2,
    pioneerRef: 'Watt & Boulton Rotary Engine',
    formulaRef: '1 HP = 746 W',
    simulatorStage: 2,
    question: {
      en: 'What mechanical role did the heavy cast-iron flywheel serve on Watt’s rotary factory engines?',
      hi: 'वॉट के रोटरी फैक्ट्री इंजनों में भारी कास्ट-आयरन फ्लाईव्हील की क्या भूमिका थी?',
      or: 'ୱାଟଙ୍କ ରୋଟାରୀ କାରଖାନା ଇଞ୍ଜିନରେ ଭାରୀ ଫ୍ଲାଇହ୍ୱିଲର କାମ କଣ ଥିଲା?',
    },
    options: {
      en: [
        'Stored rotational kinetic inertia to smooth pulsing piston strokes past dead-center',
        'Cooled exhaust steam before entering the condenser',
        'Injected coal dust automatically into the firebox',
        'Measured boiler water purity electrically',
      ],
      hi: [
        'पिस्टन के झटकों को सुचारू करने और डेड-सेंटर पार करने के लिए घूर्णन ऊर्जा संचित करना',
        'कंडेनसर से पहले भाप को ठंडा करना',
        'फायरबॉक्स में स्वचालित रूप से कोयला डालना',
        'बॉयलर के पानी की शुद्धता मापना',
      ],
      or: [
        'ପିଷ୍ଟନର ଗତିକୁ ସ୍ଥିର ରଖିବା ଓ ଡେଡ୍-ସେଣ୍ଟର୍ ପାର୍ କରିବା ପାଇଁ ଘୂର୍ଣ୍ଣନ ଶକ୍ତି ସଞ୍ଚୟ କରିବା',
        'କଣ୍ଡେନସର୍ ପୂର୍ବରୁ ବାଷ୍ପକୁ ଥଣ୍ଡା କରିବା',
        'ଫାୟାରବକ୍ସରେ କୋଇଲା ପକାଇବା',
        'ପାଣିର ଶୁଦ୍ଧତା ମାପିବା',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'A single-piston crank delivers uneven torque; the flywheel’s high moment of inertia delivers steady factory belt rotation.',
      hi: 'एकल पिस्टन से मिलने वाला टॉर्क असमान होता है; फ्लाईव्हील की जड़ता फैक्ट्री शाफ्ट को स्थिर गति प्रदान करती है।',
      or: 'ଗୋଟିଏ ପିଷ୍ଟନରୁ ମିଳୁଥିବା ଟର୍କ ସମାନ ନଥାଏ; ଫ୍ଲାଇହ୍ୱିଲର ଜଡ଼ତ୍ୱ କାରଖାନା ଯନ୍ତ୍ରକୁ ସ୍ଥିର ଗତି ଦିଏ।',
    },
  },
  {
    id: 'q2-3',
    stage: 2,
    pioneerRef: 'Watt Centrifugal Governor',
    formulaRef: 'P = W / t',
    simulatorStage: 2,
    question: {
      en: 'How did James Watt’s centrifugal flyball governor prevent a factory steam engine from overspeeding?',
      hi: 'जेम्स वॉट का सेंट्रीफ्यूगल फ्लाईबॉल गवर्नर इंजन को अत्यधिक तेज़ होने से कैसे रोकता था?',
      or: 'ଜେମ୍ସ ୱାଟଙ୍କ ସେଣ୍ଟ୍ରିଫ୍ୟୁଗାଲ୍ ଗଭର୍ଣ୍ଣର୍ ଇଞ୍ଜିନକୁ ଅତ୍ୟଧିକ ବେଗରେ ଚାଲିବାରୁ କିପରି ରୋକୁଥିଲା?',
    },
    options: {
      en: [
        'Spinning weights rose outward at high speed and throttled the steam intake valve automatically',
        'It dumped cold water onto the firebox grate',
        'It disconnected the flywheel from the beam',
        'It reversed piston direction manually',
      ],
      hi: [
        'तेज़ गति पर घूमती गेंदें ऊपर उठकर भाप के प्रवेश वाल्व को स्वचालित रूप से कम कर देती थीं',
        'यह आग की भट्टी पर ठंडा पानी डाल देता था',
        'यह फ्लाईव्हील को बीम से अलग कर देता था',
        'यह पिस्टन की दिशा हाथ से उलट देता था',
      ],
      or: [
        'ଅଧିକ ବେଗରେ ଘୂରୁଥିବା ବଲ୍ ଉପରକୁ ଉଠି ସ୍ୱୟଂଚାଳିତ ଭାବେ ବାଷ୍ପ ଭାଲ୍‌ଭକୁ କମ୍ କରିଦେଉଥିଲା',
        'ଏହା ନିଆଁ ଉପରେ ଥଣ୍ଡା ପାଣି ଢାଳୁଥିଲା',
        'ଏହା ଫ୍ଲାଇହ୍ୱିଲକୁ ବିମରୁ ଅଲଗା କରୁଥିଲା',
        'ଏହା ପିଷ୍ଟନର ଦିଗ ବଦଳାଉଥିଲା',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'The flyball governor was one of history’s earliest closed-loop mechanical feedback controllers.',
      hi: 'फ्लाईबॉल गवर्नर इतिहास के शुरुआती स्वचालित क्लोज़्ड-लूप फीडबैक नियंत्रकों में से एक था।',
      or: 'ଫ୍ଲାଇବଲ୍ ଗଭର୍ଣ୍ଣର୍ ଇତିହାସର ପ୍ରାରମ୍ଭିକ ସ୍ୱୟଂଚାଳିତ ଫିଡବ୍ୟାକ୍ ନିୟନ୍ତ୍ରକମାନଙ୍କ ମଧ୍ୟରୁ ଅନ୍ୟତମ ଥିଲା।',
    },
  },
  // Stage 3: Trevithick & Stephenson
  {
    id: 'q3-1',
    stage: 3,
    pioneerRef: 'Richard Trevithick (1804)',
    formulaRef: 'T = (P · d² · L) / D',
    simulatorStage: 3,
    question: {
      en: 'What key breakthrough allowed Richard Trevithick to put a steam engine onto railway tracks in 1804?',
      hi: '1804 में रिचर्ड ट्रेविथिक को रेल पटरियों पर भाप इंजन चलाने में किस तकनीक ने सक्षम बनाया?',
      or: '୧୮୦୪ରେ ରିଚାର୍ଡ ଟ୍ରେଭିଥିକଙ୍କୁ ରେଳ ଧାରଣାରେ ବାଷ୍ପ ଇଞ୍ଜିନ୍ ଚଳାଇବାକୁ କେଉଁ ଉଦ୍ଭାବନ ସକ୍ଷମ କଲା?',
    },
    options: {
      en: [
        'High-pressure steam eliminating the bulky separate condenser',
        'Using wooden boilers instead of wrought iron',
        'Adding electric batteries to assist the flywheel',
        'Using an atmospheric vacuum cylinder without exhaust',
      ],
      hi: [
        'उच्च-दाब भाप जिसने भारी कंडेनसर की आवश्यकता समाप्त कर दी',
        'लोहे की जगह लकड़ी के बॉयलर का उपयोग',
        'फ्लाईव्हील की मदद के लिए इलेक्ट्रिक बैटरी जोड़ना',
        'बिना निकास वाला वायुमंडलीय सिलेंडर',
      ],
      or: [
        'ଉଚ୍ଚ-ଚାପ ବାଷ୍ପ ଯାହା ଭାରୀ କଣ୍ଡେନସରର ଆବଶ୍ୟକତା ଦୂର କଲା',
        'ଲୁହା ବଦଳରେ କାଠ ବୟଲର ବ୍ୟବହାର',
        'ଫ୍ଲାଇହ୍ୱିଲ୍ ପାଇଁ ବୈଦ୍ୟୁତିକ ବ୍ୟାଟେରୀ ସଂଯୋଗ',
        'ବିନା ନିଷ୍କାସନରେ ବାୟୁମଣ୍ଡଳୀୟ ସିଲିଣ୍ଡର',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'High-pressure "strong steam" vented directly through the chimney, eliminating the heavy condenser and cold water cistern.',
      hi: 'उच्च-दाब भाप सीधे चिमनी से निकलती थी, जिससे भारी कंडेनसर और पानी की टंकी की जरूरत नहीं रही।',
      or: 'ଉଚ୍ଚ-ଚାପ ବାଷ୍ପ ସିଧାସଳଖ ଚିମିନି ଦେଇ ବାହାରି ଯାଉଥିବାରୁ ଭାରୀ କଣ୍ଡେନସର୍ ଓ ପାଣି ଟାଙ୍କି ଦରକାର ପଡ଼ିଲା ନାହିଁ।',
    },
  },
  {
    id: 'q3-2',
    stage: 3,
    pioneerRef: "Stephenson's Rocket (1829)",
    formulaRef: 'η = (W_out / Q_in) × 100%',
    simulatorStage: 4,
    question: {
      en: 'In Stephenson’s Rocket (1829), how did the 25-tube boiler and chimney blastpipe work together to sustain 30 mph speed?',
      hi: 'स्टीफेंसन के रॉकेट (1829) में 25-ट्यूब बॉयलर और चिमनी ब्लास्टपाइप ने मिलकर 30 मील/घंटा की गति कैसे बनाए रखी?',
      or: 'ଷ୍ଟିଫେନସନଙ୍କ ରକେଟ୍ (୧୮୨୯)ରେ ୨୫-ଟ୍ୟୁବ୍ ବୟଲର ଓ ବ୍ଲାଷ୍ଟପାଇପ୍ କିପରି ୩୦ ମାଇଲ୍ ବେଗ ବଜାୟ ରଖିଲେ?',
    },
    options: {
      en: [
        'Blastpipe exhaust drew intense air through the fire while 25 copper tubes multiplied heat transfer into water',
        'The tubes acted as mechanical springs for the wheels',
        'The blastpipe condensed steam back into cold river water',
        'Coal was burned inside the driving wheel hub',
      ],
      hi: [
        'ब्लास्टपाइप ने आग में तेज़ हवा खींची और 25 तांबे की ट्यूबों ने पानी में ऊष्मा हस्तांतरण बढ़ाया',
        'ट्यूबों ने पहियों के लिए स्प्रिंग का काम किया',
        'ब्लास्टपाइप ने भाप को वापस ठंडा पानी बना दिया',
        'कोयला पहिये के केंद्र में जलाया जाता था',
      ],
      or: [
        'ବ୍ଲାଷ୍ଟପାଇପ୍ ନିଆଁକୁ ପ୍ରଚୁର ବାୟୁ ଟାଣିଲା ଏବଂ ୨୫ଟି ତମ୍ବା ନଳୀ ପାଣିକୁ ତାପ ସ୍ଥାନାନ୍ତର ବହୁଗୁଣିତ କଲା',
        'ନଳୀଗୁଡ଼ିକ ଚକ ପାଇଁ ସ୍ପ୍ରିଙ୍ଗ୍ ଭାବରେ କାମ କଲା',
        'ବ୍ଲାଷ୍ଟପାଇପ୍ ବାଷ୍ପକୁ ଥଣ୍ଡା ପାଣି କଲା',
        'ଚକ ମଝିରେ କୋଇଲା ଜଳାଯାଉଥିଲା',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Faster locomotive speed produced stronger blastpipe suction, fanning a hotter fire through 25 copper fire-tubes—creating a self-amplifying steam loop.',
      hi: 'अधिक गति से ब्लास्टपाइप सक्शन बढ़ता था, जिससे 25 ट्यूबों के माध्यम से भाप उत्पादन अपने आप तेज़ होता गया।',
      or: 'ଅଧିକ ଗତିରେ ବ୍ଲାଷ୍ଟପାଇପ୍ ସକ୍ସନ୍ ବଢ଼ି ନିଆଁକୁ ତେଜ କଲା ଏବଂ ୨୫ଟି ନଳୀ ଅଧିକ ବାଷ୍ପ ତିଆରି କଲା।',
    },
  },
  {
    id: 'q3-3',
    stage: 3,
    pioneerRef: 'Boiler Safety Engineering',
    formulaRef: 'Safety Valve & Water Gauge',
    simulatorStage: 4,
    question: {
      en: 'What happens if a high-pressure locomotive boiler runs with very low water while firebox coal heat remains high?',
      hi: 'यदि फायरबॉक्स की गर्मी अधिक हो और उच्च-दाब बॉयलर में पानी बहुत कम हो जाए तो क्या होगा?',
      or: 'ଫାୟାରବକ୍ସ ତାପ ଅଧିକ ଥିବାବେଳେ ଉଚ୍ଚ-ଚାପ ବୟଲରରେ ପାଣି ବହୁତ କମ୍ ହୋଇଗଲେ କଣ ହେବ?',
    },
    options: {
      en: [
        'Exposed firebox crown plates overheat dangerously, risking structural failure or safety lockout',
        'Thermal efficiency increases to 100%',
        'The blastpipe converts into a separate condenser',
        'Tractive force doubles safely without steam',
      ],
      hi: [
        'फायरबॉक्स की धातु की प्लेटें अत्यधिक गर्म होकर संरचनात्मक विफलता का कारण बन सकती हैं',
        'तापीय दक्षता 100% हो जाती है',
        'ब्लास्टपाइप कंडेनसर में बदल जाता है',
        'बिना भाप के कर्षण बल दोगुना हो जाता है',
      ],
      or: [
        'ଫାୟାରବକ୍ସ ଧାତୁ ଅତ୍ୟଧିକ ଗରମ ହୋଇ ନଷ୍ଟ ହେବାର ଆଶଙ୍କା ବଢ଼େ',
        'ତାପୀୟ ଦକ୍ଷତା ୧୦୦% ହୋଇଯାଏ',
        'ବ୍ଲାଷ୍ଟପାଇପ୍ କଣ୍ଡେନସର୍ ହୋଇଯାଏ',
        'ବାଷ୍ପ ବିନା ଟ୍ରାକ୍ଟିଭ୍ ବଳ ଦ୍ୱିଗୁଣିତ ହୁଏ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Boiler water absorbs latent heat; uncovered crown sheets rapidly lose strength, which is why sight glasses and safety valves are mandatory.',
      hi: 'बॉयलर का पानी ऊष्मा सोखता है; पानी की कमी से धातु कमजोर पड़ जाती है, इसलिए सुरक्षा वाल्व और जल स्तर संकेतक अनिवार्य हैं।',
      or: 'ବୟଲର ପାଣି ତାପ ଶୋଷଣ କରେ; ପାଣି କମିଲେ ଧାତୁ ଦୁର୍ବଳ ହୋଇଯାଏ, ତେଣୁ ସୁରକ୍ଷା ଭାଲ୍‌ଭ ଓ ଜଳ ସ୍ତର ମାପକ ଜରୁରୀ।',
    },
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'pressure',
    category: 'thermodynamic',
    unit: 'PSI / kPa',
    term: { en: 'Steam Pressure', hi: 'भाप दाब', or: 'ବାଷ୍ପ ଚାପ' },
    definition: {
      en: 'Force exerted per unit area by expanding water vapor molecules against cylinder walls and piston faces.',
      hi: 'सिलेंडर और पिस्टन की सतह पर फैलते भाप के अणुओं द्वारा प्रति इकाई क्षेत्रफल पर लगाया गया बल।',
      or: 'ସିଲିଣ୍ଡର ଓ ପିଷ୍ଟନ୍ ଉପରେ ପ୍ରସାରିତ ବାଷ୍ପ ଅଣୁମାନଙ୍କ ଦ୍ୱାରା ପ୍ରୟୋଗ କରାଯାଉଥିବା ପ୍ରତି ଏକକ କ୍ଷେତ୍ରଫଳର ବଳ।',
    },
  },
  {
    id: 'condenser',
    category: 'thermodynamic',
    unit: 'Chamber',
    term: { en: 'Separate Condenser', hi: 'पृथक कंडेनसर', or: 'ପୃଥକ୍ କଣ୍ଡେନସର୍' },
    definition: {
      en: 'An external cold vessel invented by James Watt where exhaust steam rapidly turns back into liquid water, creating vacuum suction without cooling the main cylinder.',
      hi: 'जेम्स वॉट द्वारा आविष्कृत अलग ठंडा पात्र जहां भाप पानी बनकर वैक्यूम बनाती है और मुख्य सिलेंडर गर्म रहता है।',
      or: 'ଜେମ୍ସ ୱାଟଙ୍କ ଦ୍ୱାରା ଉଦ୍ଭାବିତ ପୃଥକ୍ ଥଣ୍ଡା ପାତ୍ର ଯେଉଁଠି ବାଷ୍ପ ପାଣି ହୋଇ ଶୂନ୍ୟସ୍ଥାନ ସୃଷ୍ଟି କରେ।',
    },
  },
  {
    id: 'flywheel',
    category: 'mechanical',
    unit: 'kg·m²',
    term: { en: 'Flywheel', hi: 'फ्लाईव्हील', or: 'ଫ୍ଲାଇହ୍ୱିଲ୍' },
    definition: {
      en: 'A heavy rotating wheel that stores kinetic rotational energy to smooth out pulsing piston strokes.',
      hi: 'एक भारी घूमने वाला पहिया जो पिस्टन के झटकों को सुचारू बनाने के लिए घूर्णन ऊर्जा संचित करता है।',
      or: 'ଏକ ଭାରୀ ଘୂର୍ଣ୍ଣନ ଚକ ଯାହା ପିଷ୍ଟନର ଗତିକୁ ସ୍ଥିର ରଖିବା ପାଇଁ ଶକ୍ତି ସଞ୍ଚୟ କରେ।',
    },
  },
  {
    id: 'blastpipe',
    category: 'thermodynamic',
    unit: 'Draft',
    term: { en: 'Steam Blastpipe', hi: 'स्टीम ब्लास्टपाइप', or: 'ଷ୍ଟିମ୍ ବ୍ଲାଷ୍ଟପାଇପ୍' },
    definition: {
      en: 'Exhaust nozzle positioned inside the locomotive chimney that induces strong airflow across burning coal.',
      hi: 'लोकोमोटिव चिमनी के अंदर लगा निकास नोजल जो जलते कोयले पर तेज हवा का खिंचाव पैदा करता है।',
      or: 'ଲୋକୋମୋଟିଭ୍ ଚିମିନି ଭିତରେ ଥିବା ନୋଜଲ୍ ଯାହା କୋଇଲା ନିଆଁକୁ ଅଧିକ ପବନ ଟାଣି ଆଣେ।',
    },
  },
  {
    id: 'tractive',
    category: 'mechanical',
    unit: 'kN',
    term: { en: 'Tractive Effort', hi: 'कर्षण बल (ट्रैक्टिव एफर्ट)', or: 'ଟ୍ରାକ୍ଟିଭ୍ ବଳ' },
    definition: {
      en: 'The horizontal pulling force a locomotive applies at the rail contact patch: T = (P · d² · L) / D.',
      hi: 'लोकोमोटिव द्वारा रेल की पटरी पर लगाया गया क्षैतिज खिंचाव बल।',
      or: 'ଲୋକୋମୋଟିଭ୍ ଦ୍ୱାରା ରେଳ ଧାରଣା ଉପରେ ପ୍ରୟୋଗ କରାଯାଉଥିବା ଟାଣିବା ବଳ।',
    },
  },
  {
    id: 'phase-change',
    category: 'thermodynamic',
    unit: 'kJ/kg',
    term: { en: 'Phase Change (Latent Heat)', hi: 'अवस्था परिवर्तन (गुप्त ऊष्मा)', or: 'ଅବସ୍ଥା ପରିବର୍ତ୍ତନ' },
    definition: {
      en: 'Water turning into steam expands ~1,600× in volume at atmospheric pressure; condensing back creates instant vacuum.',
      hi: 'पानी भाप बनने पर आयतन में ~1,600 गुना फैलता है; वापस पानी बनने पर तुरंत वैक्यूम बनता है।',
      or: 'ପାଣି ବାଷ୍ପ ହେଲେ ଆୟତନରେ ପ୍ରାୟ ୧,୬୦୦ ଗୁଣ ବଢ଼େ; ପୁଣି ପାଣି ହେଲେ ଶୂନ୍ୟସ୍ଥାନ ସୃଷ୍ଟି ହୁଏ।',
    },
  },
];

export const CODE_PRESETS = [
  {
    id: 'standard',
    label: 'Standard Museum Thermodynamics',
    code: `// Custom Steam Engine Formula (Edit & Run!)
// Variables: heat (0-100), stage (1-4)
function calculatePhysics(heat, stage) {
  const pressure = heat * (0.4 + stage * 0.45);
  const efficiency = (stage * 2.1) + (heat * 0.02);
  const rpm = Math.round((pressure * efficiency) / 3.2);
  const temperature = 100 + pressure * 1.15;
  return {
    pressure: pressure.toFixed(1),
    efficiency: efficiency.toFixed(1),
    rpm,
    temperature: temperature.toFixed(0)
  };
}`,
  },
  {
    id: 'watt-condenser',
    label: 'VS Code · Watt Separate Condenser Gain',
    code: `// Watt Condenser Optimization Model
function calculatePhysics(heat, stage) {
  const condenserMultiplier = stage >= 2 ? 1.35 : 0.85;
  const pressure = heat * (0.35 + stage * 0.42);
  const efficiency = ((stage * 2.3) + (heat * 0.025)) * condenserMultiplier;
  const rpm = Math.round((pressure * efficiency) / 3.0);
  return {
    pressure: pressure.toFixed(1),
    efficiency: efficiency.toFixed(1),
    rpm
  };
}`,
  },
  {
    id: 'trevithick-hp',
    label: 'Antigravity Live · High-Pressure Boiler Curve',
    code: `// High-Pressure Boiler Scaling (Trevithick -> Rocket)
function calculatePhysics(heat, stage) {
  const pressure = Math.pow(heat / 10, 1.35) * (stage * 2.8);
  const efficiency = Math.min(18, (stage * 2.6) + (heat * 0.035));
  const rpm = Math.round((pressure * efficiency) / 4.2);
  return {
    pressure: pressure.toFixed(1),
    efficiency: efficiency.toFixed(1),
    rpm
  };
}`,
  },
  {
    id: 'rocket-blastpipe',
    label: 'Cursor / Claude-Code · Rocket Blastpipe Draft',
    code: `// Stephenson Blastpipe Feedback Loop
function calculatePhysics(heat, stage) {
  const draftBoost = stage === 4 ? 1 + (heat / 200) : 1;
  const pressure = heat * (0.45 + stage * 0.48) * draftBoost;
  const efficiency = (stage * 2.4) + (heat * 0.03 * draftBoost);
  const rpm = Math.round((pressure * efficiency) / 3.6);
  return {
    pressure: pressure.toFixed(1),
    efficiency: efficiency.toFixed(1),
    rpm
  };
}`,
  },
];
