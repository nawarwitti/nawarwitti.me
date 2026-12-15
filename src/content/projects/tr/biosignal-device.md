---
title: Nexo — Kablosuz EMG / EKG / EOG ölçüm cihazı
cardTitle: Nexo
summary: Yüksek CMRR'li tek bir analog ön uç ile üç biyosinyalin seçmeli ölçümü ve BLE üzerinden gerçek zamanlı aktarımı.
status: In progress
statusText: Prototip çalışıyor · PCB üretimde
statusShort: Prototip çalışıyor
# TODO: proje tarihlerini ekle (başlangıç / beklenen bitiş), ör. "2025 – 2027"
context: TÜBİTAK 2209-A destekli araştırma projesi ve bitirme projesi — Sakarya Uygulamalı Bilimler Üniversitesi
contextTags: [TÜBİTAK 2209-A, Bitirme projesi]
tags: [Biyomedikal, Analog, Gömülü, BLE]
featured: true
lab: true
order: 1
cover:
  label: Nexo kutusu
  src: /projects/biosignal/enclosure.webp
  alt: Nexo kutusu, bordo yazılı siyah
  fit: contain
problem: Üç biyosinyali — kas (EMG), kalp (EKG) ve göz hareketi (EOG) — ölçmek normalde üç ayrı sinyal zinciri gerektirir. Bu da daha fazla maliyet, boyut ve güç demektir.
approach: Üç sinyal arasında geçiş yapan tek bir ortak analog ön uç; ölçümler ardından Bluetooth Low Energy (BLE) ile gönderilir.
chain:
  - { name: Elektrotlar, role: Kanal başına 3, 5 mm jak }
  - { name: CD4051 çoklayıcı, role: Kanal seçimi }
  - { name: AD620 enstrümantasyon yükselteci, role: Kazanç ≈ 100 }
  - { name: 'Yüksek geçiren 0,08 Hz', role: DC ofseti giderir }
  - { name: Alçak geçiren ≈ 600 Hz, role: Yüksek frekanslı gürültüyü giderir }
  - { name: ESP32, role: '12 bit ADC, 1000 S/s, BLE' }
chainNote: Ayrıca 50 Hz şebeke girişimine karşı aktif sağ bacak sürücü (RLD).
chainImage:
  label: Nexo blok diyagramı
  src: /projects/biosignal/nexo-block-diagram.webp
  alt: 'Nexo blok diyagramı: elektrotlar, çoklayıcı, enstrümantasyon yükselteci, filtreler, ESP32 ve BLE'
  fit: contain
resultsTitle: Ölçülen sonuçlar
results:
  - {
      value: '25,5 dB',
      label: 'EKG SNR (hedef ≥ 20 dB) — kalp hızı otomatik algılanıyor',
      state: pass,
    }
  - { value: '28,7 dB', label: 'EOG SNR — sol/sağ bakış net ayrışıyor', state: pass }
  - {
      value: 9–11 dB,
      label: 'EMG SNR — kas kasılmaları net algılanıyor; iyileştirme sürüyor',
      state: wip,
    }
  - { value: '≈ 92,5 dB', label: 'CMRR, ölçülen (hedef ≥ 90 dB)', state: pass }
  - { value: 1000 S/s, label: '%0 paket kaybıyla BLE aktarımı', state: pass }
  - { value: < 2 ms, label: Kanal geçişi }
resultsNote: "Vücut üzerinde ölçümler, breadboard prototipi, Aralık 2026. Yazarın kendisi üzerinde ölçülmüştür; araştırma prototipidir. Simülasyon, RLD ile 50 Hz'de 127–144 dB CMRR öngörmüştü (veri sayfası tabanlı model)."
resultsImages:
  - label: 'EKG (Derivasyon I): ham giriş ve otomatik R tepe algılamalı filtrelenmiş sinyal'
    src: /projects/biosignal/ekg-recording.webp
    alt: Ham ve filtrelenmiş sinyali ve işaretli R tepeleriyle EKG kaydı
    fit: contain
  - label: 'Yatay EOG: sol/sağ bakış adımları ve göz kırpmalar'
    src: /projects/biosignal/eog-recording.webp
    alt: Bakış adımlarını ve göz kırpmaları gösteren yatay EOG kaydı
    fit: contain
  - label: Yazılımın gerçek zamanlı algıladığı bakış yönü (SOL / ORTA / SAĞ)
    src: /projects/biosignal/eog-gaze-detection.webp
    alt: Algılanan bakış yönüyle EOG sinyalinin yazılım görünümü
    fit: contain
  - label: 'Ön kol EMG: üç kasılma ve RMS zarfı'
    src: /projects/biosignal/emg-recording.webp
    alt: Üç kasılma ve RMS zarfıyla ön kol EMG kaydı
    fit: contain
  - label: Kanal geçiş testi
    src: /projects/biosignal/channel-switch-test.webp
    alt: Kanal geçiş testinin grafiği
    fit: contain
  - label: 'Simüle edilen frekans yanıtı (0,08 Hz – ≈600 Hz)'
    src: /projects/biosignal/frequency-response.webp
    alt: Ön ucun 0,08 Hz'den yaklaşık 600 Hz'e simüle edilen frekans yanıtı
    fit: contain
  - label: Elektrot dengesizliğine göre simüle edilen ortak mod bastırma
    src: /projects/biosignal/cmrr.webp
    alt: Elektrot dengesizliğine göre simüle edilen CMRR grafiği
    fit: contain
whatIDid:
  - Ortak analog ön ucu tasarlayıp simüle ettim (Proteus, Python); simülasyon EOG ve EMG'de sinyal kaybı gösterince filtreleri revize ettim.
  - Aktif RLD devresi dahil devreyi breadboard üzerinde kat kat kurup doğruladım.
  - Vücut üzerinde EKG, EMG ve EOG kaydettim; kazanç, CMRR, SNR ve kanal geçişini ölçtüm.
  - Paket sayımı ve kanal kontrolü (BLE, seri port veya buton) ile 1 kHz BLE aktarımı için ESP32 yazılımını yazdım.
  - Canlı grafik, kayıt ve otomatik kalp hızı, kas kasılması ve bakış algılama özellikli bir masaüstü uygulaması (Python) ve telefon web uygulaması (Web Bluetooth) geliştirdim.
  - 2 katmanlı bir PCB (KiCad, 100 × 100 mm) ve güç anahtarlı 3D baskı bir kutu tasarladım.
workImages:
  - label: RLD, ESP32 ve elektrotlarla breadboard prototipi
    src: /projects/biosignal/breadboard.webp
    alt: RLD devresi, ESP32 ve elektrot kablolarıyla breadboard prototipi
    fit: contain
  - label: Gerçek bir EKG kaydını gösteren Nexo masaüstü uygulaması
    src: /projects/biosignal/app-screenshot.webp
    alt: Canlı EKG grafiğiyle Nexo masaüstü uygulamasının ekran görüntüsü
    fit: contain
  - label: Nihai PCB, üst yüz — üretime gönderildi
    src: /projects/biosignal/pcb-top.webp
    alt: Nihai Nexo PCB'sinin üst yüzü
    fit: contain
  - label: Kutu kapağı tasarımı
    src: /projects/biosignal/enclosure-top.webp
    alt: Nexo kutu kapağının üstten görünümü
    fit: contain
nextSteps:
  - PCB'nin kutu içinde montajı ve testi.
  - EMG sinyal kalitesinin iyileştirilmesi (aşırı örnekleme / ek kazanç katı).
  - 'Final sergisi ve savunma: Ocak 2027.'
tools: [AD620, CD4051, TL074, ESP32, BLE, KiCad, Proteus, Python (PySide6), Web Bluetooth, 3D baskı]
gallery:
  - label: Nihai PCB, üst yüz — üretime gönderildi
    src: /projects/biosignal/pcb-top.webp
    alt: Nihai Nexo PCB'sinin üst yüzü
    fit: contain
  - label: Nexo kutusu
    src: /projects/biosignal/enclosure.webp
    alt: Nexo kutusu, bordo yazılı siyah
    fit: contain
  - label: 'İlk konsept: PCB, üstten görünüm'
    src: /projects/biosignal/pcb-concept.webp
    alt: PCB'nin ilk konsept çizimi
    fit: contain
  - label: 'İlk konsept: kutu, elektrotlar ve BLE ile mobil uygulama'
    src: /projects/biosignal/device-concept.webp
    alt: Cihaz kutusu, elektrotlar ve mobil uygulamanın ilk konsept çizimi
    fit: contain
disclaimer: Araştırma/eğitim amaçlı prototip — tıbbi cihaz değildir.
rights: © 2026 Nawar Witti. Tüm hakları saklıdır. Tasarım dosyaları ve tam rapor talep üzerine paylaşılabilir.
---
