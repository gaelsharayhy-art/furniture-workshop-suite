/**
 * ============================================================
 *  رسومات أغلفة المقالات (SVG)
 * ============================================================
 *  رسمات بسيطة بالخط الذهبي على خلفية شفافة — بدل صور خارجية،
 *  عشان المجلة تشتغل على GitHub Pages من غير أي ملفات كبيرة.
 *
 *  كل دالة بترجّع كود SVG جاهز للحقن في الصفحة.
 */

const COVERS = {
  /** كنبة — مقال الأثاث متعدد الاستخدامات */
  sofa: `
    <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M34 96V64a14 14 0 0114-14h100a14 14 0 0114 14v32" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="24" y="86" width="152" height="30" rx="10" stroke="currentColor" stroke-width="2.2"/>
      <path d="M52 86V70h96v16" stroke="currentColor" stroke-width="1.6"/>
      <path d="M70 70V56h60v14" stroke="currentColor" stroke-width="1.6" opacity=".55"/>
      <path d="M44 116v10M156 116v10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M186 70c14 0 24 10 24 24v20h-24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M196 92v22" stroke="currentColor" stroke-width="1.4" opacity=".5"/>
      <circle cx="200" cy="46" r="9" stroke="currentColor" stroke-width="1.6" opacity=".6"/>
    </svg>`,

  /** كرسي بذراعين — مقال التنجيد */
  armchair: `
    <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M78 84V54a12 12 0 0112-12h60a12 12 0 0112 12v30" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M64 84h112a14 14 0 0114 14v14H50V98a14 14 0 0114-14z" stroke="currentColor" stroke-width="2.2"/>
      <path d="M78 84h84" stroke="currentColor" stroke-width="1.4" opacity=".5"/>
      <path d="M70 112v14M170 112v14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M92 60h56" stroke="currentColor" stroke-width="1.4" opacity=".45"/>
      <path d="M92 72h56" stroke="currentColor" stroke-width="1.4" opacity=".3"/>
      <path d="M46 96c-8 4-12 12-12 22h16" stroke="currentColor" stroke-width="1.8" opacity=".6"/>
    </svg>`,

  /** ستائر — مقال الستائر */
  curtains: `
    <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 30h180" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="30" cy="30" r="3.4" fill="currentColor"/>
      <circle cx="210" cy="30" r="3.4" fill="currentColor"/>
      <path d="M56 34c0 34 8 52 4 76 10-6 14-26 16-46 2 26 8 40 16 46-4-26 4-44 4-76" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M116 34c0 34 8 52 4 76 10-6 14-26 16-46 2 26 8 40 16 46-4-26 4-44 4-76" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M44 118h140" stroke="currentColor" stroke-width="1.6" opacity=".45"/>
      <path d="M30 118h12M198 118h12" stroke="currentColor" stroke-width="1.6" opacity=".25"/>
    </svg>`,

  /** لوحة ألوان — مقال الديكور */
  palette: `
    <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="86" cy="62" r="30" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="118" cy="78" r="30" stroke="currentColor" stroke-width="2.2" opacity=".8"/>
      <circle cx="94" cy="98" r="22" stroke="currentColor" stroke-width="2.2" opacity=".55"/>
      <path d="M152 44h60M152 58h44M152 72h52" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <rect x="152" y="90" width="16" height="16" rx="4" stroke="currentColor" stroke-width="1.8"/>
      <rect x="174" y="90" width="16" height="16" rx="4" stroke="currentColor" stroke-width="1.8" opacity=".7"/>
      <rect x="196" y="90" width="16" height="16" rx="4" stroke="currentColor" stroke-width="1.8" opacity=".45"/>
      <path d="M40 118c22 8 46 10 70 4" stroke="currentColor" stroke-width="1.4" opacity=".35"/>
    </svg>`,

  /** شريط قياس — مقال النصائح */
  measure: `
    <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="56" width="160" height="30" rx="8" stroke="currentColor" stroke-width="2.2"/>
      <path d="M34 86c0 12 8 20 18 20h124c10 0 18-8 18-20" stroke="currentColor" stroke-width="1.6" opacity=".35"/>
      <path d="M54 56v14M74 56v10M94 56v14M114 56v10M134 56v14M154 56v10M174 56v14" stroke="currentColor" stroke-width="1.8"/>
      <path d="M204 62c14 4 22 14 22 26" stroke="currentColor" stroke-width="1.6" opacity=".4"/>
      <circle cx="204" cy="48" r="12" stroke="currentColor" stroke-width="2"/>
      <path d="M196 48h16M204 40v16" stroke="currentColor" stroke-width="1.4" opacity=".6"/>
    </svg>`,

  /** خشب — مقال الخشب */
  wood: `
    <svg viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="44" width="150" height="60" rx="6" stroke="currentColor" stroke-width="2.2"/>
      <path d="M40 60h150M40 76h150M40 92h150" stroke="currentColor" stroke-width="1.2" opacity=".28"/>
      <path d="M66 44c8 20 6 40 0 60M104 44c10 18 12 40 4 60M150 44c6 22 4 40-2 60" stroke="currentColor" stroke-width="1.6" opacity=".55"/>
      <ellipse cx="122" cy="74" rx="14" ry="9" stroke="currentColor" stroke-width="1.6" opacity=".7"/>
      <ellipse cx="122" cy="74" rx="6" ry="4" stroke="currentColor" stroke-width="1.4" opacity=".45"/>
      <path d="M52 118h130" stroke="currentColor" stroke-width="1.4" opacity=".3"/>
    </svg>`
};
