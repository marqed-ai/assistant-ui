## aui-perf nightly record

_4 points · 2026-12-03T03:57:53.205Z to 2026-12-06T13:39:32.987Z · latest runner: AMD EPYC 7763 64-Core Processor · Node v26.13.0_

| bench | latest | Δ7d | Δ30d | min | max | points |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 chunks from one source stream | 844.47µs |  |  | 432.02µs | 844.47µs | 4 |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 controller.enqueue calls | 1.250ms |  |  | 670.82µs | 1.250ms | 4 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 16 deltas × 250 chars | 55.24µs |  |  | 29.38µs | 55.24µs | 4 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 250 deltas × 16 chars | 621.00µs |  |  | 342.30µs | 621.00µs | 4 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 4000 deltas × 1 char (per-token) | 9.702ms |  |  | 5.363ms | 9.702ms | 4 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 100 deltas | 271.90µs |  |  | 142.85µs | 271.90µs | 4 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 1000 deltas | 2.440ms |  |  | 1.321ms | 2.440ms | 4 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 4000 deltas | 9.619ms |  |  | 5.344ms | 9.619ms | 4 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 100 deltas | 9.64µs |  |  | 5.19µs | 9.64µs | 4 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 1000 deltas | 85.78µs |  |  | 43.11µs | 85.78µs | 4 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 4000 deltas | 340.68µs |  |  | 167.52µs | 340.68µs | 4 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 128 parts, distinct providers (stress) | 138.11µs |  |  | 49.75µs | 138.11µs | 4 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 16 parts, one repeated provider | 83.92µs |  |  | 24.96µs | 83.92µs | 4 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 2 parts, one repeated provider | 84.74µs |  |  | 26.33µs | 84.74µs | 4 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 512 parts, distinct providers (stress) | 314.40µs |  |  | 141.61µs | 316.74µs | 4 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 10 static tools | 73.87µs |  |  | 38.30µs | 73.87µs | 4 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 100 static tools | 678.92µs |  |  | 397.80µs | 678.92µs | 4 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 10 static tools | 9.76µs |  |  | 5.02µs | 9.76µs | 4 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 100 static tools | 82.38µs |  |  | 40.35µs | 82.38µs | 4 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 100 deltas | 748.71µs |  |  | 368.74µs | 748.71µs | 4 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 1000 deltas | 6.013ms |  |  | 3.259ms | 6.013ms | 4 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 4000 deltas | 23.488ms |  |  | 12.879ms | 23.488ms | 4 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 100 parts | 4.101ms |  |  | 1.959ms | 4.101ms | 4 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 2000 parts | 100.985ms |  |  | 61.532ms | 100.985ms | 4 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 500 parts | 18.039ms |  |  | 10.477ms | 18.039ms | 4 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 100 deltas | 346.59µs |  |  | 189.97µs | 346.59µs | 4 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 1000 deltas | 3.298ms |  |  | 1.846ms | 3.298ms | 4 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 4000 deltas | 13.159ms |  |  | 7.358ms | 13.159ms | 4 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 1000 messages, 6-part replies | 274.65µs |  |  | 137.22µs | 274.65µs | 4 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 5000 messages, 20-part replies | 2.021ms |  |  | 819.42µs | 2.208ms | 4 |
| external-message-conversion › core: external message reasoning continuations › 100 matches | 68.43µs |  |  | 32.43µs | 68.43µs | 4 |
| external-message-conversion › core: external message reasoning continuations › 1000 matches | 696.91µs |  |  | 336.71µs | 696.91µs | 4 |
| external-message-conversion › core: external message reasoning continuations › 5000 matches | 3.652ms |  |  | 1.810ms | 3.652ms | 4 |
| external-message-conversion › core: external message tool results › 100 matches | 81.70µs |  |  | 37.34µs | 81.70µs | 4 |
| external-message-conversion › core: external message tool results › 1000 matches | 817.73µs |  |  | 377.06µs | 817.73µs | 4 |
| external-message-conversion › core: external message tool results › 5000 matches | 4.250ms |  |  | 1.985ms | 4.250ms | 4 |
| external-message-conversion › core: external message unique tool calls › 100 matches | 42.73µs |  |  | 19.50µs | 42.73µs | 4 |
| external-message-conversion › core: external message unique tool calls › 1000 matches | 422.86µs |  |  | 189.38µs | 422.86µs | 4 |
| external-message-conversion › core: external message unique tool calls › 5000 matches | 2.205ms |  |  | 1.011ms | 2.205ms | 4 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 1 text parts | 0.26µs |  |  | 0.14µs | 0.26µs | 4 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 10 text parts | 0.46µs |  |  | 0.24µs | 0.46µs | 4 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 100 text parts | 2.44µs |  |  | 1.41µs | 2.44µs | 4 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 1 tool calls | 0.67µs |  |  | 0.36µs | 0.67µs | 4 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 10 tool calls | 3.50µs |  |  | 1.61µs | 3.50µs | 4 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 100 tool calls | 31.80µs |  |  | 14.30µs | 31.80µs | 4 |
| interactable-array-patches › core: id-keyed interactable array patches › 1000 items and patches | 144.65µs |  |  | 84.67µs | 144.65µs | 4 |
| interactable-array-patches › core: id-keyed interactable array patches › 5000 items and patches | 835.03µs |  |  | 428.85µs | 849.50µs | 4 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tilde runs on one line | 2.799ms |  |  | 1.328ms | 2.825ms | 4 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tildes after prose | 206.84µs |  |  | 96.83µs | 211.28µs | 4 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 triple-backtick spans on one line | 3.681ms |  |  | 1.735ms | 3.681ms | 4 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 5,000 code spans in one paragraph | 492.66µs |  |  | 244.82µs | 492.66µs | 4 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, mixed message, 100 sections | 711.68µs |  |  | 350.75µs | 711.68µs | 4 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tilde runs on one line | 7.608ms |  |  | 3.732ms | 8.281ms | 4 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tildes after prose | 933.97µs |  |  | 435.56µs | 1.016ms | 4 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 triple-backtick spans on one line | 24.815ms |  |  | 10.308ms | 24.815ms | 4 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 5,000 code spans in one paragraph | 3.633ms |  |  | 1.723ms | 3.633ms | 4 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, mixed message, 100 sections | 2.778ms |  |  | 1.346ms | 2.778ms | 4 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown | 3.231ms |  |  | 1.496ms | 3.231ms | 4 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown deferred | 3.409ms |  |  | 1.636ms | 3.409ms | 4 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown | 22.075ms |  |  | 10.839ms | 22.075ms | 4 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown deferred | 23.279ms |  |  | 12.120ms | 23.279ms | 4 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 1 paragraphs | 1.628ms |  |  | 826.77µs | 1.736ms | 4 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 10 paragraphs | 3.239ms |  |  | 1.458ms | 3.239ms | 4 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 50 paragraphs | 10.290ms |  |  | 5.412ms | 10.290ms | 4 |
| markdown-streaming › react-markdown: the same token with defer on › 1 paragraphs deferred | 1.808ms |  |  | 1.446ms | 1.827ms | 4 |
| markdown-streaming › react-markdown: the same token with defer on › 10 paragraphs deferred | 2.867ms |  |  | 1.441ms | 2.867ms | 4 |
| markdown-streaming › react-markdown: the same token with defer on › 50 paragraphs deferred | 8.739ms |  |  | 4.438ms | 8.739ms | 4 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 1000 character argument in 16-character deltas | 323.73µs |  |  | 179.45µs | 323.73µs | 4 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 10000 character argument in 16-character deltas | 2.586ms |  |  | 1.471ms | 2.651ms | 4 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 500 short object entries in 16-character deltas | 296.982ms |  |  | 144.676ms | 296.982ms | 4 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 50000 character argument in 16-character deltas | 12.446ms |  |  | 7.323ms | 12.658ms | 4 |
| react-pi-message-projection › react-pi: streaming tail projection › 10 stable messages | 2.25µs |  |  | 1.21µs | 2.25µs | 4 |
| react-pi-message-projection › react-pi: streaming tail projection › 1000 stable messages | 9.59µs |  |  | 5.49µs | 9.59µs | 4 |
| react-pi-message-projection › react-pi: streaming tail projection › 5000 stable messages | 39.85µs |  |  | 17.22µs | 39.85µs | 4 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 1 chunks | 6.42µs |  |  | 4.50µs | 6.82µs | 4 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 101 chunks | 20.73µs |  |  | 12.93µs | 23.98µs | 4 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1 chunks | 62.41µs |  |  | 44.19µs | 72.45µs | 4 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1025 chunks | 268.99µs |  |  | 172.08µs | 268.99µs | 4 |
| thread-scaling › external-store thread: mount+unmount by message count › 10 messages | 6.964ms |  |  | 3.199ms | 6.964ms | 4 |
| thread-scaling › external-store thread: mount+unmount by message count › 100 messages | 46.126ms |  |  | 21.760ms | 46.126ms | 4 |
| thread-scaling › external-store thread: mount+unmount by message count › 1000 messages | 469.273ms |  |  | 307.871ms | 469.273ms | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 10 messages | 623.80µs |  |  | 236.19µs | 623.80µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 100 messages | 986.65µs |  |  | 406.67µs | 986.65µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 1000 messages | 4.362ms |  |  | 1.829ms | 4.362ms | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 10 messages | 661.40µs |  |  | 235.30µs | 661.40µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 100 messages | 1.467ms |  |  | 671.73µs | 1.608ms | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 1000 messages | 13.221ms |  |  | 5.938ms | 13.221ms | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 10 messages | 617.34µs |  |  | 215.02µs | 617.34µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 100 messages | 1.102ms |  |  | 498.95µs | 1.297ms | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 1000 messages | 7.657ms |  |  | 3.397ms | 7.657ms | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 10 messages | 360.55µs |  |  | 110.14µs | 360.55µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 100 messages | 558.21µs |  |  | 220.09µs | 558.21µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 1000 messages | 3.087ms |  |  | 1.746ms | 3.830ms | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 10 messages | 42.82µs |  |  | 11.81µs | 42.82µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 100 messages | 55.47µs |  |  | 21.10µs | 55.47µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 1000 messages | 313.00µs |  |  | 134.10µs | 313.00µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 10 messages | 874.35µs |  |  | 299.59µs | 874.35µs | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 100 messages | 1.327ms |  |  | 495.15µs | 1.327ms | 4 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 1000 messages | 7.724ms |  |  | 3.737ms | 7.724ms | 4 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 1000 bytes | 258.71µs |  |  | 132.91µs | 258.71µs | 4 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 10000 bytes | 2.195ms |  |  | 1.222ms | 2.195ms | 4 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 5000 bytes | 1.109ms |  |  | 611.52µs | 1.109ms | 4 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 1000 bytes | 312.24µs |  |  | 166.72µs | 312.24µs | 4 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 10000 bytes | 2.596ms |  |  | 1.478ms | 2.596ms | 4 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 5000 bytes | 1.317ms |  |  | 754.31µs | 1.317ms | 4 |
| tool-args › assistant-stream: complete accumulated arguments (single delta) › 10,000 array elements | 345.14µs |  |  | 176.58µs | 345.14µs | 4 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 array entries | 26.187ms |  |  | 13.228ms | 26.187ms | 4 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 object entries | 656.575ms |  |  | 370.501ms | 871.420ms | 4 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 1000 bytes | 240.11µs |  |  | 127.82µs | 240.11µs | 4 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 10000 bytes | 1.870ms |  |  | 1.059ms | 1.870ms | 4 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 5000 bytes | 965.95µs |  |  | 538.92µs | 965.95µs | 4 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 10000 bytes | 205.87µs |  |  | 95.54µs | 205.87µs | 4 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 50000 bytes | 935.98µs |  |  | 434.86µs | 935.98µs | 4 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 10000 bytes | 230.77µs |  |  | 106.43µs | 230.77µs | 4 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 50000 bytes | 1.007ms |  |  | 482.53µs | 1.007ms | 4 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRoot | 3.615ms |  |  | 1.853ms | 3.615ms | 4 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootDeps | 3.632ms |  |  | 1.865ms | 3.632ms | 4 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootStable | 3.586ms |  |  | 1.780ms | 3.586ms | 4 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › react | 3.806ms |  |  | 1.739ms | 3.806ms | 4 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › tapRoot | 2.204ms |  |  | 1.085ms | 2.204ms | 4 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRoot | 3.357ms |  |  | 1.648ms | 3.357ms | 4 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootDeps | 3.333ms |  |  | 1.629ms | 3.333ms | 4 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootStable | 243.24µs |  |  | 134.31µs | 244.15µs | 4 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › react | 146.65µs |  |  | 77.99µs | 146.65µs | 4 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › tapRoot | 1.785ms |  |  | 878.82µs | 1.785ms | 4 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › deps | 1.971ms |  |  | 914.84µs | 1.971ms | 4 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › no-deps | 2.078ms |  |  | 988.22µs | 2.078ms | 4 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › deps | 52.80µs |  |  | 26.84µs | 52.80µs | 4 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › no-deps | 53.69µs |  |  | 28.59µs | 53.69µs | 4 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › deps | 69.13µs |  |  | 39.26µs | 69.13µs | 4 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › no-deps | 1.549ms |  |  | 726.77µs | 1.549ms | 4 |

informational; points come from different runners of the same class, so read trends, not single deltas.
