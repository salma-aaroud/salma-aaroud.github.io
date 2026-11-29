// Translations for strings that exist only in the React site (not on Salma's main-branch page).
// Kept apart from her own dictionaries (*.json) so she can review or replace them.
type L = 'it' | 'fr' | 'es' | 'ar' | 'zh' | 'ko';

const E: Record<string, Record<L, string>> = {
  'Measured, not claimed': { it: 'Misurato, non dichiarato', fr: 'Mesuré, pas affirmé', es: 'Medido, no afirmado', ar: 'مُقاس، لا مُدّعى', zh: '是测量，不是宣称', ko: '주장이 아닌 측정' },
  'The proof, in six numbers.': { it: 'Le prove, in sei numeri.', fr: 'La preuve, en six chiffres.', es: 'La prueba, en seis cifras.', ar: 'الدليل في ستة أرقام.', zh: '六个数字，就是证据。', ko: '여섯 개의 숫자로 보는 증거.' },
  THRUST: { it: 'SPINTA', fr: 'POUSSÉE', es: 'EMPUJE', ar: 'الدفع', zh: '推力', ko: '추력' },
  'Thrust is relative to P<sub>t</sub>/P<sub>a</sub> 2.6 (fixed throat, ideal).': {
    it: 'La spinta è relativa a P<sub>t</sub>/P<sub>a</sub> 2,6 (gola fissa, caso ideale).',
    fr: 'La poussée est relative à P<sub>t</sub>/P<sub>a</sub> 2,6 (col fixe, cas idéal).',
    es: 'El empuje es relativo a P<sub>t</sub>/P<sub>a</sub> 2,6 (garganta fija, caso ideal).',
    ar: 'الدفع نسبي إلى P<sub>t</sub>/P<sub>a</sub> = 2.6 (حلق ثابت، حالة مثالية).',
    zh: '推力以 P<sub>t</sub>/P<sub>a</sub> = 2.6 为基准（喉部固定，理想情况）。',
    ko: '추력은 P<sub>t</sub>/P<sub>a</sub> 2.6 기준 상대값입니다(목 고정, 이상 조건).',
  },
  expansion: { it: 'espansione', fr: 'détente', es: 'expansión', ar: 'تمدد', zh: '膨胀', ko: '팽창' },
  compression: { it: 'compressione', fr: 'compression', es: 'compresión', ar: 'انضغاط', zh: '压缩', ko: '압축' },
  'jet boundary': { it: 'bordo del getto', fr: 'frontière du jet', es: 'límite del chorro', ar: 'حدود النفث', zh: '射流边界', ko: '제트 경계' },
  'Drag to scrub': { it: 'Trascina per scorrere', fr: 'Faites glisser pour parcourir', es: 'Arrastra para recorrer', ar: 'اسحب للتنقل', zh: '拖动以浏览', ko: '드래그하여 탐색' },
  Team: { it: 'Team', fr: 'Équipe', es: 'Equipo', ar: 'الفريق', zh: '团队', ko: '팀' },
  Mesh: { it: 'Mesh', fr: 'Maillage', es: 'Malla', ar: 'الشبكة', zh: '网格', ko: '격자' },
  'Surface pressure coefficient, RANS': { it: 'Coefficiente di pressione superficiale, RANS', fr: 'Coefficient de pression en surface, RANS', es: 'Coeficiente de presión superficial, RANS', ar: 'معامل الضغط على السطح، RANS', zh: '表面压力系数，RANS', ko: '표면 압력 계수, RANS' },
  'Wake vortex structures': { it: 'Strutture vorticose nella scia', fr: 'Structures tourbillonnaires du sillage', es: 'Estructuras vorticosas de la estela', ar: 'البنى الدوامية في الأثر', zh: '尾流涡结构', ko: '후류 와류 구조' },
  'The 16 cm model on the PoliMi force balance': { it: 'Il modello da 16 cm sulla bilancia del PoliMi', fr: 'Le modèle de 16 cm sur la balance du PoliMi', es: 'El modelo de 16 cm en la balanza del PoliMi', ar: 'النموذج بطول 16 سم على ميزان القوى في PoliMi', zh: '16 厘米模型安装在 PoliMi 测力天平上', ko: 'PoliMi 힘 저울 위의 16 cm 모형' },
  'Mach number, DRS open': { it: 'Numero di Mach, DRS aperto', fr: 'Nombre de Mach, DRS ouvert', es: 'Número de Mach, DRS abierto', ar: 'عدد ماخ، DRS مفتوح', zh: '马赫数，DRS 打开', ko: '마하수, DRS 열림' },
  'Sliding mesh: the flap zone rotates about its hinge': { it: 'Mesh scorrevole: la zona del flap ruota attorno alla cerniera', fr: 'Maillage glissant : la zone du volet tourne autour de sa charnière', es: 'Malla deslizante: la zona del flap gira sobre su bisagra', ar: 'شبكة منزلقة: منطقة الجنيح تدور حول مفصلها', zh: '滑移网格：襟翼区域绕铰链旋转', ko: '슬라이딩 격자: 플랩 영역이 힌지를 중심으로 회전' },
  'Your thesis or data': { it: 'La tua tesi o i dati', fr: 'Votre thèse ou vos données', es: 'Tu tesis o los datos', ar: 'أطروحتك أو البيانات', zh: '你的论文或数据', ko: '논문 또는 데이터' },
  "Hello Salma,\nI'm [name] from [company]. I'd like to read your thesis on underexpanded non-ideal jets. Could you send it, or walk me through it?\nBest regards,": {
    it: 'Gentile Salma,\nsono [nome] di [azienda]. Vorrei leggere la sua tesi sui getti sottoespansi non ideali. Potrebbe inviarmela, o illustrarmela?\nCordiali saluti,',
    fr: "Bonjour Salma,\nJe suis [nom], de [entreprise]. J'aimerais lire votre thèse sur les jets sous-détendus non idéaux. Pourriez-vous me l'envoyer, ou me la présenter ?\nCordialement,",
    es: 'Hola Salma:\nSoy [nombre], de [empresa]. Me gustaría leer tu tesis sobre chorros subexpandidos no ideales. ¿Podrías enviármela o explicármela?\nUn saludo,',
    ar: 'مرحبًا سلمى،\nأنا [الاسم] من [الشركة]. أود قراءة أطروحتك حول النفاثات غير المثالية دون التمدد الكامل. هل يمكنك إرسالها أو شرحها لي؟\nمع أطيب التحيات،',
    zh: 'Salma 您好：\n我是 [公司] 的 [姓名]。我想阅读您关于非理想欠膨胀射流的论文，能否发给我，或为我讲解一下？\n此致敬礼',
    ko: 'Salma 님, 안녕하세요.\n[회사]의 [이름]입니다. 비이상 부족팽창 제트에 관한 논문을 읽어 보고 싶습니다. 보내 주시거나 설명해 주실 수 있을까요?\n감사합니다.',
  },
};

export const EXTRA = (lang: L) => Object.fromEntries(Object.entries(E).map(([k, v]) => [k, v[lang]]));
