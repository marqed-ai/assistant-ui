## aui-perf nightly record

_6 points · 2026-12-03T03:57:53.205Z to 2026-12-08T15:39:45.459Z · latest runner: AMD EPYC 7763 64-Core Processor · Node v26.13.0_

| bench | latest | Δ7d | Δ30d | min | max | points |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 chunks from one source stream | 846.23µs |  |  | 432.02µs | 847.04µs | 6 |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 controller.enqueue calls | 1.256ms |  |  | 670.82µs | 1.256ms | 6 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 16 deltas × 250 chars | 55.38µs |  |  | 29.38µs | 55.38µs | 6 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 250 deltas × 16 chars | 623.13µs |  |  | 342.30µs | 623.13µs | 6 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 4000 deltas × 1 char (per-token) | 9.670ms |  |  | 5.363ms | 9.702ms | 6 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 100 deltas | 269.89µs |  |  | 142.85µs | 273.48µs | 6 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 1000 deltas | 2.430ms |  |  | 1.321ms | 2.440ms | 6 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 4000 deltas | 9.517ms |  |  | 5.344ms | 9.619ms | 6 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 100 deltas | 9.66µs |  |  | 5.19µs | 9.66µs | 6 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 1000 deltas | 85.71µs |  |  | 43.11µs | 85.78µs | 6 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 4000 deltas | 340.53µs |  |  | 167.52µs | 340.87µs | 6 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 128 parts, distinct providers (stress) | 137.61µs |  |  | 49.75µs | 139.30µs | 6 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 16 parts, one repeated provider | 84.32µs |  |  | 24.96µs | 85.76µs | 6 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 2 parts, one repeated provider | 85.90µs |  |  | 26.33µs | 87.39µs | 6 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 512 parts, distinct providers (stress) | 317.98µs |  |  | 141.61µs | 324.27µs | 6 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 10 static tools | 69.29µs |  |  | 38.30µs | 75.20µs | 6 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 100 static tools | 668.54µs |  |  | 397.80µs | 682.63µs | 6 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 10 static tools | 9.83µs |  |  | 5.02µs | 9.93µs | 6 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 100 static tools | 82.68µs |  |  | 40.35µs | 82.76µs | 6 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 100 deltas | 757.71µs |  |  | 368.74µs | 757.71µs | 6 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 1000 deltas | 6.019ms |  |  | 3.259ms | 6.076ms | 6 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 4000 deltas | 23.765ms |  |  | 12.879ms | 23.853ms | 6 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 100 parts | 4.254ms |  |  | 1.959ms | 4.254ms | 6 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 2000 parts | 107.831ms |  |  | 61.532ms | 107.831ms | 6 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 500 parts | 19.666ms |  |  | 10.477ms | 19.666ms | 6 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 100 deltas | 348.65µs |  |  | 189.97µs | 348.65µs | 6 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 1000 deltas | 3.282ms |  |  | 1.846ms | 3.298ms | 6 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 4000 deltas | 13.045ms |  |  | 7.358ms | 13.159ms | 6 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 1000 messages, 6-part replies | 274.97µs |  |  | 137.22µs | 281.19µs | 6 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 5000 messages, 20-part replies | 2.050ms |  |  | 819.42µs | 2.208ms | 6 |
| external-message-conversion › core: external message reasoning continuations › 100 matches | 68.63µs |  |  | 32.43µs | 68.63µs | 6 |
| external-message-conversion › core: external message reasoning continuations › 1000 matches | 705.67µs |  |  | 336.71µs | 705.67µs | 6 |
| external-message-conversion › core: external message reasoning continuations › 5000 matches | 3.668ms |  |  | 1.810ms | 3.668ms | 6 |
| external-message-conversion › core: external message tool results › 100 matches | 80.50µs |  |  | 37.34µs | 81.70µs | 6 |
| external-message-conversion › core: external message tool results › 1000 matches | 806.58µs |  |  | 377.06µs | 817.73µs | 6 |
| external-message-conversion › core: external message tool results › 5000 matches | 4.228ms |  |  | 1.985ms | 4.250ms | 6 |
| external-message-conversion › core: external message unique tool calls › 100 matches | 41.73µs |  |  | 19.50µs | 42.73µs | 6 |
| external-message-conversion › core: external message unique tool calls › 1000 matches | 414.52µs |  |  | 189.38µs | 422.86µs | 6 |
| external-message-conversion › core: external message unique tool calls › 5000 matches | 2.183ms |  |  | 1.011ms | 2.227ms | 6 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 1 text parts | 0.27µs |  |  | 0.14µs | 0.27µs | 6 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 10 text parts | 0.46µs |  |  | 0.24µs | 0.46µs | 6 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 100 text parts | 2.43µs |  |  | 1.41µs | 2.44µs | 6 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 1 tool calls | 0.67µs |  |  | 0.36µs | 0.67µs | 6 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 10 tool calls | 3.52µs |  |  | 1.61µs | 3.52µs | 6 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 100 tool calls | 31.90µs |  |  | 14.30µs | 31.90µs | 6 |
| interactable-array-patches › core: id-keyed interactable array patches › 1000 items and patches | 141.57µs |  |  | 84.67µs | 144.65µs | 6 |
| interactable-array-patches › core: id-keyed interactable array patches › 5000 items and patches | 803.41µs |  |  | 428.85µs | 849.50µs | 6 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tilde runs on one line | 2.799ms |  |  | 1.328ms | 2.825ms | 6 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tildes after prose | 206.81µs |  |  | 96.83µs | 211.28µs | 6 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 triple-backtick spans on one line | 3.850ms |  |  | 1.735ms | 3.850ms | 6 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 5,000 code spans in one paragraph | 510.70µs |  |  | 244.82µs | 511.22µs | 6 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, mixed message, 100 sections | 714.37µs |  |  | 350.75µs | 717.09µs | 6 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tilde runs on one line | 7.348ms |  |  | 3.732ms | 8.281ms | 6 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tildes after prose | 932.18µs |  |  | 435.56µs | 1.016ms | 6 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 triple-backtick spans on one line | 24.737ms |  |  | 10.308ms | 24.815ms | 6 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 5,000 code spans in one paragraph | 3.582ms |  |  | 1.723ms | 3.692ms | 6 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, mixed message, 100 sections | 2.775ms |  |  | 1.346ms | 2.790ms | 6 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown | 3.176ms |  |  | 1.496ms | 3.257ms | 6 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown deferred | 3.306ms |  |  | 1.636ms | 3.409ms | 6 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown | 21.305ms |  |  | 10.839ms | 22.075ms | 6 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown deferred | 23.238ms |  |  | 12.120ms | 24.070ms | 6 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 1 paragraphs | 1.691ms |  |  | 826.77µs | 1.736ms | 6 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 10 paragraphs | 3.216ms |  |  | 1.458ms | 3.284ms | 6 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 50 paragraphs | 10.337ms |  |  | 5.412ms | 10.520ms | 6 |
| markdown-streaming › react-markdown: the same token with defer on › 1 paragraphs deferred | 1.778ms |  |  | 1.446ms | 1.860ms | 6 |
| markdown-streaming › react-markdown: the same token with defer on › 10 paragraphs deferred | 2.898ms |  |  | 1.441ms | 2.898ms | 6 |
| markdown-streaming › react-markdown: the same token with defer on › 50 paragraphs deferred | 8.913ms |  |  | 4.438ms | 8.913ms | 6 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 1000 character argument in 16-character deltas | 325.35µs |  |  | 179.45µs | 327.04µs | 6 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 10000 character argument in 16-character deltas | 2.663ms |  |  | 1.471ms | 2.667ms | 6 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 500 short object entries in 16-character deltas | 298.052ms |  |  | 144.676ms | 298.052ms | 6 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 50000 character argument in 16-character deltas | 12.602ms |  |  | 7.323ms | 12.658ms | 6 |
| react-pi-message-projection › react-pi: streaming tail projection › 10 stable messages | 2.30µs |  |  | 1.21µs | 2.30µs | 6 |
| react-pi-message-projection › react-pi: streaming tail projection › 1000 stable messages | 9.57µs |  |  | 5.49µs | 9.67µs | 6 |
| react-pi-message-projection › react-pi: streaming tail projection › 5000 stable messages | 39.04µs |  |  | 17.22µs | 40.48µs | 6 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 1 chunks | 6.41µs |  |  | 4.50µs | 6.82µs | 6 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 101 chunks | 20.33µs |  |  | 12.93µs | 23.98µs | 6 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1 chunks | 62.65µs |  |  | 44.19µs | 72.45µs | 6 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1025 chunks | 278.17µs |  |  | 172.08µs | 278.17µs | 6 |
| thread-scaling › external-store thread: mount+unmount by message count › 10 messages | 6.860ms |  |  | 3.199ms | 7.036ms | 6 |
| thread-scaling › external-store thread: mount+unmount by message count › 100 messages | 46.097ms |  |  | 21.760ms | 46.987ms | 6 |
| thread-scaling › external-store thread: mount+unmount by message count › 1000 messages | 463.190ms |  |  | 307.871ms | 479.690ms | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 10 messages | 667.56µs |  |  | 236.19µs | 667.56µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 100 messages | 970.72µs |  |  | 406.67µs | 986.65µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 1000 messages | 3.913ms |  |  | 1.829ms | 4.362ms | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 10 messages | 645.71µs |  |  | 235.30µs | 661.40µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 100 messages | 1.440ms |  |  | 671.73µs | 1.608ms | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 1000 messages | 13.149ms |  |  | 5.938ms | 14.798ms | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 10 messages | 573.95µs |  |  | 215.02µs | 634.97µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 100 messages | 1.087ms |  |  | 498.95µs | 1.297ms | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 1000 messages | 9.323ms |  |  | 3.397ms | 9.323ms | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 10 messages | 356.48µs |  |  | 110.14µs | 360.55µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 100 messages | 563.20µs |  |  | 220.09µs | 571.26µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 1000 messages | 3.508ms |  |  | 1.746ms | 3.830ms | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 10 messages | 42.72µs |  |  | 11.81µs | 44.12µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 100 messages | 53.34µs |  |  | 21.10µs | 55.47µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 1000 messages | 289.00µs |  |  | 134.10µs | 313.00µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 10 messages | 812.53µs |  |  | 299.59µs | 874.35µs | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 100 messages | 1.233ms |  |  | 495.15µs | 1.327ms | 6 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 1000 messages | 7.785ms |  |  | 3.737ms | 7.785ms | 6 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 1000 bytes | 254.66µs |  |  | 132.91µs | 258.71µs | 6 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 10000 bytes | 2.185ms |  |  | 1.222ms | 2.200ms | 6 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 5000 bytes | 1.109ms |  |  | 611.52µs | 1.111ms | 6 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 1000 bytes | 306.70µs |  |  | 166.72µs | 312.24µs | 6 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 10000 bytes | 2.615ms |  |  | 1.478ms | 2.615ms | 6 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 5000 bytes | 1.335ms |  |  | 754.31µs | 1.335ms | 6 |
| tool-args › assistant-stream: complete accumulated arguments (single delta) › 10,000 array elements | 344.19µs |  |  | 176.58µs | 347.62µs | 6 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 array entries | 26.315ms |  |  | 13.228ms | 26.845ms | 6 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 object entries | 664.637ms |  |  | 370.501ms | 871.420ms | 6 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 1000 bytes | 237.37µs |  |  | 127.82µs | 240.11µs | 6 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 10000 bytes | 1.889ms |  |  | 1.059ms | 1.889ms | 6 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 5000 bytes | 962.96µs |  |  | 538.92µs | 965.95µs | 6 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 10000 bytes | 206.84µs |  |  | 95.54µs | 207.39µs | 6 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 50000 bytes | 936.78µs |  |  | 434.86µs | 941.47µs | 6 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 10000 bytes | 224.65µs |  |  | 106.43µs | 233.28µs | 6 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 50000 bytes | 1.009ms |  |  | 482.53µs | 1.014ms | 6 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRoot | 3.523ms |  |  | 1.853ms | 3.615ms | 6 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootDeps | 3.495ms |  |  | 1.865ms | 3.632ms | 6 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootStable | 3.500ms |  |  | 1.780ms | 3.586ms | 6 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › react | 3.774ms |  |  | 1.739ms | 3.806ms | 6 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › tapRoot | 2.274ms |  |  | 1.085ms | 2.274ms | 6 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRoot | 3.431ms |  |  | 1.648ms | 3.431ms | 6 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootDeps | 3.414ms |  |  | 1.629ms | 3.414ms | 6 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootStable | 292.08µs |  |  | 134.31µs | 292.08µs | 6 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › react | 146.20µs |  |  | 77.99µs | 146.65µs | 6 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › tapRoot | 1.758ms |  |  | 878.82µs | 1.785ms | 6 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › deps | 1.966ms |  |  | 914.84µs | 1.998ms | 6 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › no-deps | 2.060ms |  |  | 988.22µs | 2.148ms | 6 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › deps | 52.97µs |  |  | 26.84µs | 54.06µs | 6 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › no-deps | 54.35µs |  |  | 28.59µs | 54.41µs | 6 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › deps | 72.04µs |  |  | 39.26µs | 72.04µs | 6 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › no-deps | 1.534ms |  |  | 726.77µs | 1.549ms | 6 |

informational; points come from different runners of the same class, so read trends, not single deltas.
