export type TranslatedString = {
  [key: string]: string;
};

export interface Step {
  title: TranslatedString;
  instructions: TranslatedString;
  imagePrompt: TranslatedString;
  videoUrl?: string;
  patternUrl?: string;
}

export interface Lesson {
  title: TranslatedString;
  description: TranslatedString;
  materials: TranslatedString[];
  tools: TranslatedString[];
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  steps: Step[];
}

export const LESSONS: Lesson[] = [
  {
    title: { en: 'Simple A-line Kurti', hi: 'सरल ए-लाइन कुर्ती' },
    description: {
      en: 'A perfect project for beginners to learn the fundamentals of garment construction. This lesson will guide you through creating a classic and comfortable A-line kurti.',
      hi: 'यह शुरुआती लोगों के लिए परिधान निर्माण के मूल सिद्धांतों को सीखने के लिए एक आदर्श प्रोजेक्ट है। यह पाठ आपको एक क्लासिक और आरामदायक ए-लाइन कुर्ती बनाने में मार्गदर्शन करेगा।',
    },
    materials: [
      { en: '2.5m Cotton Fabric', hi: '2.5 मीटर सूती कपड़ा' },
      { en: 'Matching Thread', hi: 'मिलान धागा' },
      { en: 'Fabric Scissors', hi: 'कपड़े की कैंची' },
      { en: 'Pins', hi: 'पिन' },
      { en: 'Optional: 8-inch Zipper', hi: 'वैकल्पिक: 8 इंच की ज़िप' },
    ],
    tools: [
      { en: 'Measuring Tape', hi: 'मापने का टेप' },
      { en: 'Tailor\'s Chalk', hi: 'दर्जी का चॉक' },
      { en: 'Sewing Machine', hi: 'सिलाई की मशीन' },
      { en: 'Iron', hi: 'इस्त्री' },
    ],
    duration: '2-3 Hours',
    difficulty: 'Beginner',
    steps: [
      {
        title: { en: 'Taking Measurements', hi: 'माप लेना' },
        instructions: {
          en: 'Start by taking accurate body measurements for the bust, waist, hips, and desired kurti length. Use a flexible measuring tape and keep it snug but not tight. \n\n**AI Teacher Tip:** Ask a friend to help for more accurate back measurements!',
          hi: 'बस्ट, कमर, कूल्हों और वांछित कुर्ती की लंबाई के लिए सटीक शरीर माप लेकर शुरू करें। एक लचीले मापने वाले टेप का उपयोग करें और इसे आरामदायक रखें, तंग नहीं। \n\n**AI टीचर टिप:** पीठ के अधिक सटीक माप के लिए किसी मित्र की मदद लें!',
        },
        imagePrompt: { en: 'A clear, well-lit photo showing a person using a flexible measuring tape to measure the bust of a dress form mannequin. The style should be instructional and bright.', hi: '' },
      },
      {
        title: { en: 'Pattern Cutting', hi: 'पैटर्न काटना' },
        instructions: {
          en: 'Fold your fabric in half lengthwise. Using your measurements, mark the cutting lines for the front and back pieces with tailor\'s chalk. \n\n**AI Teacher Tip:** Double-check all markings before cutting. A small mistake here can be hard to fix later.',
          hi: 'अपने कपड़े को लंबाई में आधा मोड़ें। अपने मापों का उपयोग करके, दर्जी के चॉक से आगे और पीछे के टुकड़ों के लिए कटिंग लाइनें चिह्नित करें। \n\n**AI टीचर टिप:** काटने से पहले सभी निशानों की दोबारा जांच कर लें। यहां एक छोटी सी गलती को बाद में ठीक करना मुश्किल हो सकता है।',
        },
        imagePrompt: { en: 'A top-down view of a colorful cotton fabric folded in half on a cutting mat. A hand is carefully drawing a curved cutting line with white tailor\'s chalk. Fabric scissors are nearby. Bright, natural lighting.', hi: '' },
        patternUrl: '#'
      },
      {
        title: { en: 'Stitching Side Seams', hi: 'साइड सीम सिलना' },
        instructions: {
          en: 'Place the front and back pieces right sides together. Pin along the side seams to secure them. Stitch with a 1 cm (approx 0.4 inches) seam allowance. \n\n**AI Teacher Tip:** Backstitch at the beginning and end of your seam to secure it.',
          hi: 'आगे और पीछे के टुकड़ों को सीधी तरफ एक साथ रखें। उन्हें सुरक्षित करने के लिए साइड सीम के साथ पिन लगाएं। 1 सेमी (लगभग 0.4 इंच) सीम मार्जिन के साथ सिलाई करें। \n\n**AI टीचर टिप:** अपनी सीम को सुरक्षित करने के लिए शुरुआत और अंत में बैकस्टिच करें।',
        },
        imagePrompt: { en: 'A close-up shot of a sewing machine needle stitching the side seam of a garment. The two pieces of fabric are pinned together, right sides facing. The photo should focus on the needle and the straight stitch being formed.', hi: '' },
      },
      {
        title: { en: 'Shoulder Seams & Neckline', hi: 'कंधे की सीम और नेकलाइन' },
        instructions: {
          en: 'With right sides together, pin and stitch the shoulder seams. To finish the neckline, use a bias tape for a clean and professional look. \n\n**AI Teacher Tip:** Press your seams open with an iron after stitching for a flatter, more professional finish.',
          hi: 'सीधी तरफ एक साथ रखकर, कंधे की सीम को पिन करें और सिलाई करें। नेकलाइन को फिनिश करने के लिए, एक साफ और पेशेवर लुक के लिए बायस टेप का उपयोग करें। \n\n**AI टीचर टिप:** सिलाई के बाद एक सपाट, अधिक पेशेवर फिनिश के लिए अपनी सीम को इस्त्री से खोलकर प्रेस करें।',
        },
        imagePrompt: { en: 'A detailed macro shot showing a person pinning colorful bias tape around the curved neckline of a kurti. The shoulder seams are already stitched. The focus is on the neat application of the bias tape.', hi: '' },
      },
      {
        title: { en: 'Attaching Sleeves', hi: 'आस्तीन जोड़ना' },
        instructions: {
          en: 'Prepare the sleeves by hemming the cuffs. Align the center of the sleeve head with the shoulder seam, right sides together. Pin the sleeve into the armhole and stitch. \n\n**AI Teacher Tip:** Ease the sleeve into the armhole without stretching the fabric. Use plenty of pins.',
          hi: 'कफ को हेम करके आस्तीन तैयार करें। आस्तीन के हेड के केंद्र को कंधे की सीम के साथ, सीधी तरफ एक साथ संरेखित करें। आस्तीन को आर्महोल में पिन करें और सिलाई करें। \n\n**AI टीचर टिप:** कपड़े को बिना खींचे आस्तीन को आर्महोल में आसानी से लगाएं। बहुत सारे पिन का उपयोग करें।',
        },
        imagePrompt: { en: 'An instructional photo showing a sleeve being carefully pinned into the armhole of a kurti. The right sides of the fabric are together, and the pins are placed perpendicular to the seam line.', hi: '' },
        videoUrl: '#'
      },
      {
        title: { en: 'Hemming the Kurti', hi: 'कुर्ती को हेम करना' },
        instructions: {
          en: 'To create the hem, first fold the bottom edge up by 1 cm and press. Then, fold it again by 2 cm to encase the raw edge. Press again and stitch. \n\n**AI Teacher Tip:** Use a sewing gauge for a perfectly even hem.',
          hi: 'हेम बनाने के लिए, पहले निचले किनारे को 1 सेमी ऊपर मोड़ें और प्रेस करें। फिर, कच्चे किनारे को घेरने के लिए इसे फिर से 2 सेमी मोड़ें। फिर से प्रेस करें और सिलाई करें। \n\n**AI टीचर टिप:** एक समान हेम के लिए सिलाई गेज का उपयोग करें।',
        },
        imagePrompt: { en: 'A close-up shot of hands folding and pressing the bottom hem of a kurti with a hot iron. A sewing gauge is visible, ensuring the fold is even. Steam is rising from the iron.', hi: '' },
      },
      {
        title: { en: 'Fitting & Adjustments', hi: 'फिटिंग और समायोजन' },
        instructions: {
          en: 'Try on the kurti. If it feels a bit loose, you can easily take it in at the side seams. Pin the excess fabric, mark a new seam line, and re-stitch. \n\n**AI Teacher Tip:** Always make adjustments in small increments and try it on after each change.',
          hi: 'कुर्ती को पहनकर देखें। यदि यह थोड़ी ढीली लगती है, तो आप इसे साइड सीम पर आसानी से ठीक कर सकते हैं। अतिरिक्त कपड़े को पिन करें, एक नई सीम लाइन चिह्नित करें, और फिर से सिलाई करें। \n\n**AI टीचर टिप:** हमेशा छोटे-छोटे समायोजन करें और प्रत्येक परिवर्तन के बाद इसे पहनकर देखें।',
        },
        imagePrompt: { en: 'A person wearing an inside-out, partially finished kurti, pinning the side seam to make it tighter. The focus is on the hands adjusting the fit.', hi: '' },
      },
      {
        title: { en: 'Final Pressing', hi: 'अंतिम प्रेसिंग' },
        instructions: {
          en: 'Give your finished kurti a final, thorough press with a hot iron. This will set the seams and give it a crisp, beautiful finish. \n\n**AI Teacher Tip:** Use a pressing cloth for delicate fabrics to prevent scorching or shining.',
          hi: 'अपनी तैयार कुर्ती को गर्म इस्त्री से अंतिम, अच्छी तरह से प्रेस करें। यह सीम को सेट करेगा और इसे एक कुरकुरा, सुंदर फिनिश देगा। \n\n**AI टीचर टिप:** नाजुक कपड़ों के लिए जलने या चमकने से बचाने के लिए एक प्रेसिंग कपड़े का उपयोग करें।',
        },
        imagePrompt: { en: 'A beautifully finished A-line kurti hanging on a hanger, being given a final press with a steam iron. The kurti is perfectly smooth and professional-looking. Soft, warm lighting.', hi: '' },
      }
    ]
  },
  {
    title: { en: 'Basic Blouse with Darts', hi: 'डार्ट्स वाला बेसिक ब्लाउज' },
    description: { 
      en: 'Master the art of creating a perfectly fitted blouse. This lesson covers essential techniques like adding darts for shaping.',
      hi: 'एकदम सही फिटिंग वाले ब्लाउज बनाने की कला में महारत हासिल करें। इस पाठ में आकार देने के लिए डार्ट्स जोड़ने जैसी आवश्यक तकनीकें शामिल हैं।'
    },
    materials: [
      { en: '1.5m Blouse Fabric (Cotton, Silk)', hi: '1.5 मीटर ब्लाउज फैब्रिक (कॉटन, सिल्क)' },
      { en: 'Matching Thread', hi: 'मिलान धागा' },
      { en: 'Buttons or Hooks', hi: 'बटन या हुक' },
      { en: 'Lining Fabric (optional)', hi: 'अस्तर का कपड़ा (वैकल्पिक)' }
    ],
    tools: ['Measuring Tape', 'Chalk', 'Sewing Machine', 'Scissors', 'Pins'].map(tool => ({en: tool, hi: tool})),
    duration: '3-4 Hours',
    difficulty: 'Beginner',
    steps: [
        { title: { en: 'Measurements & Pattern', hi: 'माप और पैटर्न' }, instructions: { en: 'Take measurements for bust, waist, shoulder, and blouse length. Draft a pattern on paper. \n\n**AI Teacher Tip:** Add about 1.5 inches of ease to bust and waist measurements for a comfortable fit.', hi: 'बस्ट, कमर, कंधे और ब्लाउज की लंबाई के लिए माप लें। कागज पर एक पैटर्न ड्राफ्ट करें। \n\n**AI टीचर टिप:** आरामदायक फिट के लिए बस्ट और कमर के माप में लगभग 1.5 इंच की ढील जोड़ें।' }, imagePrompt: { en: 'A pattern drafting paper on a table with a half-drawn blouse pattern, showing measurements for bust and waist. A measuring tape, pencil, and ruler are on the paper.', hi: '' } },
        { title: { en: 'Fabric Cutting', hi: 'कपड़ा काटना' }, instructions: { en: 'Place your pattern on the folded fabric and cut the front, back, and sleeve pieces carefully. \n\n**AI Teacher Tip:** Make sure the grainline on your pattern is parallel to the fabric\'s selvage edge.', hi: 'अपने पैटर्न को मुड़े हुए कपड़े पर रखें और आगे, पीछे और आस्तीन के टुकड़ों को ध्यान से काटें। \n\n**AI टीचर टिप:** सुनिश्चित करें कि आपके पैटर्न पर ग्रेनलाइन कपड़े के सेल्वेज किनारे के समानांतर हो।' }, imagePrompt: { en: 'Paper pattern pieces for a blouse pinned onto a beautiful silk fabric, with a rotary cutter or scissors carefully cutting around the pattern.', hi: '' } },
        { title: { en: 'Stitching Darts', hi: 'डार्ट्स सिलना' }, instructions: { en: 'Mark and stitch the darts on the front and back pieces. Darts help in shaping the blouse to your body. \n\n**AI Teacher Tip:** Taper the end of your dart stitching to a point for a smooth finish without puckering.', hi: 'आगे और पीछे के टुकड़ों पर डार्ट्स को चिह्नित करें और सिलाई करें। डार्ट्स ब्लाउज को आपके शरीर के आकार में ढालने में मदद करते हैं। \n\n**AI टीचर टिप:** बिना सिकुड़न के एक चिकनी फिनिश के लिए अपने डार्ट सिलाई के अंत को एक बिंदु पर पतला करें।' }, imagePrompt: { en: 'A close-up of a sewing machine stitching a bust dart on a blouse piece. The chalk marking of the dart is visible, and the stitch is tapering to a fine point.', hi: '' } },
        { title: { en: 'Joining Shoulders & Neckline', hi: 'कंधे और नेकलाइन जोड़ना' }, instructions: { en: 'Join the shoulder seams of the front and back pieces. Finish the neckline using bias tape or a facing. \n\n**AI Teacher Tip:** Understitch the neckline facing to prevent it from rolling to the outside.', hi: 'आगे और पीछे के टुकड़ों के कंधे की सीम जोड़ें। बायस टेप या फेसिंग का उपयोग करके नेकलाइन को फिनिश करें। \n\n**AI टीचर टिप:** नेकलाइन फेसिंग को बाहर की ओर लुढ़कने से रोकने के लिए अंडरस्टिच करें।' }, imagePrompt: { en: 'An iron pressing open the shoulder seams of a blouse. The neckline is being prepared for a facing to be attached.', hi: '' } },
        { title: { en: 'Attaching Sleeves & Sides', hi: 'आस्तीन और साइड्स जोड़ना' }, instructions: { en: 'Attach the sleeves to the armholes, then stitch the side seams from the sleeve hem to the blouse hem. \n\n**AI Teacher Tip:** Match the underarm seams perfectly when stitching the sides for a clean look.', hi: 'आस्तीन को आर्महोल से संलग्न करें, फिर आस्तीन के हेम से ब्लाउज के हेम तक साइड सीम को सिलाई करें। \n\n**AI टीचर टिप:** एक साफ लुक के लिए साइड्स को सिलते समय अंडरआर्म सीम का पूरी तरह से मिलान करें।' }, imagePrompt: { en: 'A blouse laid flat, showing a finished sleeve attached to the armhole, and the side seams pinned and ready to be stitched.', hi: '' } },
        { title: { en: 'Finishing', hi: 'फिनिशिंग' }, instructions: { en: 'Hem the bottom and attach hooks or buttons for the closure. Give it a final press. \n\n**AI Teacher Tip:** Use an interfacing on the button placket for added stability and a professional finish.', hi: 'नीचे हेम करें और बंद करने के लिए हुक या बटन संलग्न करें। इसे अंतिम प्रेस दें। \n\n**AI टीचर टिप:** अतिरिक्त स्थिरता और एक पेशेवर फिनिश के लिए बटन प्लैकेट पर एक इंटरफेसिंग का उपयोग करें।' }, imagePrompt: { en: 'A person hand-sewing a hook-and-eye closure onto the back of a beautifully finished blouse. The blouse is pressed and looks ready to wear.', hi: '' } }
    ]
  },
  {
    title: { en: 'Straight Salwar', hi: 'सीधा सलवार' },
    description: { 
      en: 'Learn to stitch a comfortable and classic straight-cut salwar, perfect for everyday wear.',
      hi: 'रोज़मर्रा के पहनने के लिए एकदम सही, एक आरामदायक और क्लासिक सीधे कट वाले सलवार को सिलना सीखें।'
    },
    materials: [
      { en: '2.5m Cotton or Rayon Fabric', hi: '2.5 मीटर कॉटन या रेयॉन फैब्रिक' },
      { en: '1-inch wide Elastic', hi: '1 इंच चौड़ा इलास्टिक' },
      { en: 'Matching Thread', hi: 'मिलान धागा' }
    ],
    tools: ['Measuring Tape', 'Chalk', 'Sewing Machine', 'Scissors', 'Safety Pin'].map(tool => ({en: tool, hi: tool})),
    duration: '2-3 Hours',
    difficulty: 'Beginner',
    steps: [
        { title: { en: 'Measurements & Cutting', hi: 'माप और काटना' }, instructions: { en: 'Measure your desired length and hip circumference. Fold the fabric and cut the two leg pieces. \n\n**AI Teacher Tip:** Your crotch depth measurement is crucial. A good rule of thumb is Hip measurement / 3.', hi: 'अपनी वांछित लंबाई और कूल्हे की परिधि को मापें। कपड़े को मोड़ें और दो लेग पीस काटें। \n\n**AI टीचर टिप:** आपका क्रॉच गहराई माप महत्वपूर्ण है। एक अच्छा नियम है कूल्हे का माप / 3।' }, imagePrompt: { en: 'A large piece of cotton fabric folded on a floor, with chalk lines marking the shape of a straight salwar leg. A measuring tape is laid alongside for reference.', hi: '' } },
        { title: { en: 'Stitching the Crotch Seam', hi: 'क्रॉच सीम सिलना' }, instructions: { en: 'Take two pieces (for front and back) and stitch the curved crotch seams together. \n\n**AI Teacher Tip:** Stitch the crotch seam twice for durability, as this is a high-stress area.', hi: 'दो टुकड़े लें (आगे और पीछे के लिए) और घुमावदार क्रॉच सीम को एक साथ सिलाई करें। \n\n**AI टीचर टिप:** स्थायित्व के लिए क्रॉच सीम को दो बार सिलाई करें, क्योंकि यह एक उच्च-तनाव वाला क्षेत्र है।' }, imagePrompt: { en: 'A close-up of a sewing machine stitching the curved crotch seam of a salwar. The two fabric pieces are aligned perfectly.', hi: '' } },
    ]
  },
  {
    title: { en: 'Dhoti Pants', hi: 'धोती पैंट' },
    description: {
      en: 'Create trendy and comfortable Dhoti pants, a modern twist on a traditional garment.',
      hi: 'फैशनेबल और आरामदायक धोती पैंट बनाएं, जो पारंपरिक परिधान का एक आधुनिक रूप है।',
    },
    materials: [
      { en: '2.5m Flowy Fabric (Rayon, Crepe)', hi: '2.5 मीटर फ्लोई फैब्रिक (रेयॉन, क्रेप)' },
      { en: 'Matching Thread', hi: 'मिलान धागा' },
      { en: '1-inch Elastic for waistband', hi: 'कमरबंद के लिए 1 इंच का इलास्टिक' },
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Chalk', 'Safety Pin'].map(tool => ({en: tool, hi: tool})),
    duration: '3-4 Hours',
    difficulty: 'Intermediate',
    steps: [
      {
        title: { en: 'Cutting the Fabric', hi: 'कपड़ा काटना' },
        instructions: {
          en: 'Fold the fabric into a triangle. Mark and cut based on your length and waist measurements. \n\n**AI Teacher Tip:** Ensure your fabric is wide enough to get the desired drape and number of pleats.',
          hi: 'कपड़े को एक त्रिकोण में मोड़ें। अपनी लंबाई और कमर के माप के आधार पर निशान लगाएं और काटें। \n\n**AI टीचर टिप:** सुनिश्चित करें कि आपका कपड़ा वांछित ड्रेप और प्लेट्स की संख्या प्राप्त करने के लिए पर्याप्त चौड़ा है।',
        },
        imagePrompt: { en: 'A large piece of flowy rayon fabric folded into a perfect triangle on a large cutting surface. A hand is marking the cutting line with chalk.', hi: '' },
      },
      {
        title: { en: 'Creating the Pleats', hi: 'प्लेट्स बनाना' },
        instructions: {
          en: 'From the top corners, start making pleats and pin them towards the center. \n\n**AI Teacher Tip:** The neatness of your pleats will define the look of your Dhoti. Take your time with this step.',
          hi: 'ऊपरी कोनों से, प्लेट्स बनाना शुरू करें और उन्हें केंद्र की ओर पिन करें। \n\n**AI टीचर टिप:** आपकी प्लेट्स की सफ़ाई आपकी धोती के लुक को परिभाषित करेगी। इस चरण में अपना समय लें।',
        },
        imagePrompt: { en: 'Hands carefully folding and pinning neat, uniform pleats on the waistband area of a dhoti pant piece. Many pins are holding the pleats in place.', hi: '' },
      },
      {
        title: { en: 'Stitching the Crotch', hi: 'क्रॉच सिलना' },
        instructions: {
          en: 'Stitch the crotch area, joining the pleated sections together. \n\n**AI Teacher Tip:** Double stitch the crotch seam for added strength.',
          hi: 'प्लीटेड सेक्शन को एक साथ जोड़ते हुए, क्रॉच क्षेत्र को सिलाई करें। \n\n**AI टीचर टिप:** अतिरिक्त मजबूती के लिए क्रॉच सीम को डबल सिलाई करें।',
        },
        imagePrompt: { en: 'Two pleated sections of the dhoti pants being stitched together at the crotch seam under a sewing machine.', hi: '' },
      },
      {
        title: { en: 'Attaching Waistband', hi: 'कमरबंद जोड़ना' },
        instructions: {
          en: 'Create and attach the waistband casing, then insert the elastic. \n\n**AI Teacher Tip:** Stitch vertically on the elastic at side seams to prevent it from twisting.',
          hi: 'कमरबंद केसिंग बनाएं और संलग्न करें, फिर इलास्टिक डालें। \n\n**AI टीचर टिप:** इलास्टिक को मुड़ने से बचाने के लिए साइड सीम पर इलास्टिक पर लंबवत सिलाई करें।',
        },
        imagePrompt: { en: 'A safety pin being used to guide a wide elastic band through the fabric casing of the dhoti pants waistband.', hi: '' },
      },
    ],
  },
  {
    title: { en: "Men's Classic Kurta", hi: "पुरुषों का क्लासिक कुर्ता" },
    description: {
      en: 'A foundational project to learn menswear. Stitch a classic, straight-cut kurta for any occasion.',
      hi: 'पुरुषों के पहनावे को सीखने के लिए एक मूलभूत प्रोजेक्ट। किसी भी अवसर के लिए एक क्लासिक, सीधे कट वाला कुर्ता सिलें।',
    },
    materials: [
      { en: '3m Cotton or Linen Fabric', hi: '3 मीटर कॉटन या लिनन फैब्रिक' },
      { en: 'Matching Thread', hi: 'मिलान धागा' },
      { en: 'Fusible Interfacing for placket and collar', hi: 'प्लैकेट और कॉलर के लिए फ्यूसिबल इंटरफेसिंग' },
      { en: 'Buttons', hi: 'बटन' },
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Iron', 'Chalk'].map(tool => ({en: tool, hi: tool})),
    duration: '5-6 Hours',
    difficulty: 'Intermediate',
    steps: [
      {
        title: { en: 'Drafting and Cutting', hi: 'ड्राफ्टिंग और कटिंग' },
        instructions: {
          en: 'Take measurements for length, chest, shoulder, and sleeves. Draft the pattern and cut the fabric. \n\n**AI Teacher Tip:** A key difference in men\'s patterns is a shallower armhole curve compared to womenswear.',
          hi: 'लंबाई, छाती, कंधे और आस्तीन के लिए माप लें। पैटर्न का ड्राफ्ट तैयार करें और कपड़ा काटें। \n\n**AI टीचर टिप:** पुरुषों के पैटर्न में एक मुख्य अंतर महिलाओं के कपड़ों की तुलना में एक उथला आर्महोल वक्र है।',
        },
        imagePrompt: { en: 'A large sheet of pattern paper with a complete men\'s kurta pattern drawn on it. A measuring tape and a french curve ruler are on the paper.', hi: '' },
      },
      {
        title: { en: 'Front Placket', hi: 'फ्रंट प्लैकेट' },
        instructions: {
          en: 'Construct the front button placket. This is the most crucial part of the kurta. \n\n**AI Teacher Tip:** Use interfacing and press meticulously at each step for a sharp, professional placket.',
          hi: 'फ्रंट बटन प्लैकेट का निर्माण करें। यह कुर्ते का सबसे महत्वपूर्ण हिस्सा है। \n\n**AI टीचर टिप:** एक तेज, पेशेवर प्लैकेट के लिए प्रत्येक चरण में इंटरफेसिंग का उपयोग करें और सावधानीपूर्वक प्रेस करें।',
        },
        imagePrompt: { en: 'A close-up of a perfectly constructed, crisp front button placket on a man\'s kurta, being pressed with an iron. The stitches are neat and straight.', hi: '' },
      },
      {
        title: { en: 'Shoulders and Collar', hi: 'कंधे और कॉलर' },
        instructions: {
          en: 'Join the shoulder seams and attach the collar (usually a Mandarin collar). \n\n**AI Teacher Tip:** Clip the curves on the collar stand before turning it out to get a smooth shape.',
          hi: 'कंधे की सीम जोड़ें और कॉलर संलग्न करें (आमतौर पर एक मैंडरिन कॉलर)। \n\n**AI टीचर टिप:** एक चिकना आकार पाने के लिए इसे बाहर निकालने से पहले कॉलर स्टैंड पर वक्रों को क्लिप करें।',
        },
        imagePrompt: { en: 'A Mandarin collar being attached to the neckline of a kurta. The process shows careful pinning before the final stitch.', hi: '' },
      },
      {
        title: { en: 'Sleeves and Side Seams', hi: 'आस्तीन और साइड सीम' },
        instructions: {
          en: 'Attach the sleeves and stitch the side seams, leaving slits (chaak) at the bottom. \n\n**AI Teacher Tip:** Reinforce the top of the side slits with a small square of fabric or bar tack stitch for durability.',
          hi: 'आस्तीन संलग्न करें और साइड सीम को सिलाई करें, नीचे की तरफ स्लिट (चाक) छोड़ दें। \n\n**AI टीचर टिप:** स्थायित्व के लिए साइड स्लिट के शीर्ष को कपड़े के एक छोटे वर्ग या बार टैक सिलाई के साथ सुदृढ़ करें।',
        },
        imagePrompt: { en: 'Stitching the long side seam of a kurta, stopping at the mark for the side slit (chaak). The top of the slit is reinforced.', hi: '' },
      },
      {
        title: { en: 'Finishing Touches', hi: 'अंतिम स्पर्श' },
        instructions: {
          en: 'Hem the sleeves, bottom, and side slits. Create buttonholes and attach buttons. \n\n**AI Teacher Tip:** A stitch-in-the-ditch technique for the collar provides a clean finish with no visible topstitching.',
          hi: 'आस्तीन, नीचे और साइड स्लिट को हेम करें। बटनहोल बनाएं और बटन संलग्न करें। \n\n**AI टीचर टिप:** कॉलर के लिए एक स्टिच-इन-द-डिच तकनीक कोई दृश्य टॉपस्टिचिंग के बिना एक साफ फिनिश प्रदान करती है।',
        },
        imagePrompt: { en: 'A sewing machine making a neat buttonhole on the front placket of the finished kurta. Buttons are laid out nearby, ready to be attached.', hi: '' },
      },
    ],
  },
  {
    title: { en: 'Palazzo Pants', hi: 'पलाज़ो पैंट' },
    description: {
      en: 'Learn to make wide, comfortable, and stylish Palazzo pants for a chic look.',
      hi: 'एक आकर्षक लुक के लिए चौड़ी, आरामदायक और स्टाइलिश पलाज़ो पैंट बनाना सीखें।',
    },
    materials: [
      { en: '2.5m Fabric (Rayon, Crepe)', hi: '2.5 मीटर कपड़ा (रेयॉन, क्रेप)' },
      { en: '1-inch Elastic for waistband', hi: 'कमरबंद के लिए 1 इंच इलास्टिक' },
      { en: 'Matching Thread', hi: 'मिलान धागा' },
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Chalk', 'Safety Pin'].map(tool => ({en: tool, hi: tool})),
    duration: '2-3 Hours',
    difficulty: 'Beginner',
    steps: [
      {
        title: { en: 'Cutting the Fabric', hi: 'कपड़ा काटना' },
        instructions: {
          en: 'Fold the fabric into four layers. Mark your length and crotch measurements and cut. \n\n**AI Teacher Tip:** For a good flare, the bottom width of each leg should be at least 15-20 inches.',
          hi: 'कपड़े को चार परतों में मोड़ें। अपनी लंबाई और क्रॉच माप को चिह्नित करें और काटें। \n\n**AI टीचर टिप:** अच्छी फ्लेयर के लिए, प्रत्येक पैर की निचली चौड़ाई कम से कम 15-20 इंच होनी चाहिए।',
        },
        imagePrompt: { en: 'A vibrant crepe fabric folded into four layers on a cutting surface, with chalk marks for wide-leg palazzo pants being cut out.', hi: '' },
      },
      {
        title: { en: 'Stitching Crotch Seams', hi: 'क्रॉच सीम सिलना' },
        instructions: {
          en: 'Stitch the two curved crotch seams for both pairs of leg pieces. \n\n**AI Teacher Tip:** Reinforce the crotch seam by stitching it twice for extra durability.',
          hi: 'दोनों लेग पीस के जोड़े के लिए दो घुमावदार क्रॉच सीम को सिलाई करें। \n\n**AI टीचर टिप:** अतिरिक्त स्थायित्व के लिए क्रॉच सीम को दो बार सिलाई करके सुदृढ़ करें।',
        },
        imagePrompt: { en: 'Two palazzo leg pieces being joined at the curved crotch seam by a sewing machine. The stitch is clean and precise.', hi: '' },
      },
      {
        title: { en: 'Stitching Inner Leg Seams', hi: 'अंदरूनी लेग सीम सिलना' },
        instructions: {
          en: 'Open the pieces and join them at the center, then stitch the inner leg seam in one continuous line. \n\n**AI Teacher Tip:** Ensure the crotch seams align perfectly before you start stitching the leg seam.',
          hi: 'टुकड़ों को खोलें और उन्हें केंद्र में जोड़ें, फिर अंदरूनी लेग सीम को एक सतत रेखा में सिलाई करें। \n\n**AI टीचर टिप:** लेग सीम को सिलना शुरू करने से पहले सुनिश्चित करें कि क्रॉच सीम पूरी तरह से संरेखित हों।',
        },
        imagePrompt: { en: 'The palazzo pants laid out flat, showing the long inner leg seam being stitched in one continuous go, from one ankle to the other.', hi: '' },
      },
      {
        title: { en: 'Waistband and Hem', hi: 'कमरबंद और हेम' },
        instructions: {
          en: 'Create a casing for the elastic at the waist and insert it. Hem the bottom of the pants. \n\n**AI Teacher Tip:** Press the waistband casing before stitching for a neater finish.',
          hi: 'कमर पर इलास्टिक के लिए एक केसिंग बनाएं और इसे डालें। पैंट के नीचे हेम करें। \n\n**AI टीचर टिप:** एक साफ-सुथरी फिनिश के लिए सिलाई करने से पहले कमरबंद केसिंग को प्रेस करें।',
        },
        imagePrompt: { en: 'A wide elastic band being threaded through the waistband casing of palazzo pants, and the wide bottom hem being stitched neatly.', hi: '' },
      },
    ]
  },
  {
    title: { en: 'Classic Anarkali Suit', hi: 'क्लासिक अनारकली सूट' },
    description: { 
      en: 'Create a graceful and timeless Anarkali suit, known for its long, frock-style top.',
      hi: 'एक सुंदर और सदाबहार अनारकली सूट बनाएं, जो अपने लंबे, फ्रॉक-शैली के टॉप के लिए जाना जाता है।'
    },
    materials: [
      { en: '5m Fabric for the flare (Georgette, Chiffon)', hi: 'फ्लेयर के लिए 5 मीटर फैब्रिक (जॉर्जेट, शिफॉन)' },
      { en: '2m Fabric for yoke and sleeves', hi: 'योक और आस्तीन के लिए 2 मीटर फैब्रिक' },
      { en: '2m Lining fabric', hi: '2 मीटर अस्तर का कपड़ा' },
      { en: 'Zipper, Thread', hi: 'ज़िपर, धागा' },
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Chalk'].map(tool => ({en: tool, hi: tool})),
    duration: '7-8 Hours',
    difficulty: 'Advanced',
    steps: [
      {
        title: { en: 'Cutting Yoke & Panels', hi: 'योक और कलियाँ काटना' },
        instructions: { 
          en: 'Cut the yoke (bodice) part. Then, cut multiple triangular panels (kalis) for the flared bottom. \n\n**AI Teacher Tip:** The number and width of the kalis will determine the amount of flare. 16 kalis is a good number to start with.', 
          hi: 'योक (चोली) का हिस्सा काटें। फिर, फ्लेयर्ड बॉटम के लिए कई त्रिकोणीय पैनल (कलियाँ) काटें। \n\n**AI टीचर टिप:** कलियों की संख्या और चौड़ाई फ्लेयर की मात्रा निर्धारित करेगी। 16 कलियों से शुरू करना एक अच्छी संख्या है।' 
        },
        imagePrompt: { en: 'Several long, triangular fabric panels (kalis) for an Anarkali suit, cut from georgette fabric and laid out neatly next to the bodice (yoke) pieces.', hi: '' },
      },
      {
        title: { en: 'Stitching the Panels', hi: 'कलियाँ सिलना' },
        instructions: { 
          en: 'Stitch all the kalis together to form the large flared skirt part of the Anarkali. \n\n**AI Teacher Tip:** Press each seam open as you go. This is critical for a smooth and even flare.', 
          hi: 'अनारकली के बड़े फ्लेयर्ड स्कर्ट हिस्से को बनाने के लिए सभी कलियों को एक साथ सिलाई करें। \n\n**AI टीचर टिप:** प्रत्येक सीम को सिलते समय खोलकर प्रेस करें। यह एक चिकनी और समान फ्लेयर के लिए महत्वपूर्ण है।' 
        },
        imagePrompt: { en: 'A sewing machine stitching together two long triangular Anarkali panels. The vast amount of fabric for the flare is visible.', hi: '' },
      },
      {
        title: { en: 'Assembling the Bodice', hi: 'चोली को असेंबल करना' },
        instructions: { 
          en: 'Stitch the yoke, finish the neckline, and attach the sleeves. \n\n**AI Teacher Tip:** You can add decorative elements like piping or lace to the neckline before attaching the lining.', 
          hi: 'योक को सिलाई करें, नेकलाइन को फिनिश करें, और आस्तीन संलग्न करें। \n\n**AI टीचर टिप:** आप अस्तर संलग्न करने से पहले नेकलाइन में पाइपिंग या लेस जैसे सजावटी तत्व जोड़ सकते हैं।' 
        },
        imagePrompt: { en: 'A beautifully decorated Anarkali bodice (yoke) with a finished neckline, perhaps with some embroidery or piping detail, ready to be joined to the flared skirt.', hi: '' },
      },
      {
        title: { en: 'Joining Yoke and Flare', hi: 'योक और फ्लेयर जोड़ना' },
        instructions: { 
          en: 'Attach the flared skirt part to the bottom of the yoke, gathering slightly if necessary. \n\n**AI Teacher Tip:** Find the center points of both the yoke and the flare to match them up perfectly.', 
          hi: 'फ्लेयर्ड स्कर्ट वाले हिस्से को योक के निचले हिस्से से जोड़ें, यदि आवश्यक हो तो थोड़ी गैदरिंग करें। \n\n**AI टीचर टिप:** योक और फ्लेयर दोनों के केंद्र बिंदुओं को ढूंढें ताकि वे पूरी तरह से मेल खाएं।' 
        },
        imagePrompt: { en: 'The large, flared skirt of an Anarkali being pinned to the bottom edge of the finished bodice, showing the gathering process.', hi: '' },
      },
      {
        title: { en: 'Finishing', hi: 'फिनिशिंग' },
        instructions: { 
          en: 'Install the side zipper and hem the bottom. A rolled hem is a great choice for flowy fabrics. \n\n**AI Teacher Tip:** Let the Anarkali hang for 24 hours before hemming, as bias-cut fabric can stretch and become uneven.', 
          hi: 'साइड जिपर लगाएं और नीचे हेम करें। फ्लोई कपड़ों के लिए रोल्ड हेम एक बढ़िया विकल्प है। \n\n**AI टीचर टिप:** हेमिंग से पहले अनारकली को 24 घंटे तक लटका रहने दें, क्योंकि बायस-कट कपड़ा खिंच सकता है और असमान हो सकता है।' 
        },
        imagePrompt: { en: 'A close-up of a sewing machine with a special foot creating a neat rolled hem on the wide, flared bottom of a georgette Anarkali dress.', hi: '' },
      },
    ]
  },
  {
    title: { en: 'Princess Cut Blouse', hi: 'प्रिंसेस कट ब्लाउज' },
    description: { 
      en: 'Achieve a perfect, curve-hugging fit without darts by sewing a Princess Cut blouse.',
      hi: 'प्रिंसेस कट ब्लाउज सिलकर बिना डार्ट्स के एक परफेक्ट, कर्व-हगिंग फिट प्राप्त करें।'
    },
    materials: [
      { en: '1.5m Fabric', hi: '1.5 मीटर कपड़ा' },
      { en: '1.5m Lining', hi: '1.5 मीटर अस्तर' },
      { en: 'Back Hooks or Zipper', hi: 'बैक हुक या ज़िपर' },
      { en: 'Piping (optional)', hi: 'पाइपिंग (वैकल्पिक)' },
    ],
    tools: ['Measuring Tape', 'French Curve Ruler', 'Sewing Machine', 'Chalk'].map(tool => ({en: tool, hi: tool})),
    duration: '4-5 Hours',
    difficulty: 'Intermediate',
    steps: [
      {
        title: { en: 'Pattern Drafting', hi: 'पैटर्न ड्राफ्टिंग' },
        instructions: { 
          en: 'Draft the pattern with princess seams, which are curved seams running from the armhole to the hem. \n\n**AI Teacher Tip:** A French curve ruler is your best friend for drafting smooth, accurate princess lines.', 
          hi: 'प्रिंसेस सीम के साथ पैटर्न का ड्राफ्ट तैयार करें, जो आर्महोल से हेम तक चलने वाली घुमावदार सीम हैं। \n\n**AI टीचर टिप:** एक फ्रेंच कर्व रूलर चिकनी, सटीक प्रिंसेस लाइनें बनाने के लिए आपका सबसे अच्छा दोस्त है।' 
        },
        imagePrompt: { en: 'A hand using a French curve ruler to draw a perfect princess seam line on a blouse pattern paper. The curve is smooth and precise.', hi: '' },
      },
      {
        title: { en: 'Cutting the Pieces', hi: 'टुकड़े काटना' },
        instructions: { 
          en: 'Carefully cut the center front, side front, and back pieces from both the main fabric and lining. \n\n**AI Teacher Tip:** Mark all notches from your pattern onto the fabric. These are essential for matching the curved seams correctly.', 
          hi: 'मुख्य कपड़े और अस्तर दोनों से सेंटर फ्रंट, साइड फ्रंट और बैक पीस को ध्यान से काटें। \n\n**AI टीचर टिप:** अपने पैटर्न से सभी नॉच को कपड़े पर चिह्नित करें। ये घुमावदार सीमों को सही ढंग से मिलाने के लिए आवश्यक हैं।' 
        },
        imagePrompt: { en: 'All the cut fabric pieces for a princess cut blouse (center front, side front, back) laid out neatly on a table, showing the distinct curved shapes.', hi: '' },
      },
      {
        title: { en: 'Stitching Princess Seams', hi: 'प्रिंसेस सीम सिलना' },
        instructions: { 
          en: 'Pin and stitch the side front panels to the center front panel, carefully aligning the curves. \n\n**AI Teacher Tip:** Sew with the more curved piece on the bottom to help ease the fabric and prevent puckers. Use lots of pins!', 
          hi: 'साइड फ्रंट पैनल को सेंटर फ्रंट पैनल पर पिन करें और सिलाई करें, वक्रों को ध्यान से संरेखित करें। \n\n**AI टीचर टिप:** कपड़े को आसानी से सिलाई करने और सिकुड़न को रोकने में मदद करने के लिए अधिक घुमावदार टुकड़े को नीचे रखकर सिलाई करें। बहुत सारे पिन का उपयोग करें!' 
        },
        imagePrompt: { en: 'A close-up of a curved princess seam being stitched on a sewing machine. The fabric is being carefully guided to create a smooth, pucker-free seam.', hi: '' },
      },
      {
        title: { en: 'Assembly and Finishing', hi: 'असेंबली और फिनिशिंग' },
        instructions: { 
          en: 'Assemble the rest of the blouse like a standard one: attach shoulders, sleeves, and the back opening. \n\n**AI Teacher Tip:** Clip the seam allowances along the princess seams and press them open for a beautifully smooth curve.', 
          hi: 'बाकी ब्लाउज को एक मानक ब्लाउज की तरह इकट्ठा करें: कंधे, आस्तीन और बैक ओपनिंग संलग्न करें। \n\n**AI टीचर टिप:** प्रिंसेस सीम के साथ सीम अलाउंस को क्लिप करें और उन्हें एक सुंदर चिकनी वक्र के लिए खोलकर प्रेस करें।' 
        },
        imagePrompt: { en: 'A finished princess cut blouse on a mannequin, showing the beautiful, flattering curves of the seams. The blouse is well-pressed and looks professional.', hi: '' },
      },
    ]
  },
  // Add many more lessons here
  {
    title: { en: 'Kaftan Dress', hi: 'कफ्तान ड्रेस' },
    description: { 
      en: 'Create a comfortable, chic, and easy-to-sew Kaftan dress, perfect for lounging or a beach cover-up.',
      hi: 'एक आरामदायक, आकर्षक और आसानी से सिलने वाला कफ्तान ड्रेस बनाएं, जो लाउंजिंग या बीच कवर-अप के लिए एकदम सही है।'
    },
    materials: [
      { en: '2.5m Wide Fabric (Rayon, Cotton Voile)', hi: '2.5 मीटर चौड़ा कपड़ा (रेयॉन, कॉटन वॉयल)' },
      { en: 'Matching Thread', hi: 'मिलान धागा' },
      { en: 'Drawstring (optional)', hi: 'डोरी (वैकल्पिक)' }
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Chalk'].map(tool => ({en: tool, hi: tool})),
    duration: '1-2 Hours',
    difficulty: 'Beginner',
    steps: [
      { title: { en: 'Folding and Cutting', hi: 'मोड़ना और काटना' }, instructions: { en: 'Fold the fabric in half widthwise and then in half lengthwise. Mark the neck opening and cut. \n\n**AI Teacher Tip:** This is a zero-waste pattern! The simplicity is its beauty.', hi: 'कपड़े को चौड़ाई में आधा और फिर लंबाई में आधा मोड़ें। गर्दन के उद्घाटन को चिह्नित करें और काटें। \n\n**AI टीचर टिप:** यह एक शून्य-अपशिष्ट पैटर्न है! इसकी सादगी ही इसकी सुंदरता है।' }, imagePrompt: { en: 'A large piece of colorful, lightweight fabric is folded neatly on the floor. A semi-circle is being drawn at the center fold for the neckline of a kaftan.', hi: '' } },
      { title: { en: 'Side Seams', hi: 'साइड सीम' }, instructions: { en: 'With the fabric open, stitch the side seams, leaving openings for the arms. \n\n**AI Teacher Tip:** Mark a point about 10-12 inches down from the shoulder fold for the armhole opening.', hi: 'कपड़े को खोलकर, साइड सीम को सिलाई करें, बाहों के लिए उद्घाटन छोड़ दें। \n\n**AI टीचर टिप:** आर्महोल खोलने के लिए कंधे के मोड़ से लगभग 10-12 इंच नीचे एक बिंदु चिह्नित करें।' }, imagePrompt: { en: 'A sewing machine stitching a straight line down the side of a kaftan dress. A chalk mark indicates where the stitching should stop to leave an armhole.', hi: '' } },
      { title: { en: 'Finishing', hi: 'फिनिशिंग' }, instructions: { en: 'Finish the neckline with bias tape. Hem the bottom and the arm openings. Add a drawstring casing at the waist if desired. \n\n**AI Teacher Tip:** A decorative stitch on the neckline can add a touch of bohemian flair.', hi: 'बायस टेप के साथ नेकलाइन को फिनिश करें। नीचे और बांह के उद्घाटन को हेम करें। यदि वांछित हो तो कमर पर एक डोरी केसिंग जोड़ें। \n\n**AI टीचर टिप:** नेकलाइन पर एक सजावटी सिलाई बोहेमियन फ्लेयर का स्पर्श जोड़ सकती है।' }, imagePrompt: { en: 'A finished, vibrant kaftan dress hanging with a drawstring cinched at the waist. The neckline has a neat finish, and the overall look is relaxed and stylish.', hi: '' } }
    ]
  },
  {
    title: { en: "Kids' Simple Frock", hi: "बच्चों का सरल फ्रॉक" },
    description: { 
      en: 'A quick and delightful project to sew a basic A-line frock for a little one.',
      hi: 'एक छोटे बच्चे के लिए एक बेसिक ए-लाइन फ्रॉक सिलने के लिए एक त्वरित और आनंददायक प्रोजेक्ट।'
    },
    materials: [
      { en: '1m Cotton Fabric', hi: '1 मीटर सूती कपड़ा' },
      { en: 'Buttons for back opening', hi: 'बैक ओपनिंग के लिए बटन' },
      { en: 'Matching Thread', hi: 'मिलान धागा' },
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Chalk'].map(tool => ({en: tool, hi: tool})),
    duration: '2-3 Hours',
    difficulty: 'Beginner',
    steps: [
      { title: { en: 'Cutting Bodice and Skirt', hi: 'चोली और स्कर्ट काटना' }, instructions: { en: 'Cut the front and back bodice pieces and a rectangular piece for the gathered skirt. \n\n**AI Teacher Tip:** The skirt piece should be at least 1.5 times the width of the bodice bottom for nice gathers.', hi: 'आगे और पीछे की चोली के टुकड़े और गैदर्ड स्कर्ट के लिए एक आयताकार टुकड़ा काटें। \n\n**AI टीचर टिप:** अच्छी गैदरिंग के लिए स्कर्ट का टुकड़ा चोली के निचले हिस्से की चौड़ाई से कम से कम 1.5 गुना होना चाहिए।' }, imagePrompt: { en: 'Cute, playful children\'s cotton fabric with animal prints, with cut pieces for a frock bodice and a large rectangle for the skirt.', hi: '' } },
      { title: { en: 'Assembling Bodice', hi: 'चोली को असेंबल करना' }, instructions: { en: 'Stitch the shoulder seams. Finish the neckline and armholes with bias tape. Create the back button placket. \n\n**AI Teacher Tip:** Use a smaller stitch length for kids\' clothes for better durability through many washes.', hi: 'कंधे की सीम को सिलाई करें। बायस टेप के साथ नेकलाइन और आर्महोल को फिनिश करें। बैक बटन प्लैकेट बनाएं। \n\n**AI टीचर टिप:** कई धुलाई के माध्यम से बेहतर स्थायित्व के लिए बच्चों के कपड़ों के लिए एक छोटी सिलाई लंबाई का उपयोग करें।' }, imagePrompt: { en: 'The small bodice of a child\'s frock being assembled. The neckline is being neatly finished with a contrasting color bias tape.', hi: '' } },
      { title: { en: 'Attaching Skirt', hi: 'स्कर्ट जोड़ना' }, instructions: { en: 'Gather the top edge of the skirt piece and attach it to the bodice. \n\n**AI Teacher Tip:** To gather, sew two parallel lines of long stitches and gently pull the bobbin threads.', hi: 'स्कर्ट के टुकड़े के ऊपरी किनारे को गैदर करें और इसे चोली से संलग्न करें। \n\n**AI टीचर टिप:** गैदर करने के लिए, लंबी सिलाई की दो समानांतर रेखाएं सिलें और धीरे से बॉबिन के धागों को खींचें।' }, imagePrompt: { en: 'A rectangular skirt piece with beautiful, even gathers being pinned to the bottom of the frock bodice.', hi: '' } },
      { title: { en: 'Final Touches', hi: 'अंतिम स्पर्श' }, instructions: { en: 'Stitch the side seams, hem the bottom, and create buttonholes and attach buttons. \n\n**AI Teacher Tip:** A decorative ribbon or bow at the waistline adds a cute touch.', hi: 'साइड सीम को सिलाई करें, नीचे हेम करें, और बटनहोल बनाएं और बटन संलग्न करें। \n\n**AI टीचर टिप:** कमर पर एक सजावटी रिबन या धनुष एक प्यारा स्पर्श जोड़ता है।' }, imagePrompt: { en: 'A finished, adorable kids\' frock with cute buttons on the back and a satin ribbon bow tied at the waist. The dress is displayed on a small hanger.', hi: '' } }
    ]
  },
  {
    title: { en: 'Patiala Salwar', hi: 'पटियाला सलवार' },
    description: { 
      en: 'Learn to stitch a traditional Patiala Salwar, known for its numerous pleats and voluminous look.',
      hi: 'एक पारंपरिक पटियाला सलवार सिलना सीखें, जो अपनी कई प्लेट्स और भारी लुक के लिए जानी जाती है।'
    },
    materials: [
      { en: '4m Cotton or Silk Fabric', hi: '4 मीटर कॉटन या सिल्क फैब्रिक' },
      { en: '1m Fabric for the belt', hi: 'बेल्ट के लिए 1 मीटर फैब्रिक' },
      { en: 'Drawstring (Nada)', hi: 'डोरी (नाडा)' },
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Chalk'].map(tool => ({en: tool, hi: tool})),
    duration: '5-6 Hours',
    difficulty: 'Advanced',
    steps: [
      { title: { en: 'Cutting', hi: 'काटना' }, instructions: { en: 'This involves a specific cutting method to get the maximum number of pleats. Cut the main leg pieces and the bottom cuffs (poncha). \n\n**AI Teacher Tip:** Watching a video on the cutting technique for a Patiala is highly recommended as it\'s not intuitive.', hi: 'इसमें अधिकतम संख्या में प्लेट्स प्राप्त करने के लिए एक विशिष्ट कटिंग विधि शामिल है। मुख्य लेग पीस और बॉटम कफ (पोंचा) काटें। \n\n**AI टीचर टिप:** पटियाला के लिए कटिंग तकनीक पर एक वीडियो देखने की अत्यधिक अनुशंसा की जाती है क्योंकि यह सहज नहीं है।' }, imagePrompt: { en: 'A large piece of fabric marked with the complex, non-intuitive lines required for cutting a traditional Patiala salwar to maximize pleats.', hi: '' } },
      { title: { en: 'Stitching Pleats', hi: 'प्लेट्स सिलना' }, instructions: { en: 'This is the most time-consuming step. Create deep pleats on both leg pieces and attach them to the belt. \n\n**AI Teacher Tip:** The pleats should face the back on the back side and the front on the front side.', hi: 'यह सबसे अधिक समय लेने वाला कदम है। दोनों लेग पीस पर गहरी प्लेट्स बनाएं और उन्हें बेल्ट से संलग्न करें। \n\n**AI टीचर टिप:** प्लेट्स को पीछे की तरफ पीछे की ओर और आगे की तरफ आगे की ओर होना चाहिए।' }, imagePrompt: { en: 'A close-up view of many deep, overlapping pleats being stitched onto the waistband of a Patiala salwar, showing the volume of the garment.', hi: '' } },
      { title: { en: 'Finishing the Salwar', hi: 'सलवार को फिनिश करना' }, instructions: { en: 'Stitch the crotch seam, attach the cuffs (ponchas), and then stitch the final leg seam. Insert the drawstring. \n\n**AI Teacher Tip:** Use stiff interfacing (bukram) in the cuffs to create decorative stitches.', hi: 'क्रॉच सीम को सिलाई करें, कफ (पोंचा) संलग्न करें, और फिर अंतिम लेग सीम को सिलाई करें। डोरी डालें। \n\n**AI टीचर टिप:** सजावटी टांके बनाने के लिए कफ में कड़े इंटरफेसिंग (बुकरम) का उपयोग करें।' }, imagePrompt: { en: 'A detailed shot of the bottom cuff (poncha) of a Patiala salwar, showing intricate decorative stitching made on a stiff interfacing.', hi: '' } }
    ]
  },
  {
    title: { en: "Men's Sherwani", hi: "पुरुषों की शेरवानी" },
    description: { 
      en: 'An advanced project to create a formal, knee-length Sherwani, perfect for weddings and special occasions.',
      hi: 'शादियों और विशेष अवसरों के लिए एकदम सही, एक औपचारिक, घुटने की लंबाई वाली शेरवानी बनाने के लिए एक उन्नत प्रोजेक्ट।'
    },
    materials: [
      { en: '3.5m Brocade or Silk Fabric', hi: '3.5 मीटर ब्रोकेड या सिल्क फैब्रिक' },
      { en: '3.5m Lining Fabric', hi: '3.5 मीटर अस्तर का कपड़ा' },
      { en: 'Fusible Interfacing', hi: 'फ्यूसिबल इंटरफेसिंग' },
      { en: 'Shoulder Pads', hi: 'शोल्डर पैड' },
      { en: 'Decorative Buttons', hi: 'सजावटी बटन' },
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Iron', 'Chalk'].map(tool => ({en: tool, hi: tool})),
    duration: '10-12 Hours',
    difficulty: 'Advanced',
    steps: [
      { title: { en: 'Pattern and Cutting', hi: 'पैटर्न और कटिंग' }, instructions: { en: 'Draft a pattern similar to a long coat. Cut all pieces from main fabric, lining, and interfacing. \n\n**AI Teacher Tip:** Precision is key. A well-drafted pattern is half the battle for a well-fitted Sherwani.', hi: 'एक लंबे कोट के समान एक पैटर्न का ड्राफ्ट तैयार करें। मुख्य कपड़े, अस्तर और इंटरफेसिंग से सभी टुकड़े काटें। \n\n**AI टीचर टिप:** सटीकता महत्वपूर्ण है। एक अच्छी तरह से फिट की गई शेरवानी के लिए एक अच्छी तरह से ड्राफ्ट किया गया पैटर्न आधी लड़ाई है।' }, imagePrompt: { en: 'Luxurious brocade fabric with all the pattern pieces for a Sherwani (front, back, sleeves, collar) meticulously cut and laid out.', hi: '' } },
      { title: { en: 'Constructing the Body', hi: 'बॉडी का निर्माण' }, instructions: { en: 'Construct the outer shell and the lining separately. This involves stitching darts, side seams, and attaching the collar. \n\n**AI Teacher Tip:** Use a tailor\'s ham to press the curved seams like the princess seams and armholes for a professional shape.', hi: 'बाहरी शेल और अस्तर को अलग-अलग बनाएं। इसमें डार्ट्स सिलना, साइड सीम और कॉलर संलग्न करना शामिल है। \n\n**AI टीचर टिप:** एक पेशेवर आकार के लिए प्रिंसेस सीम और आर्महोल जैसी घुमावदार सीमों को दबाने के लिए एक दर्जी के हैम का उपयोग करें।' }, imagePrompt: { en: 'The outer shell of a Sherwani being constructed, with a tailor\'s ham being used to press the curved armhole seams into a perfect shape.', hi: '' } },
      { title: { en: 'Setting the Sleeves', hi: 'आस्तीन सेट करना' }, instructions: { en: 'Set in the sleeves for both the main fabric and the lining. Add shoulder pads between the layers. \n\n**AI Teacher Tip:** The technique of "bagging a lining" is used here to get a clean finish inside and out.', hi: 'मुख्य कपड़े और अस्तर दोनों के लिए आस्तीन में सेट करें। परतों के बीच शोल्डर पैड जोड़ें। \n\n**AI टीचर टिप:** अंदर और बाहर एक साफ फिनिश पाने के लिए यहां "बैगिंग ए लाइनिंग" की तकनीक का उपयोग किया जाता है।' }, imagePrompt: { en: 'A perfectly set-in sleeve on a Sherwani, showing a smooth, pucker-free shoulder. A small shoulder pad is being inserted for structure.', hi: '' } },
      { title: { en: 'Finishing', hi: 'फिनिशिंग' }, instructions: { en: 'Finish the hem and front opening. Create bound buttonholes and attach the decorative buttons. Give it a final, professional press. \n\n**AI Teacher Tip:** Bound buttonholes are a mark of high-quality tailoring and are worth the effort for a garment like this.', hi: 'हेम और फ्रंट ओपनिंग को फिनिश करें। बाउंड बटनहोल बनाएं और सजावटी बटन संलग्न करें। इसे एक अंतिम, पेशेवर प्रेस दें। \n\n**AI टीचर टिप:** बाउंड बटनहोल उच्च-गुणवत्ता वाली सिलाई का एक निशान हैं और इस तरह के परिधान के लिए प्रयास के लायक हैं।' }, imagePrompt: { en: 'A close-up of a hand-finished, elegant bound buttonhole on the front of a silk Sherwani. A row of ornate buttons is shown alongside.', hi: '' } }
    ]
  },
  {
    title: { en: 'Stylish Jumpsuit', hi: 'स्टाइलिश जंपसूट' },
    description: { 
      en: 'Combine a top and trousers into one chic garment. This lesson guides you through creating a stylish jumpsuit.',
      hi: 'एक टॉप और ट्राउजर को एक आकर्षक परिधान में मिलाएं। यह पाठ आपको एक स्टाइलिश जंपसूट बनाने में मार्गदर्शन करता है।'
    },
    materials: [
      { en: '3.5m Fabric (Crepe, Rayon, Linen)', hi: '3.5 मीटर फैब्रिक (क्रेप, रेयॉन, लिनन)' },
      { en: '20-inch Zipper', hi: '20 इंच की ज़िपर' },
      { en: 'Matching Thread', hi: 'मिलान धागा' },
      { en: 'Elastic for waist (optional)', hi: 'कमर के लिए इलास्टिक (वैकल्पिक)' }
    ],
    tools: ['Measuring Tape', 'Scissors', 'Sewing Machine', 'Chalk', 'Iron'].map(tool => ({en: tool, hi: tool})),
    duration: '6-7 Hours',
    difficulty: 'Intermediate',
    steps: [
      { title: { en: 'Cutting Bodice and Pants', hi: 'चोली और पैंट काटना' }, instructions: { en: 'Cut the pattern pieces for the bodice (front and back) and the pants (front and back). \n\n**AI Teacher Tip:** Remember to add length to the bodice pieces at the waistline seam to account for blousing and movement.', hi: 'चोली (आगे और पीछे) और पैंट (आगे और पीछे) के लिए पैटर्न के टुकड़े काटें। \n\n**AI टीचर टिप:** ब्लाउजिंग और मूवमेंट को ध्यान में रखने के लिए कमर की सीम पर चोली के टुकड़ों में लंबाई जोड़ना याद रखें।' }, imagePrompt: { en: 'Pattern pieces for a jumpsuit bodice and trousers cut from a stylish linen fabric, all laid out on a large cutting mat.', hi: '' } },
      { title: { en: 'Constructing the Top', hi: 'टॉप का निर्माण' }, instructions: { en: 'Sew the darts, shoulder seams, and finish the neckline and armholes of the bodice. \n\n**AI Teacher Tip:** Finishing the neckline and armholes with an all-in-one facing gives a very clean, high-end look.', hi: 'डार्ट्स, कंधे की सीम को सिलाई करें, और चोली की नेकलाइन और आर्महोल को फिनिश करें। \n\n**AI टीचर टिप:** एक ऑल-इन-वन फेसिंग के साथ नेकलाइन और आर्महोल को फिनिश करना एक बहुत ही साफ, उच्च-स्तरीय लुक देता है।' }, imagePrompt: { en: 'The completed bodice of a jumpsuit, with a clean-finished neckline and armholes, perhaps using a facing technique.', hi: '' } },
      { title: { en: 'Constructing the Pants', hi: 'पैंट का निर्माण' }, instructions: { en: 'Sew the crotch seams and the inner leg seams of the pants portion. \n\n**AI Teacher Tip:** Press all seams as you sew. This is non-negotiable for a professional-looking garment.', hi: 'पैंट के हिस्से की क्रॉच सीम और भीतरी लेग सीम को सिलाई करें। \n\n**AI टीचर टिप:** जैसे ही आप सिलाई करते हैं, सभी सीमों को प्रेस करें। यह एक पेशेवर दिखने वाले परिधान के लिए गैर-परक्राम्य है।' }, imagePrompt: { en: 'The trousers part of a jumpsuit, fully assembled but not yet attached to the bodice, being pressed with an iron to flatten the seams.', hi: '' } },
      { title: { en: 'Joining and Finishing', hi: 'जोड़ना और फिनिश करना' }, instructions: { en: 'Install the zipper in the back seam. Stitch the bodice to the pants at the waistline. Add an elastic casing if desired. Hem the pants. \n\n**AI Teacher Tip:** Ensure the side seams of the top and pants align perfectly when joining them at the waist.', hi: 'बैक सीम में ज़िपर लगाएं। चोली को कमर पर पैंट से सिलाई करें। यदि वांछित हो तो एक इलास्टिक केसिंग जोड़ें। पैंट को हेम करें। \n\n**AI टीचर टिप:** सुनिश्चित करें कि कमर पर जोड़ते समय टॉप और पैंट की साइड सीम पूरी तरह से संरेखित हों।' }, imagePrompt: { en: 'A concealed zipper being installed into the back of a jumpsuit. The waist seam joining the top and bottom is also visible and neatly stitched.', hi: '' } }
    ]
  }
];