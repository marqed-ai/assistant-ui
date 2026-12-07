## aui-perf nightly record

_5 points · 2026-12-03T03:57:53.205Z to 2026-12-07T15:31:02.930Z · latest runner: AMD EPYC 7763 64-Core Processor · Node v26.13.0_

| bench | latest | Δ7d | Δ30d | min | max | points |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 chunks from one source stream | 847.04µs |  |  | 432.02µs | 847.04µs | 5 |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 controller.enqueue calls | 1.249ms |  |  | 670.82µs | 1.250ms | 5 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 16 deltas × 250 chars | 54.60µs |  |  | 29.38µs | 55.24µs | 5 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 250 deltas × 16 chars | 616.51µs |  |  | 342.30µs | 621.00µs | 5 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 4000 deltas × 1 char (per-token) | 9.668ms |  |  | 5.363ms | 9.702ms | 5 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 100 deltas | 273.48µs |  |  | 142.85µs | 273.48µs | 5 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 1000 deltas | 2.431ms |  |  | 1.321ms | 2.440ms | 5 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 4000 deltas | 9.493ms |  |  | 5.344ms | 9.619ms | 5 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 100 deltas | 9.59µs |  |  | 5.19µs | 9.64µs | 5 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 1000 deltas | 85.75µs |  |  | 43.11µs | 85.78µs | 5 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 4000 deltas | 340.87µs |  |  | 167.52µs | 340.87µs | 5 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 128 parts, distinct providers (stress) | 139.30µs |  |  | 49.75µs | 139.30µs | 5 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 16 parts, one repeated provider | 85.76µs |  |  | 24.96µs | 85.76µs | 5 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 2 parts, one repeated provider | 87.39µs |  |  | 26.33µs | 87.39µs | 5 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 512 parts, distinct providers (stress) | 324.27µs |  |  | 141.61µs | 324.27µs | 5 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 10 static tools | 75.20µs |  |  | 38.30µs | 75.20µs | 5 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 100 static tools | 682.63µs |  |  | 397.80µs | 682.63µs | 5 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 10 static tools | 9.93µs |  |  | 5.02µs | 9.93µs | 5 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 100 static tools | 82.76µs |  |  | 40.35µs | 82.76µs | 5 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 100 deltas | 757.28µs |  |  | 368.74µs | 757.28µs | 5 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 1000 deltas | 6.076ms |  |  | 3.259ms | 6.076ms | 5 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 4000 deltas | 23.853ms |  |  | 12.879ms | 23.853ms | 5 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 100 parts | 4.100ms |  |  | 1.959ms | 4.101ms | 5 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 2000 parts | 107.494ms |  |  | 61.532ms | 107.494ms | 5 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 500 parts | 18.733ms |  |  | 10.477ms | 18.733ms | 5 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 100 deltas | 344.29µs |  |  | 189.97µs | 346.59µs | 5 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 1000 deltas | 3.290ms |  |  | 1.846ms | 3.298ms | 5 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 4000 deltas | 12.896ms |  |  | 7.358ms | 13.159ms | 5 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 1000 messages, 6-part replies | 281.19µs |  |  | 137.22µs | 281.19µs | 5 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 5000 messages, 20-part replies | 2.196ms |  |  | 819.42µs | 2.208ms | 5 |
| external-message-conversion › core: external message reasoning continuations › 100 matches | 68.39µs |  |  | 32.43µs | 68.43µs | 5 |
| external-message-conversion › core: external message reasoning continuations › 1000 matches | 694.95µs |  |  | 336.71µs | 696.91µs | 5 |
| external-message-conversion › core: external message reasoning continuations › 5000 matches | 3.651ms |  |  | 1.810ms | 3.652ms | 5 |
| external-message-conversion › core: external message tool results › 100 matches | 80.08µs |  |  | 37.34µs | 81.70µs | 5 |
| external-message-conversion › core: external message tool results › 1000 matches | 809.71µs |  |  | 377.06µs | 817.73µs | 5 |
| external-message-conversion › core: external message tool results › 5000 matches | 4.205ms |  |  | 1.985ms | 4.250ms | 5 |
| external-message-conversion › core: external message unique tool calls › 100 matches | 42.37µs |  |  | 19.50µs | 42.73µs | 5 |
| external-message-conversion › core: external message unique tool calls › 1000 matches | 421.66µs |  |  | 189.38µs | 422.86µs | 5 |
| external-message-conversion › core: external message unique tool calls › 5000 matches | 2.227ms |  |  | 1.011ms | 2.227ms | 5 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 1 text parts | 0.27µs |  |  | 0.14µs | 0.27µs | 5 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 10 text parts | 0.46µs |  |  | 0.24µs | 0.46µs | 5 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 100 text parts | 2.44µs |  |  | 1.41µs | 2.44µs | 5 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 1 tool calls | 0.67µs |  |  | 0.36µs | 0.67µs | 5 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 10 tool calls | 3.52µs |  |  | 1.61µs | 3.52µs | 5 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 100 tool calls | 31.81µs |  |  | 14.30µs | 31.81µs | 5 |
| interactable-array-patches › core: id-keyed interactable array patches › 1000 items and patches | 142.50µs |  |  | 84.67µs | 144.65µs | 5 |
| interactable-array-patches › core: id-keyed interactable array patches › 5000 items and patches | 817.56µs |  |  | 428.85µs | 849.50µs | 5 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tilde runs on one line | 2.790ms |  |  | 1.328ms | 2.825ms | 5 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tildes after prose | 207.13µs |  |  | 96.83µs | 211.28µs | 5 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 triple-backtick spans on one line | 3.678ms |  |  | 1.735ms | 3.681ms | 5 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 5,000 code spans in one paragraph | 511.22µs |  |  | 244.82µs | 511.22µs | 5 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, mixed message, 100 sections | 717.09µs |  |  | 350.75µs | 717.09µs | 5 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tilde runs on one line | 7.226ms |  |  | 3.732ms | 8.281ms | 5 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tildes after prose | 932.18µs |  |  | 435.56µs | 1.016ms | 5 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 triple-backtick spans on one line | 24.306ms |  |  | 10.308ms | 24.815ms | 5 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 5,000 code spans in one paragraph | 3.692ms |  |  | 1.723ms | 3.692ms | 5 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, mixed message, 100 sections | 2.790ms |  |  | 1.346ms | 2.790ms | 5 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown | 3.257ms |  |  | 1.496ms | 3.257ms | 5 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown deferred | 3.399ms |  |  | 1.636ms | 3.409ms | 5 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown | 22.056ms |  |  | 10.839ms | 22.075ms | 5 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown deferred | 24.070ms |  |  | 12.120ms | 24.070ms | 5 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 1 paragraphs | 1.692ms |  |  | 826.77µs | 1.736ms | 5 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 10 paragraphs | 3.284ms |  |  | 1.458ms | 3.284ms | 5 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 50 paragraphs | 10.520ms |  |  | 5.412ms | 10.520ms | 5 |
| markdown-streaming › react-markdown: the same token with defer on › 1 paragraphs deferred | 1.860ms |  |  | 1.446ms | 1.860ms | 5 |
| markdown-streaming › react-markdown: the same token with defer on › 10 paragraphs deferred | 2.890ms |  |  | 1.441ms | 2.890ms | 5 |
| markdown-streaming › react-markdown: the same token with defer on › 50 paragraphs deferred | 8.742ms |  |  | 4.438ms | 8.742ms | 5 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 1000 character argument in 16-character deltas | 327.04µs |  |  | 179.45µs | 327.04µs | 5 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 10000 character argument in 16-character deltas | 2.667ms |  |  | 1.471ms | 2.667ms | 5 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 500 short object entries in 16-character deltas | 296.461ms |  |  | 144.676ms | 296.982ms | 5 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 50000 character argument in 16-character deltas | 12.623ms |  |  | 7.323ms | 12.658ms | 5 |
| react-pi-message-projection › react-pi: streaming tail projection › 10 stable messages | 2.24µs |  |  | 1.21µs | 2.25µs | 5 |
| react-pi-message-projection › react-pi: streaming tail projection › 1000 stable messages | 9.67µs |  |  | 5.49µs | 9.67µs | 5 |
| react-pi-message-projection › react-pi: streaming tail projection › 5000 stable messages | 40.48µs |  |  | 17.22µs | 40.48µs | 5 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 1 chunks | 6.40µs |  |  | 4.50µs | 6.82µs | 5 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 101 chunks | 21.02µs |  |  | 12.93µs | 23.98µs | 5 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1 chunks | 62.65µs |  |  | 44.19µs | 72.45µs | 5 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1025 chunks | 264.00µs |  |  | 172.08µs | 268.99µs | 5 |
| thread-scaling › external-store thread: mount+unmount by message count › 10 messages | 7.036ms |  |  | 3.199ms | 7.036ms | 5 |
| thread-scaling › external-store thread: mount+unmount by message count › 100 messages | 46.987ms |  |  | 21.760ms | 46.987ms | 5 |
| thread-scaling › external-store thread: mount+unmount by message count › 1000 messages | 479.690ms |  |  | 307.871ms | 479.690ms | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 10 messages | 631.97µs |  |  | 236.19µs | 631.97µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 100 messages | 905.14µs |  |  | 406.67µs | 986.65µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 1000 messages | 4.223ms |  |  | 1.829ms | 4.362ms | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 10 messages | 600.08µs |  |  | 235.30µs | 661.40µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 100 messages | 1.534ms |  |  | 671.73µs | 1.608ms | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 1000 messages | 14.798ms |  |  | 5.938ms | 14.798ms | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 10 messages | 634.97µs |  |  | 215.02µs | 634.97µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 100 messages | 1.166ms |  |  | 498.95µs | 1.297ms | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 1000 messages | 8.518ms |  |  | 3.397ms | 8.518ms | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 10 messages | 338.62µs |  |  | 110.14µs | 360.55µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 100 messages | 571.26µs |  |  | 220.09µs | 571.26µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 1000 messages | 3.189ms |  |  | 1.746ms | 3.830ms | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 10 messages | 44.12µs |  |  | 11.81µs | 44.12µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 100 messages | 54.16µs |  |  | 21.10µs | 55.47µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 1000 messages | 307.10µs |  |  | 134.10µs | 313.00µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 10 messages | 864.21µs |  |  | 299.59µs | 874.35µs | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 100 messages | 1.291ms |  |  | 495.15µs | 1.327ms | 5 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 1000 messages | 7.767ms |  |  | 3.737ms | 7.767ms | 5 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 1000 bytes | 255.86µs |  |  | 132.91µs | 258.71µs | 5 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 10000 bytes | 2.200ms |  |  | 1.222ms | 2.200ms | 5 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 5000 bytes | 1.111ms |  |  | 611.52µs | 1.111ms | 5 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 1000 bytes | 311.25µs |  |  | 166.72µs | 312.24µs | 5 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 10000 bytes | 2.568ms |  |  | 1.478ms | 2.596ms | 5 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 5000 bytes | 1.304ms |  |  | 754.31µs | 1.317ms | 5 |
| tool-args › assistant-stream: complete accumulated arguments (single delta) › 10,000 array elements | 347.62µs |  |  | 176.58µs | 347.62µs | 5 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 array entries | 26.845ms |  |  | 13.228ms | 26.845ms | 5 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 object entries | 668.185ms |  |  | 370.501ms | 871.420ms | 5 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 1000 bytes | 238.45µs |  |  | 127.82µs | 240.11µs | 5 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 10000 bytes | 1.864ms |  |  | 1.059ms | 1.870ms | 5 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 5000 bytes | 949.31µs |  |  | 538.92µs | 965.95µs | 5 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 10000 bytes | 207.39µs |  |  | 95.54µs | 207.39µs | 5 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 50000 bytes | 941.47µs |  |  | 434.86µs | 941.47µs | 5 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 10000 bytes | 233.28µs |  |  | 106.43µs | 233.28µs | 5 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 50000 bytes | 1.014ms |  |  | 482.53µs | 1.014ms | 5 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRoot | 3.485ms |  |  | 1.853ms | 3.615ms | 5 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootDeps | 3.479ms |  |  | 1.865ms | 3.632ms | 5 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootStable | 3.461ms |  |  | 1.780ms | 3.586ms | 5 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › react | 3.734ms |  |  | 1.739ms | 3.806ms | 5 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › tapRoot | 2.208ms |  |  | 1.085ms | 2.208ms | 5 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRoot | 3.331ms |  |  | 1.648ms | 3.357ms | 5 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootDeps | 3.327ms |  |  | 1.629ms | 3.333ms | 5 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootStable | 243.53µs |  |  | 134.31µs | 244.15µs | 5 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › react | 144.85µs |  |  | 77.99µs | 146.65µs | 5 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › tapRoot | 1.729ms |  |  | 878.82µs | 1.785ms | 5 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › deps | 1.998ms |  |  | 914.84µs | 1.998ms | 5 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › no-deps | 2.148ms |  |  | 988.22µs | 2.148ms | 5 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › deps | 54.06µs |  |  | 26.84µs | 54.06µs | 5 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › no-deps | 54.41µs |  |  | 28.59µs | 54.41µs | 5 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › deps | 71.07µs |  |  | 39.26µs | 71.07µs | 5 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › no-deps | 1.548ms |  |  | 726.77µs | 1.549ms | 5 |

informational; points come from different runners of the same class, so read trends, not single deltas.
