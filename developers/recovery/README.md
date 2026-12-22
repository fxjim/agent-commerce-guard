# What happened after checkout?

[Open the fictional examples](https://fxjim.github.io/agent-commerce-guard/developers/recovery/) or download [outcomes.mjs](./outcomes.mjs). Read the file first. Use Node 22.16 or later. No install, network or wallet is needed.

~~~sh
node outcomes.mjs restart
node outcomes.mjs paid
node outcomes.mjs issued
~~~

Compare the last two results. The first license appears, yet spending stays at $8. A missing reply alone leaves $8 reserved. Running without an argument prints all eight examples. The cases describe alternative outcomes, so do not add them together.

This file prints fixed stories. It cannot assess a real purchase, grant permission or stop a checkout. For your own disconnected handler, start with the [free retry tests](https://fxjim.github.io/agent-commerce-guard/developers/retry/). For review of two paths in one mock checkout, see the [fixed $500 pilot](https://fxjim.github.io/agent-commerce-guard/developers/pilot/).
