---
id: stop-button
title: What the stop button promises
date: "2026-09-04"
summary: My first test of buffered recording in Drift and the assumption buried in a clean result.
aliases: [flush, stop-test]
refs:
  - project: drift
    release: "21"
---
Press Stop and every captured frame will be on disk. That was my bargain with the person holding the recorder. This week’s bench test convinced me that Drift 2.1 kept it.

I generated sixteen blocks of samples, recorded them to a fresh file and checked that the last sample was still there. I repeated the run with the disk under load. The frame counts matched every time.

```text
block size     512 frames
blocks          16
expected      8192 frames
recorded      8192 frames
```

Moving writes away from the input callback has made the controls feel much quicker. I’m keeping this test alongside the new writer so I can measure the same promise on the next build.
