const retiredToolIds = Object.freeze([
    'average-calculator', 'percentage-change-calculator', 'ratio-calculator',
    'gcd-calculator', 'lcm-calculator', 'fraction-simplifier', 'prime-number-checker',
    'factorial-calculator', 'exponent-calculator', 'nth-root-calculator', 'median-calculator',
    'mode-calculator', 'statistical-range-calculator', 'circle-calculator',
    'triangle-area-calculator', 'rectangle-calculator', 'sphere-calculator',
    'cylinder-calculator', 'cone-calculator', 'cube-calculator', 'trapezoid-area-calculator',
    'parallelogram-area-calculator', 'ellipse-area-calculator', 'rhombus-area-calculator',
    'distance-between-points-calculator', 'midpoint-calculator', 'slope-calculator',
    'polygon-interior-angle-sum-calculator', 'polygon-diagonal-count-calculator',
    'force-calculator', 'kinetic-energy-calculator', 'potential-energy-calculator',
    'density-calculator', 'physics-pressure-calculator', 'momentum-calculator',
    'gravitational-potential-energy-calculator', 'mechanical-work-calculator',
    'pressure-from-force-calculator', 'mass-volume-density-calculator', 'wave-speed-calculator',
    'heat-energy-calculator', 'mass-energy-equivalence-calculator', 'hookes-law-calculator',
    'simple-interest-calculator', 'commission-calculator',
    'markup-calculator', 'body-surface-area-calculator',
    'ponderal-index-calculator', 'adjusted-body-weight-calculator',
    'healthy-weight-range-calculator', 'steps-to-distance-calculator',
    'steps-to-calories-calculator', 'leap-year-calculator', 'day-of-week-calculator',
    'days-in-month-calculator', 'calendar-quarter-calculator', 'anniversary-calculator',
    'video-file-size-calculator', 'video-bitrate-calculator', 'video-watch-time-calculator',
    'average-view-duration-calculator', 'video-audience-retention-calculator',
    'subscriber-growth-rate-calculator', 'video-sponsorship-cpm-calculator',
    'video-aspect-ratio-calculator', 'video-resolution-scale-calculator',
    'live-stream-bandwidth-calculator', 'compressed-audio-file-size-calculator',
    'uncompressed-audio-size-calculator', 'audio-bitrate-calculator',
    'audio-sample-count-calculator', 'bpm-beat-duration-calculator',
    'music-delay-time-calculator', 'semitone-frequency-calculator',
    'decibel-amplitude-ratio-calculator', 'podcast-ad-revenue-calculator',
    'audio-transcription-time-calculator', 'billable-utilization-rate-calculator',
    'billable-hours-target-calculator', 'estimate-at-completion-calculator',
    'agile-sprint-velocity-calculator', 'agile-team-capacity-calculator',
    'project-duration-throughput-calculator',
    // Removed per explicit site owner request (August 2026): not currently
    // needed and not working as intended. Do not re-add without a
    // deliberate decision to rebuild it -- the source files were deleted
    // entirely, not just unregistered.
    'visual-pdf-editor',
    // Merged into image-format-converter on 6 Dec 2026 (0.5.165): one any-to-any
    // image converter instead of 13 single-pair pages. The Worker answers their
    // old URLs with a 301 (worker/tool-redirects.js).
    'png-to-jpg-converter', 'jpg-to-png-converter', 'webp-to-jpg-converter',
    'webp-to-png-converter', 'png-to-webp-converter', 'jpg-to-webp-converter',
    'avif-to-jpg-converter', 'avif-to-png-converter', 'jfif-to-jpg-converter',
    'bmp-to-jpg-converter', 'bmp-to-png-converter', 'tiff-to-jpg-converter',
    'tiff-to-png-converter',
    // Merged on 6 Dec 2026 (0.5.166) into one flexible tool each; the Worker answers their
    // old URLs with a 301 plus the old settings as query presets (worker/tool-redirects.js):
    // compress-image-to-target-size, images-to-pdf-converter, pdf-to-images-converter,
    // audio-format-converter, video-format-converter, unit-converter (new), word-counter.
    'compress-image-to-20kb', 'compress-image-to-50kb', 'compress-image-to-100kb',
    'compress-image-to-200kb', 'compress-image-to-500kb', 'jpg-to-pdf-converter',
    'png-to-pdf-converter', 'pdf-to-jpg-converter', 'pdf-to-png-converter',
    'wav-to-mp3-converter', 'flac-to-mp3-converter', 'm4a-to-mp3-converter',
    'ogg-to-mp3-converter', 'opus-to-mp3-converter', 'mp4-to-mp3-converter',
    'mp3-to-wav-converter', 'mov-to-mp4-converter', 'mkv-to-mp4-converter',
    'avi-to-mp4-converter', 'webm-to-mp4-converter', 'mp4-to-webm-converter',
    'mp4-to-mov-converter', 'length-converter', 'weight-converter', 'temperature-converter',
    'area-converter', 'volume-converter', 'speed-converter', 'data-storage-converter',
    'time-unit-converter', 'angle-converter', 'pressure-converter', 'energy-converter',
    'acceleration-converter', 'force-unit-converter', 'power-unit-converter',
    'torque-converter', 'frequency-converter', 'density-unit-converter', 'flow-rate-converter',
    'cooking-volume-converter', 'data-transfer-rate-converter', 'illuminance-converter',
    'character-counter', 'line-counter', 'sentence-counter', 'paragraph-counter',
]);

export { retiredToolIds };

// END OF FILE
