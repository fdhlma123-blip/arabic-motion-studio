# تقييم محركات الرندر — المرحلة الثانية

**تاريخ الفحص:** 2026-12-10  
**النطاق:** اختيار محرك أساسي لمصنع فيديوهات عربية يعمل عبر GitHub Actions دون خدمات مدفوعة أو مفاتيح API في المسار الافتراضي.

## معايير القرار
1. رندر MP4 قابل للتكرار إطاراً بإطار.
2. مشاهد غنية بصرياً: HTML/SVG/CSS/Canvas ومخططات وواجهات وأيقونات وانتقالات.
3. تشكيل النص العربي واتجاه RTL داخل Chromium مع خطوط محلية.
4. العمل في GitHub Actions على Linux دون محرر تفاعلي أو حساب خدمة.
5. ترخيص واضح دون رسوم لكل رندر أو عتبة تجارية.
6. تثبيت الإصدارات وتدقيق التبعيات والأصول.
7. مهارات Codex وقوالب إنتاج مستقلة عن مزود AI.

## مقارنة المرشحين

| المرشح | ما ثبت | نقاط القوة | المخاطر والقيود | القرار |
|---|---|---|---|---|
| HyperFrames | Apache-2.0؛ HTML/CSS/JS؛ CLI؛ Chromium/Puppeteer؛ FFmpeg؛ رندر محلي | DOM مناسب للنص العربي، SVG والواجهات وCSS/WAAPI، إطار زمني قابل للبحث، وCLI مناسب لـCI | لا يوجد إثبات أن RTL اجتاز اختباراتنا؛ يلزم اختبار التشكيل والقياسات. تدقيق تبعيات CLI وFFmpeg ما زال مطلوباً | المرشح الأساسي لإثبات المفهوم |
| Motion Canvas | MIT للمكتبات الأساسية؛ TypeScript generators؛ رسوم متجهة تفسيرية ومزامنة تعليق صوتي | ممتاز للرسوم التعليمية الدقيقة | مُصدّر FFmpeg الرسمي @motion-canvas/ffmpeg يعلن GPLv3، وهذا يتطلب مراجعة قبل الدمج؛ منظومة محرر/Vite أوسع من حاجتنا الأولية | احتياطي |
| Manim Community | MIT؛ محرك رسوم رياضية/علمية | قوي للرياضيات والرسوم العلمية | أقل مرونة لإعلانات المنتجات والواجهات والتكوينات متعددة الطبقات؛ مسار Python مختلف | أداة متخصصة لاحقاً |
| Remotion | الترخيص الحالي Remotion License وليس ترخيص OSI مفتوح المصدر؛ مجاني للأفراد وبعض الجهات الصغيرة ضمن شروط، مع قيود على مشتقات وخدمات رندر معينة | نظام React ناضج | شروط الترخيص قد لا تناسب تطور المشروع إلى مصنع/خدمة فيديو آلية | غير معتمد |
| Mort1d motion-graphics-skills | مهارة MIT؛ Node وFFmpeg ومتصفح؛ HTML إطاراً بإطار وموشن بلور وصوت مركب | منهجية إخراج قوية: مفهوم وهوية وإيقاع ونقد ذاتي وفحص الإطارات | ليست محركاً عاماً مستقلاً؛ الخطوط المرفقة Montserrat وJetBrains Mono ولا تثبت تغطية العربية | نستفيد من المنهجية فقط |

## قرار المرحلة
اختيار HyperFrames ليكون المرشح الأساسي لاختبار إثبات المفهوم، وليس اعتماداً نهائياً قبل اجتياز بوابات التحقق.

### أسباب الاختيار
- الفيديو صفحة HTML، ما يسمح باستخدام dir=rtl وخصائص CSS وتشكيل المتصفح للنص العربي، دون عكس الحروف يدوياً.
- يدعم HTML وCSS وSVG والوسائط الصوتية والمرئية والحركات القابلة للبحث زمنياً.
- يوثق التشغيل المحلي والرندر عبر Chromium وFFmpeg، ولا يتطلب استخدام HyperFrames Cloud أو AWS Lambda.
- الترخيص المعلن للمحرك Apache-2.0 ولا يفرض رسوماً لكل عملية رندر وفق README الرسمي.

### الإصدار المرشح
- حزمة npm hyperframes: الإصدار 0.10.29؛ أحدث إصدار latest ظهر في npm وقت الفحص.
- يتطلب Node.js 22.19 أو أحدث بحسب صفحة الحزمة.
- لا نثبت main ولا نستخدم 0.10.31 الذي ظهر في ملف CLI على فرع المصدر؛ فهو أحدث من إصدار npm المنشور وقت هذا الفحص.
- يجب حفظ lockfile بعد نجاح التثبيت وإعادة فحص الإصدار قبل أي ترقية.

## منع الخدمات الخارجية
- استخدام CLI والرندر المحلي فقط داخل GitHub Actions.
- يمنع استخدام cloud render أو share أو publish أو أي مسار يتطلب حساب خدمة خارجية.
- يمنع تضمين GSAP من CDN أو أي مكتبة من رابط متغير وقت الرندر.
- تعطيل/تجنب أي مهارة أو Adapter تستدعي HeyGen أو Gemini أو ElevenLabs أو مزوداً مدفوعاً.
- الرسوم الأساسية تُبنى محلياً من HTML/CSS/SVG/Canvas بأصول محلية مرخصة.
- لا API keys ولا أسرار لازمة للمسار الافتراضي.

## بوابات إثبات المفهوم
1. Install gate: تثبيت hyperframes@0.10.29 على Ubuntu وNode 22.19 دون حساب خارجي.
2. Browser gate: تثبيت نسخة Chromium المطابقة وتشغيلها في GitHub Actions.
3. Arabic gate: إخراج صفحة تجريبية تحوي العربية المتصلة والتشكيل وعلامات الترقيم وأرقاماً عربية/لاتينية ونصاً مختلطاً؛ والتحقق من RTL.
4. Motion gate: مشهد SVG/HTML متحرك ومؤشر ينقر عنصراً وتغير مرئي متزامن مع خط الزمن.
5. Media gate: رندر MP4 فعلي يحوي فيديو وصوتاً تجريبياً أو تعليقاً صوتياً محلياً.
6. Reproducibility gate: تكرار الرندر بالإصدار نفسه ومقارنة إطارات مختارة.
7. Performance gate: قياس زمن رندر عينة 10 ثوانٍ بدقة 1080p/30fps على GitHub-hosted runner وتسجيل الذاكرة والزمن.
8. License gate: قائمة تراخيص لتبعيات الإصدار المثبت، وفحص FFmpeg والخطوط والأيقونات كلٌ على حدة.

لا يعتبر المحرك معتمداً للإنتاج حتى تنجح البوابات 1–7، وتُراجع البوابة 8 قبل توزيع المشروع أو أصوله.

## المصادر الأولية
- HyperFrames: https://github.com/heygen-com/hyperframes
- HyperFrames README: https://github.com/heygen-com/hyperframes/blob/main/README.md
- HyperFrames engine README: https://github.com/heygen-com/hyperframes/blob/main/packages/engine/README.md
- HyperFrames npm: https://www.npmjs.com/package/hyperframes
- Motion Canvas: https://github.com/motion-canvas/motion-canvas
- Motion Canvas FFmpeg exporter: https://github.com/motion-canvas/motion-canvas/tree/main/packages/ffmpeg
- Manim Community: https://github.com/ManimCommunity/manim
- Remotion license: https://github.com/remotion-dev/remotion/blob/main/LICENSE.md
- Remotion terms: https://www.remotion.dev/docs/terms
- Mort1d motion skill: https://github.com/Mort1d/motion-graphics-skills
- Noto Arabic upstream: https://github.com/notofonts/arabic

## حدود التقرير
هذا تقييم للمصادر الرسمية وملفات manifests وLICENSE التي تمت قراءتها، وليس تدقيقاً قانونياً كاملاً لكل تبعية انتقالية أو ملف وسائط. لم يُنفذ رندر عربي فعلي بعد؛ لذلك لا ندعي أن دعم RTL قد تم إثباته.
