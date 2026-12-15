---
title: Nexo — جهاز لاسلكي لقياس إشارات EMG / EKG / EOG
cardTitle: Nexo
summary: قياس انتقائي لثلاث إشارات حيوية عبر واجهة تماثلية أمامية واحدة عالية CMRR، مع بثّ لحظي عبر BLE.
status: In progress
statusText: النموذج الأولي يعمل · اللوحة PCB قيد التصنيع
statusShort: النموذج الأولي يعمل
# TODO: أضف تواريخ المشروع (البداية / النهاية المتوقعة)
context: مشروع بحثي مدعوم من TÜBİTAK 2209-A ومشروع تخرّج — جامعة سكاريا للعلوم التطبيقية
contextTags:
  - TÜBİTAK 2209-A
  - مشروع تخرّج
tags:
  - حيوي طبي
  - تماثلي
  - أنظمة مدمجة
  - BLE
featured: true
lab: true
order: 1
cover:
  label: علبة جهاز Nexo
  src: /projects/biosignal/enclosure.webp
  alt: علبة جهاز Nexo، سوداء بكتابات خمرية
  fit: contain
problem: قياس ثلاث إشارات حيوية — العضلات (EMG) والقلب (EKG) وحركة العين (EOG) — يحتاج عادةً ثلاث سلاسل إشارة منفصلة، أي تكلفة وحجماً واستهلاك طاقة أكبر.
approach: واجهة تماثلية أمامية واحدة مشتركة تبدّل بين الإشارات الثلاث، ثم تُرسل القراءات عبر Bluetooth Low Energy (BLE).
chain:
  - name: الأقطاب الكهربائية
    role: مقبس 3.5 mm لكل قناة
  - name: المبدّل CD4051
    role: اختيار القناة
  - name: مضخّم الأجهزة AD620
    role: تضخيم ≈ 100
  - name: مرشّح تمرير عالٍ 0.08 Hz
    role: يزيل الإزاحة المستمرة (DC)
  - name: مرشّح تمرير منخفض ≈ 600 Hz
    role: يزيل الضجيج عالي التردد
  - name: ESP32
    role: ADC بدقة 12 بت، 1000 S/s، BLE
chainNote: بالإضافة إلى دارة قيادة الساق اليمنى (RLD) الفعّالة ضد تداخل الشبكة الكهربائية 50 Hz.
chainImage:
  label: المخطط الصندوقي لجهاز Nexo
  src: /projects/biosignal/nexo-block-diagram.webp
  alt: 'المخطط الصندوقي لجهاز Nexo: الأقطاب، المبدّل، مضخّم الأجهزة، المرشّحات، ESP32 وBLE'
  fit: contain
resultsTitle: النتائج المقاسة
results:
  - value: 25.5 dB
    label: 'SNR لإشارة EKG (الهدف ≥ 20 dB) — كشف تلقائي لمعدّل ضربات القلب'
    state: pass
  - value: 28.7 dB
    label: 'SNR لإشارة EOG — النظر يميناً ويساراً منفصل بوضوح'
    state: pass
  - value: 9–11 dB
    label: 'SNR لإشارة EMG — تقلّصات العضلات تُكشف بوضوح؛ التحسين جارٍ'
    state: wip
  - value: ≈ 92.5 dB
    label: 'CMRR مقاس (الهدف ≥ 90 dB)'
    state: pass
  - value: 1000 S/s
    label: بثّ عبر BLE بفقدان حِزم 0%
    state: pass
  - value: < 2 ms
    label: زمن التبديل بين القنوات
resultsNote: 'قياسات على الجسم، نموذج أولي على لوحة تجارب، كانون الأول 2026. قيست على صاحب المشروع نفسه؛ نموذج بحثي. توقّعت المحاكاة CMRR بين 127 و144 dB عند 50 Hz مع RLD (نموذج مبني على أوراق البيانات).'
resultsImages:
  - label: 'EKG (الاشتقاق I): الإشارة الخام والإشارة المرشّحة مع كشف تلقائي لقمم R'
    src: /projects/biosignal/ekg-recording.webp
    alt: تسجيل EKG يظهر الإشارة الخام والمرشّحة وقمم R المحدّدة
    fit: contain
  - label: 'EOG أفقي: خطوات النظر يميناً ويساراً والرمش'
    src: /projects/biosignal/eog-recording.webp
    alt: تسجيل EOG أفقي يظهر خطوات النظر والرمش
    fit: contain
  - label: اتجاه النظر يكشفه البرنامج لحظياً (يسار / وسط / يمين)
    src: /projects/biosignal/eog-gaze-detection.webp
    alt: واجهة البرنامج تعرض إشارة EOG واتجاه النظر المكتشف
    fit: contain
  - label: 'EMG للساعد: ثلاثة تقلّصات مع غلاف RMS'
    src: /projects/biosignal/emg-recording.webp
    alt: تسجيل EMG للساعد يظهر ثلاثة تقلّصات وغلاف RMS
    fit: contain
  - label: اختبار التبديل بين القنوات
    src: /projects/biosignal/channel-switch-test.webp
    alt: منحنى اختبار التبديل بين القنوات
    fit: contain
  - label: الاستجابة الترددية بالمحاكاة (0.08 Hz – ≈600 Hz)
    src: /projects/biosignal/frequency-response.webp
    alt: الاستجابة الترددية للواجهة الأمامية بالمحاكاة من 0.08 Hz حتى نحو 600 Hz
    fit: contain
  - label: كبت النمط المشترك بالمحاكاة مقابل عدم توازن الأقطاب
    src: /projects/biosignal/cmrr.webp
    alt: منحنى CMRR بالمحاكاة مقابل عدم توازن الأقطاب
    fit: contain
whatIDid:
  - صمّمت الواجهة التماثلية الأمامية المشتركة وحاكيتها (Proteus وPython)، ثم عدّلت المرشّحات بعد أن أظهرت المحاكاة فقداناً في إشارتي EOG وEMG.
  - بنيت الدارة على لوحة تجارب وتحقّقت منها مرحلةً مرحلة، بما فيها دارة RLD الفعّالة.
  - سجّلت إشارات EKG وEMG وEOG على الجسم، وقست الكسب وCMRR وSNR وزمن التبديل بين القنوات.
  - كتبت برمجيات ESP32 لبثّ 1 kHz عبر BLE مع عدّ الحِزم والتحكم بالقناة (عبر BLE أو المنفذ التسلسلي أو زر).
  - طوّرت تطبيقاً مكتبياً (Python) وتطبيق ويب للهاتف (Web Bluetooth) فيهما رسوم حيّة وتسجيل وكشف تلقائي لمعدّل القلب وتقلّص العضلات واتجاه النظر.
  - صمّمت لوحة PCB من طبقتين (KiCad، ‎100 × 100 mm) وعلبة مطبوعة ثلاثياً مع مفتاح تشغيل.
workImages:
  - label: النموذج الأولي على لوحة التجارب مع RLD وESP32 والأقطاب
    src: /projects/biosignal/breadboard.webp
    alt: النموذج الأولي على لوحة التجارب مع دارة RLD ووحدة ESP32 وكابلات الأقطاب
    fit: contain
  - label: تطبيق Nexo المكتبي يعرض تسجيل EKG حقيقياً
    src: /projects/biosignal/app-screenshot.webp
    alt: لقطة شاشة لتطبيق Nexo المكتبي مع رسم EKG حيّ
    fit: contain
  - label: لوحة PCB النهائية، الوجه العلوي — أُرسلت للتصنيع
    src: /projects/biosignal/pcb-top.webp
    alt: الوجه العلوي للوحة Nexo النهائية
    fit: contain
  - label: تصميم غطاء العلبة
    src: /projects/biosignal/enclosure-top.webp
    alt: منظر علوي لغطاء علبة Nexo
    fit: contain
nextSteps:
  - تجميع لوحة PCB واختبارها داخل العلبة.
  - تحسين جودة إشارة EMG (أخذ عيّنات زائد / مرحلة تضخيم إضافية).
  - 'المعرض النهائي والمناقشة: كانون الثاني 2027.'
tools:
  [
    AD620,
    CD4051,
    TL074,
    ESP32,
    BLE,
    KiCad,
    Proteus,
    Python (PySide6),
    Web Bluetooth,
    طباعة ثلاثية الأبعاد,
  ]
gallery:
  - label: لوحة PCB النهائية، الوجه العلوي — أُرسلت للتصنيع
    src: /projects/biosignal/pcb-top.webp
    alt: الوجه العلوي للوحة Nexo النهائية
    fit: contain
  - label: علبة جهاز Nexo
    src: /projects/biosignal/enclosure.webp
    alt: علبة جهاز Nexo، سوداء بكتابات خمرية
    fit: contain
  - label: 'تصوّر مبدئي: لوحة PCB، منظر علوي'
    src: /projects/biosignal/pcb-concept.webp
    alt: رسم تصوّري مبدئي للوحة PCB
    fit: contain
  - label: 'تصوّر مبدئي: العلبة والأقطاب وتطبيق الهاتف عبر BLE'
    src: /projects/biosignal/device-concept.webp
    alt: رسم تصوّري مبدئي لعلبة الجهاز والأقطاب وتطبيق الهاتف
    fit: contain
disclaimer: نموذج أولي للبحث والتعليم — ليس جهازاً طبياً.
rights: © 2026 نوار وتي. جميع الحقوق محفوظة. ملفات التصميم والتقرير الكامل متاحة عند الطلب.
---
