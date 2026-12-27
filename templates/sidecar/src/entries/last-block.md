---
id: last-block
title: Where the last beat went
date: "2026-10-23"
summary: A metronome, a short recording and the missing fraction of a second at the end of a take.
refs:
  - project: drift
    release: "22"
  - project: drift
    release: "21"
corrects: stop-button
---
The last tick of the metronome was right there in my headphones. On playback I heard the attack and a tiny, unnatural silence. In September I had written that stopping the recorder would preserve every frame. I was wrong.

**The smallest failing recording**

I fed Drift a file with 513 frames. The first 512 were silent. I put a single pulse in frame 513. The recorder wrote a perfect block of silence and closed the file while one frame was still waiting in memory.

```text
input          513 frames
v2.1 output    512 frames
v2.2 output    513 frames
```

**What shipped**

In 2.2 I let the writer finish the partial block before it writes the final frame count. Padding the block would have made the file longer than the take. The fix writes only the frames that arrived.

I now test 511, 512 and 513 frames together. I also run the old test with an even number of blocks. It still passes on both versions, which explains how I missed the fault.

If you have a take made with 2.1, the update cannot restore a missing tail. Keep the source recording if you have one.
