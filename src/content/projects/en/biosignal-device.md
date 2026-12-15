---
title: Nexo — Wireless EMG / ECG / EOG acquisition device
cardTitle: Nexo
summary: Selectable acquisition of three biosignals through a single high-CMRR analog front-end, streamed in real time over BLE.
status: In progress
statusText: Prototype working · PCB in production
statusShort: Prototype working
# TODO: add the project dates (start / expected end), e.g. "2025 – 2027"
context: TÜBİTAK 2209-A supported research project & graduation project — Sakarya University of Applied Sciences
contextTags: [TÜBİTAK 2209-A, Graduation project]
tags: [Biomedical, Analog, Embedded, BLE]
featured: true
lab: true
order: 1
cover:
  label: Nexo enclosure
  src: /projects/biosignal/enclosure.webp
  alt: Nexo enclosure, black with burgundy labels
  fit: contain
problem: Measuring three biosignals — muscle (EMG), heart (ECG) and eye movement (EOG) — normally needs three separate signal chains. That means more cost, more size and more power.
approach: One shared analog front-end that switches between the three signals, then sends the readings over Bluetooth Low Energy (BLE).
chain:
  - { name: Electrodes, role: 3.5 mm jack per channel }
  - { name: CD4051 multiplexer, role: Channel select }
  - { name: AD620 instrumentation amplifier, role: Gain ≈ 100 }
  - { name: High-pass 0.08 Hz, role: Removes the DC offset }
  - { name: Low-pass ≈ 600 Hz, role: Removes high-frequency noise }
  - { name: ESP32, role: '12-bit ADC, 1000 S/s, BLE' }
chainNote: Plus an active right-leg drive (RLD) against 50 Hz mains interference.
chainImage:
  label: Nexo block diagram
  src: /projects/biosignal/nexo-block-diagram.webp
  alt: 'Block diagram of Nexo: electrodes, multiplexer, instrumentation amplifier, filters, ESP32 and BLE'
  fit: contain
resultsTitle: Measured results
results:
  - {
      value: 25.5 dB,
      label: 'ECG SNR (target ≥ 20 dB) — heart rate detected automatically',
      state: pass,
    }
  - { value: 28.7 dB, label: 'EOG SNR — left/right gaze clearly separated', state: pass }
  - {
      value: 9–11 dB,
      label: 'EMG SNR — muscle contractions clearly detected; improvement in progress',
      state: wip,
    }
  - { value: ≈ 92.5 dB, label: 'CMRR, measured (target ≥ 90 dB)', state: pass }
  - { value: 1000 S/s, label: 'BLE streaming with 0% packet loss', state: pass }
  - { value: < 2 ms, label: Channel switching }
resultsNote: 'On-body measurements, breadboard prototype, Dec 2026. Measured on the author, research prototype. Simulation predicted 127–144 dB CMRR at 50 Hz with RLD (datasheet-based model).'
resultsImages:
  - label: 'ECG (Lead I): raw input and filtered signal with automatic R-peak detection'
    src: /projects/biosignal/ekg-recording.webp
    alt: ECG recording with the raw and filtered signal and marked R-peaks
    fit: contain
  - label: 'Horizontal EOG: left/right gaze steps and blinks'
    src: /projects/biosignal/eog-recording.webp
    alt: Horizontal EOG recording showing gaze steps and blinks
    fit: contain
  - label: Real-time gaze direction detected by the software (LEFT / CENTER / RIGHT)
    src: /projects/biosignal/eog-gaze-detection.webp
    alt: Software view of the EOG signal with the detected gaze direction
    fit: contain
  - label: 'Forearm EMG: three contractions and RMS envelope'
    src: /projects/biosignal/emg-recording.webp
    alt: Forearm EMG recording with three contractions and the RMS envelope
    fit: contain
  - label: Channel switching test
    src: /projects/biosignal/channel-switch-test.webp
    alt: Plot of the channel switching test
    fit: contain
  - label: Simulated frequency response (0.08 Hz – ≈600 Hz)
    src: /projects/biosignal/frequency-response.webp
    alt: Simulated frequency response of the front-end from 0.08 Hz to about 600 Hz
    fit: contain
  - label: Simulated common-mode rejection vs. electrode imbalance
    src: /projects/biosignal/cmrr.webp
    alt: Simulated CMRR plotted against electrode imbalance
    fit: contain
whatIDid:
  - Designed and simulated the shared analog front-end (Proteus, Python), then revised the filters after simulation showed signal loss on EOG and EMG.
  - Built and verified the circuit stage by stage on a breadboard, including the active RLD circuit.
  - Recorded ECG, EMG and EOG on the body and measured gain, CMRR, SNR and channel switching.
  - Wrote ESP32 firmware for 1 kHz BLE streaming with packet counting and channel control (BLE, serial or button).
  - Built a desktop app (Python) and a phone web app (Web Bluetooth) with live plots, recording, and automatic heart rate, muscle-contraction and gaze detection.
  - Designed a 2-layer PCB (KiCad, 100 × 100 mm) and a 3D-printed enclosure with a power switch.
workImages:
  - label: Breadboard prototype with RLD, ESP32 and electrodes
    src: /projects/biosignal/breadboard.webp
    alt: Breadboard prototype with the RLD circuit, an ESP32 and electrode cables
    fit: contain
  - label: Nexo desktop app showing a real ECG recording
    src: /projects/biosignal/app-screenshot.webp
    alt: Screenshot of the Nexo desktop app with a live ECG plot
    fit: contain
  - label: Final PCB, top side — sent to production
    src: /projects/biosignal/pcb-top.webp
    alt: Top side of the final Nexo PCB
    fit: contain
  - label: Enclosure lid design
    src: /projects/biosignal/enclosure-top.webp
    alt: Top view of the Nexo enclosure lid
    fit: contain
nextSteps:
  - Assemble and test the PCB inside the enclosure.
  - Improve EMG signal quality (oversampling / extra gain stage).
  - 'Final exhibition and defense: January 2027.'
tools:
  [AD620, CD4051, TL074, ESP32, BLE, KiCad, Proteus, Python (PySide6), Web Bluetooth, 3D printing]
gallery:
  - label: Final PCB, top side — sent to production
    src: /projects/biosignal/pcb-top.webp
    alt: Top side of the final Nexo PCB
    fit: contain
  - label: Nexo enclosure
    src: /projects/biosignal/enclosure.webp
    alt: Nexo enclosure, black with burgundy labels
    fit: contain
  - label: 'Early concept: PCB, top view'
    src: /projects/biosignal/pcb-concept.webp
    alt: Early concept drawing of the PCB
    fit: contain
  - label: 'Early concept: enclosure, electrodes and phone app over BLE'
    src: /projects/biosignal/device-concept.webp
    alt: Early concept drawing of the device enclosure, electrodes and a phone app
    fit: contain
disclaimer: Research/educational prototype — not a medical device.
rights: © 2026 Nawar Witti. All rights reserved. Design files and the full report are available on request.
---
