## aui-perf nightly record

_3 points · 2026-12-03T03:57:53.205Z to 2026-12-05T13:30:36.295Z · latest runner: INTEL(R) XEON(R) PLATINUM 8573C · Node v26.13.0_

| bench | latest | Δ7d | Δ30d | min | max | points |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 chunks from one source stream | 730.66µs |  |  | 432.02µs | 730.66µs | 3 |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 controller.enqueue calls | 1.114ms |  |  | 670.82µs | 1.114ms | 3 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 16 deltas × 250 chars | 51.43µs |  |  | 29.38µs | 51.43µs | 3 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 250 deltas × 16 chars | 607.80µs |  |  | 342.30µs | 607.80µs | 3 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 4000 deltas × 1 char (per-token) | 9.447ms |  |  | 5.363ms | 9.447ms | 3 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 100 deltas | 254.99µs |  |  | 142.85µs | 254.99µs | 3 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 1000 deltas | 2.382ms |  |  | 1.321ms | 2.382ms | 3 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 4000 deltas | 9.483ms |  |  | 5.344ms | 9.483ms | 3 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 100 deltas | 8.68µs |  |  | 5.19µs | 8.68µs | 3 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 1000 deltas | 70.95µs |  |  | 43.11µs | 70.95µs | 3 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 4000 deltas | 274.97µs |  |  | 167.52µs | 274.97µs | 3 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 128 parts, distinct providers (stress) | 89.13µs |  |  | 49.75µs | 89.13µs | 3 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 16 parts, one repeated provider | 46.54µs |  |  | 24.96µs | 46.54µs | 3 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 2 parts, one repeated provider | 44.16µs |  |  | 26.33µs | 44.16µs | 3 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 512 parts, distinct providers (stress) | 316.74µs |  |  | 141.61µs | 316.74µs | 3 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 10 static tools | 71.39µs |  |  | 38.30µs | 71.39µs | 3 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 100 static tools | 641.66µs |  |  | 397.80µs | 641.66µs | 3 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 10 static tools | 9.42µs |  |  | 5.02µs | 9.42µs | 3 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 100 static tools | 71.93µs |  |  | 40.35µs | 71.93µs | 3 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 100 deltas | 641.65µs |  |  | 368.74µs | 641.65µs | 3 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 1000 deltas | 5.225ms |  |  | 3.259ms | 5.225ms | 3 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 4000 deltas | 20.322ms |  |  | 12.879ms | 20.322ms | 3 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 100 parts | 3.624ms |  |  | 1.959ms | 3.624ms | 3 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 2000 parts | 91.223ms |  |  | 61.532ms | 91.223ms | 3 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 500 parts | 16.972ms |  |  | 10.477ms | 16.972ms | 3 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 100 deltas | 295.58µs |  |  | 189.97µs | 295.58µs | 3 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 1000 deltas | 2.883ms |  |  | 1.846ms | 2.883ms | 3 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 4000 deltas | 11.745ms |  |  | 7.358ms | 11.745ms | 3 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 1000 messages, 6-part replies | 255.90µs |  |  | 137.22µs | 255.90µs | 3 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 5000 messages, 20-part replies | 2.208ms |  |  | 819.42µs | 2.208ms | 3 |
| external-message-conversion › core: external message reasoning continuations › 100 matches | 62.15µs |  |  | 32.43µs | 62.15µs | 3 |
| external-message-conversion › core: external message reasoning continuations › 1000 matches | 606.83µs |  |  | 336.71µs | 606.83µs | 3 |
| external-message-conversion › core: external message reasoning continuations › 5000 matches | 3.171ms |  |  | 1.810ms | 3.171ms | 3 |
| external-message-conversion › core: external message tool results › 100 matches | 71.80µs |  |  | 37.34µs | 71.80µs | 3 |
| external-message-conversion › core: external message tool results › 1000 matches | 717.70µs |  |  | 377.06µs | 717.70µs | 3 |
| external-message-conversion › core: external message tool results › 5000 matches | 3.781ms |  |  | 1.985ms | 3.781ms | 3 |
| external-message-conversion › core: external message unique tool calls › 100 matches | 37.33µs |  |  | 19.50µs | 37.33µs | 3 |
| external-message-conversion › core: external message unique tool calls › 1000 matches | 357.55µs |  |  | 189.38µs | 357.55µs | 3 |
| external-message-conversion › core: external message unique tool calls › 5000 matches | 1.891ms |  |  | 1.011ms | 1.891ms | 3 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 1 text parts | 0.24µs |  |  | 0.14µs | 0.24µs | 3 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 10 text parts | 0.40µs |  |  | 0.24µs | 0.40µs | 3 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 100 text parts | 2.19µs |  |  | 1.41µs | 2.19µs | 3 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 1 tool calls | 0.56µs |  |  | 0.36µs | 0.56µs | 3 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 10 tool calls | 2.96µs |  |  | 1.61µs | 2.96µs | 3 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 100 tool calls | 26.79µs |  |  | 14.30µs | 26.79µs | 3 |
| interactable-array-patches › core: id-keyed interactable array patches › 1000 items and patches | 144.49µs |  |  | 84.67µs | 144.49µs | 3 |
| interactable-array-patches › core: id-keyed interactable array patches › 5000 items and patches | 849.50µs |  |  | 428.85µs | 849.50µs | 3 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tilde runs on one line | 2.825ms |  |  | 1.328ms | 2.825ms | 3 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tildes after prose | 211.28µs |  |  | 96.83µs | 211.28µs | 3 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 triple-backtick spans on one line | 3.653ms |  |  | 1.735ms | 3.653ms | 3 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 5,000 code spans in one paragraph | 427.07µs |  |  | 244.82µs | 427.07µs | 3 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, mixed message, 100 sections | 677.48µs |  |  | 350.75µs | 677.48µs | 3 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tilde runs on one line | 8.281ms |  |  | 3.732ms | 8.281ms | 3 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tildes after prose | 1.016ms |  |  | 435.56µs | 1.016ms | 3 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 triple-backtick spans on one line | 20.065ms |  |  | 10.308ms | 20.065ms | 3 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 5,000 code spans in one paragraph | 3.235ms |  |  | 1.723ms | 3.235ms | 3 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, mixed message, 100 sections | 2.523ms |  |  | 1.346ms | 2.523ms | 3 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown | 2.928ms |  |  | 1.496ms | 2.928ms | 3 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown deferred | 3.042ms |  |  | 1.636ms | 3.042ms | 3 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown | 19.120ms |  |  | 10.839ms | 19.120ms | 3 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown deferred | 20.013ms |  |  | 12.120ms | 20.013ms | 3 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 1 paragraphs | 1.736ms |  |  | 826.77µs | 1.736ms | 3 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 10 paragraphs | 3.097ms |  |  | 1.458ms | 3.097ms | 3 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 50 paragraphs | 9.166ms |  |  | 5.412ms | 9.166ms | 3 |
| markdown-streaming › react-markdown: the same token with defer on › 1 paragraphs deferred | 1.827ms |  |  | 1.446ms | 1.827ms | 3 |
| markdown-streaming › react-markdown: the same token with defer on › 10 paragraphs deferred | 2.749ms |  |  | 1.441ms | 2.749ms | 3 |
| markdown-streaming › react-markdown: the same token with defer on › 50 paragraphs deferred | 7.957ms |  |  | 4.438ms | 7.957ms | 3 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 1000 character argument in 16-character deltas | 307.72µs |  |  | 179.45µs | 307.72µs | 3 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 10000 character argument in 16-character deltas | 2.651ms |  |  | 1.471ms | 2.651ms | 3 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 500 short object entries in 16-character deltas | 266.961ms |  |  | 144.676ms | 266.961ms | 3 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 50000 character argument in 16-character deltas | 12.658ms |  |  | 7.323ms | 12.658ms | 3 |
| react-pi-message-projection › react-pi: streaming tail projection › 10 stable messages | 2.04µs |  |  | 1.21µs | 2.04µs | 3 |
| react-pi-message-projection › react-pi: streaming tail projection › 1000 stable messages | 8.36µs |  |  | 5.49µs | 8.97µs | 3 |
| react-pi-message-projection › react-pi: streaming tail projection › 5000 stable messages | 38.05µs |  |  | 17.22µs | 38.05µs | 3 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 1 chunks | 6.82µs |  |  | 4.50µs | 6.82µs | 3 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 101 chunks | 23.98µs |  |  | 12.93µs | 23.98µs | 3 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1 chunks | 65.83µs |  |  | 44.19µs | 72.45µs | 3 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1025 chunks | 224.77µs |  |  | 172.08µs | 234.11µs | 3 |
| thread-scaling › external-store thread: mount+unmount by message count › 10 messages | 5.982ms |  |  | 3.199ms | 5.982ms | 3 |
| thread-scaling › external-store thread: mount+unmount by message count › 100 messages | 36.253ms |  |  | 21.760ms | 36.253ms | 3 |
| thread-scaling › external-store thread: mount+unmount by message count › 1000 messages | 409.178ms |  |  | 307.871ms | 409.178ms | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 10 messages | 494.65µs |  |  | 236.19µs | 494.65µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 100 messages | 850.73µs |  |  | 406.67µs | 850.73µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 1000 messages | 4.056ms |  |  | 1.829ms | 4.056ms | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 10 messages | 490.97µs |  |  | 235.30µs | 490.97µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 100 messages | 1.608ms |  |  | 671.73µs | 1.608ms | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 1000 messages | 10.701ms |  |  | 5.938ms | 10.701ms | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 10 messages | 511.02µs |  |  | 215.02µs | 511.02µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 100 messages | 1.297ms |  |  | 498.95µs | 1.297ms | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 1000 messages | 7.606ms |  |  | 3.397ms | 7.606ms | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 10 messages | 247.95µs |  |  | 110.14µs | 247.95µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 100 messages | 479.31µs |  |  | 220.09µs | 479.31µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 1000 messages | 3.830ms |  |  | 1.746ms | 3.830ms | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 10 messages | 24.40µs |  |  | 11.81µs | 24.40µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 100 messages | 37.59µs |  |  | 21.10µs | 37.59µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 1000 messages | 283.83µs |  |  | 134.10µs | 283.83µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 10 messages | 759.98µs |  |  | 299.59µs | 759.98µs | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 100 messages | 1.210ms |  |  | 495.15µs | 1.210ms | 3 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 1000 messages | 7.637ms |  |  | 3.737ms | 7.637ms | 3 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 1000 bytes | 233.92µs |  |  | 132.91µs | 233.92µs | 3 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 10000 bytes | 2.068ms |  |  | 1.222ms | 2.068ms | 3 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 5000 bytes | 1.048ms |  |  | 611.52µs | 1.048ms | 3 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 1000 bytes | 264.56µs |  |  | 166.72µs | 264.56µs | 3 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 10000 bytes | 2.358ms |  |  | 1.478ms | 2.358ms | 3 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 5000 bytes | 1.191ms |  |  | 754.31µs | 1.191ms | 3 |
| tool-args › assistant-stream: complete accumulated arguments (single delta) › 10,000 array elements | 338.49µs |  |  | 176.58µs | 338.49µs | 3 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 array entries | 22.565ms |  |  | 13.228ms | 22.565ms | 3 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 object entries | 871.420ms |  |  | 370.501ms | 871.420ms | 3 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 1000 bytes | 203.02µs |  |  | 127.82µs | 203.02µs | 3 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 10000 bytes | 1.654ms |  |  | 1.059ms | 1.654ms | 3 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 5000 bytes | 851.03µs |  |  | 538.92µs | 851.03µs | 3 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 10000 bytes | 196.87µs |  |  | 95.54µs | 196.87µs | 3 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 50000 bytes | 881.18µs |  |  | 434.86µs | 881.18µs | 3 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 10000 bytes | 212.15µs |  |  | 106.43µs | 212.15µs | 3 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 50000 bytes | 957.47µs |  |  | 482.53µs | 957.47µs | 3 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRoot | 3.174ms |  |  | 1.853ms | 3.174ms | 3 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootDeps | 3.219ms |  |  | 1.865ms | 3.219ms | 3 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootStable | 3.186ms |  |  | 1.780ms | 3.186ms | 3 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › react | 3.199ms |  |  | 1.739ms | 3.199ms | 3 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › tapRoot | 2.125ms |  |  | 1.085ms | 2.125ms | 3 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRoot | 2.953ms |  |  | 1.648ms | 2.953ms | 3 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootDeps | 2.945ms |  |  | 1.629ms | 2.945ms | 3 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootStable | 244.15µs |  |  | 134.31µs | 244.15µs | 3 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › react | 119.10µs |  |  | 77.99µs | 119.10µs | 3 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › tapRoot | 1.598ms |  |  | 878.82µs | 1.598ms | 3 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › deps | 1.813ms |  |  | 914.84µs | 1.813ms | 3 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › no-deps | 1.949ms |  |  | 988.22µs | 1.949ms | 3 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › deps | 44.17µs |  |  | 26.84µs | 44.17µs | 3 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › no-deps | 45.05µs |  |  | 28.59µs | 45.05µs | 3 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › deps | 69.09µs |  |  | 39.26µs | 69.09µs | 3 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › no-deps | 1.446ms |  |  | 726.77µs | 1.446ms | 3 |

informational; points come from different runners of the same class, so read trends, not single deltas.
