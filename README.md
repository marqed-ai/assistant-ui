## aui-perf nightly record

_2 points · 2026-12-03T03:57:53.205Z to 2026-12-04T05:22:40.977Z · latest runner: AMD EPYC 9V74 80-Core Processor · Node v26.13.0_

| bench | latest | Δ7d | Δ30d | min | max | points |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 chunks from one source stream | 690.37µs |  |  | 432.02µs | 690.37µs | 2 |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 controller.enqueue calls | 1.042ms |  |  | 670.82µs | 1.042ms | 2 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 16 deltas × 250 chars | 43.35µs |  |  | 29.38µs | 43.35µs | 2 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 250 deltas × 16 chars | 501.78µs |  |  | 342.30µs | 501.78µs | 2 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 4000 deltas × 1 char (per-token) | 7.753ms |  |  | 5.363ms | 7.753ms | 2 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 100 deltas | 210.40µs |  |  | 142.85µs | 210.40µs | 2 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 1000 deltas | 1.951ms |  |  | 1.321ms | 1.951ms | 2 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 4000 deltas | 7.733ms |  |  | 5.344ms | 7.733ms | 2 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 100 deltas | 8.09µs |  |  | 5.19µs | 8.09µs | 2 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 1000 deltas | 69.32µs |  |  | 43.11µs | 69.32µs | 2 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 4000 deltas | 269.49µs |  |  | 167.52µs | 269.49µs | 2 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 128 parts, distinct providers (stress) | 82.18µs |  |  | 49.75µs | 82.18µs | 2 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 16 parts, one repeated provider | 45.78µs |  |  | 24.96µs | 45.78µs | 2 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 2 parts, one repeated provider | 44.02µs |  |  | 26.33µs | 44.02µs | 2 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 512 parts, distinct providers (stress) | 247.00µs |  |  | 141.61µs | 247.00µs | 2 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 10 static tools | 52.84µs |  |  | 38.30µs | 52.84µs | 2 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 100 static tools | 517.10µs |  |  | 397.80µs | 517.10µs | 2 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 10 static tools | 7.45µs |  |  | 5.02µs | 7.45µs | 2 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 100 static tools | 60.13µs |  |  | 40.35µs | 60.13µs | 2 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 100 deltas | 595.09µs |  |  | 368.74µs | 595.09µs | 2 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 1000 deltas | 5.051ms |  |  | 3.259ms | 5.051ms | 2 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 4000 deltas | 19.936ms |  |  | 12.879ms | 19.936ms | 2 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 100 parts | 2.919ms |  |  | 1.959ms | 2.919ms | 2 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 2000 parts | 86.738ms |  |  | 61.532ms | 86.738ms | 2 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 500 parts | 14.476ms |  |  | 10.477ms | 14.476ms | 2 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 100 deltas | 287.93µs |  |  | 189.97µs | 287.93µs | 2 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 1000 deltas | 2.794ms |  |  | 1.846ms | 2.794ms | 2 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 4000 deltas | 10.937ms |  |  | 7.358ms | 10.937ms | 2 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 1000 messages, 6-part replies | 214.45µs |  |  | 137.22µs | 214.45µs | 2 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 5000 messages, 20-part replies | 1.614ms |  |  | 819.42µs | 1.614ms | 2 |
| external-message-conversion › core: external message reasoning continuations › 100 matches | 50.05µs |  |  | 32.43µs | 50.05µs | 2 |
| external-message-conversion › core: external message reasoning continuations › 1000 matches | 503.33µs |  |  | 336.71µs | 503.33µs | 2 |
| external-message-conversion › core: external message reasoning continuations › 5000 matches | 2.677ms |  |  | 1.810ms | 2.677ms | 2 |
| external-message-conversion › core: external message tool results › 100 matches | 59.76µs |  |  | 37.34µs | 59.76µs | 2 |
| external-message-conversion › core: external message tool results › 1000 matches | 602.31µs |  |  | 377.06µs | 602.31µs | 2 |
| external-message-conversion › core: external message tool results › 5000 matches | 3.149ms |  |  | 1.985ms | 3.149ms | 2 |
| external-message-conversion › core: external message unique tool calls › 100 matches | 31.87µs |  |  | 19.50µs | 31.87µs | 2 |
| external-message-conversion › core: external message unique tool calls › 1000 matches | 299.69µs |  |  | 189.38µs | 299.69µs | 2 |
| external-message-conversion › core: external message unique tool calls › 5000 matches | 1.639ms |  |  | 1.011ms | 1.639ms | 2 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 1 text parts | 0.22µs |  |  | 0.14µs | 0.22µs | 2 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 10 text parts | 0.37µs |  |  | 0.24µs | 0.37µs | 2 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 100 text parts | 2.11µs |  |  | 1.41µs | 2.11µs | 2 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 1 tool calls | 0.49µs |  |  | 0.36µs | 0.49µs | 2 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 10 tool calls | 2.51µs |  |  | 1.61µs | 2.51µs | 2 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 100 tool calls | 22.85µs |  |  | 14.30µs | 22.85µs | 2 |
| interactable-array-patches › core: id-keyed interactable array patches › 1000 items and patches | 114.06µs |  |  | 84.67µs | 114.06µs | 2 |
| interactable-array-patches › core: id-keyed interactable array patches › 5000 items and patches | 586.95µs |  |  | 428.85µs | 586.95µs | 2 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tilde runs on one line | 2.112ms |  |  | 1.328ms | 2.112ms | 2 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tildes after prose | 160.86µs |  |  | 96.83µs | 160.86µs | 2 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 triple-backtick spans on one line | 2.749ms |  |  | 1.735ms | 2.749ms | 2 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 5,000 code spans in one paragraph | 357.10µs |  |  | 244.82µs | 357.10µs | 2 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, mixed message, 100 sections | 506.48µs |  |  | 350.75µs | 506.48µs | 2 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tilde runs on one line | 6.120ms |  |  | 3.732ms | 6.120ms | 2 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tildes after prose | 760.71µs |  |  | 435.56µs | 760.71µs | 2 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 triple-backtick spans on one line | 16.371ms |  |  | 10.308ms | 16.371ms | 2 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 5,000 code spans in one paragraph | 2.732ms |  |  | 1.723ms | 2.732ms | 2 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, mixed message, 100 sections | 1.936ms |  |  | 1.346ms | 1.936ms | 2 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown | 2.370ms |  |  | 1.496ms | 2.370ms | 2 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown deferred | 2.452ms |  |  | 1.636ms | 2.452ms | 2 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown | 16.702ms |  |  | 10.839ms | 16.702ms | 2 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown deferred | 17.903ms |  |  | 12.120ms | 17.903ms | 2 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 1 paragraphs | 1.095ms |  |  | 826.77µs | 1.095ms | 2 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 10 paragraphs | 2.245ms |  |  | 1.458ms | 2.245ms | 2 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 50 paragraphs | 7.508ms |  |  | 5.412ms | 7.508ms | 2 |
| markdown-streaming › react-markdown: the same token with defer on › 1 paragraphs deferred | 1.731ms |  |  | 1.446ms | 1.731ms | 2 |
| markdown-streaming › react-markdown: the same token with defer on › 10 paragraphs deferred | 2.137ms |  |  | 1.441ms | 2.137ms | 2 |
| markdown-streaming › react-markdown: the same token with defer on › 50 paragraphs deferred | 6.543ms |  |  | 4.438ms | 6.543ms | 2 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 1000 character argument in 16-character deltas | 245.59µs |  |  | 179.45µs | 245.59µs | 2 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 10000 character argument in 16-character deltas | 2.078ms |  |  | 1.471ms | 2.078ms | 2 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 500 short object entries in 16-character deltas | 208.091ms |  |  | 144.676ms | 208.091ms | 2 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 50000 character argument in 16-character deltas | 10.428ms |  |  | 7.323ms | 10.428ms | 2 |
| react-pi-message-projection › react-pi: streaming tail projection › 10 stable messages | 1.78µs |  |  | 1.21µs | 1.78µs | 2 |
| react-pi-message-projection › react-pi: streaming tail projection › 1000 stable messages | 8.97µs |  |  | 5.49µs | 8.97µs | 2 |
| react-pi-message-projection › react-pi: streaming tail projection › 5000 stable messages | 34.49µs |  |  | 17.22µs | 34.49µs | 2 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 1 chunks | 6.51µs |  |  | 4.50µs | 6.51µs | 2 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 101 chunks | 19.45µs |  |  | 12.93µs | 19.45µs | 2 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1 chunks | 72.45µs |  |  | 44.19µs | 72.45µs | 2 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1025 chunks | 234.11µs |  |  | 172.08µs | 234.11µs | 2 |
| thread-scaling › external-store thread: mount+unmount by message count › 10 messages | 4.570ms |  |  | 3.199ms | 4.570ms | 2 |
| thread-scaling › external-store thread: mount+unmount by message count › 100 messages | 29.549ms |  |  | 21.760ms | 29.549ms | 2 |
| thread-scaling › external-store thread: mount+unmount by message count › 1000 messages | 375.317ms |  |  | 307.871ms | 375.317ms | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 10 messages | 418.69µs |  |  | 236.19µs | 418.69µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 100 messages | 665.87µs |  |  | 406.67µs | 665.87µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 1000 messages | 3.272ms |  |  | 1.829ms | 3.272ms | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 10 messages | 423.77µs |  |  | 235.30µs | 423.77µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 100 messages | 1.180ms |  |  | 671.73µs | 1.180ms | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 1000 messages | 9.976ms |  |  | 5.938ms | 9.976ms | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 10 messages | 404.29µs |  |  | 215.02µs | 404.29µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 100 messages | 788.88µs |  |  | 498.95µs | 788.88µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 1000 messages | 5.849ms |  |  | 3.397ms | 5.849ms | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 10 messages | 222.59µs |  |  | 110.14µs | 222.59µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 100 messages | 408.44µs |  |  | 220.09µs | 408.44µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 1000 messages | 2.403ms |  |  | 1.746ms | 2.403ms | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 10 messages | 19.64µs |  |  | 11.81µs | 19.64µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 100 messages | 32.27µs |  |  | 21.10µs | 32.27µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 1000 messages | 212.02µs |  |  | 134.10µs | 212.02µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 10 messages | 514.02µs |  |  | 299.59µs | 514.02µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 100 messages | 905.85µs |  |  | 495.15µs | 905.85µs | 2 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 1000 messages | 5.855ms |  |  | 3.737ms | 5.855ms | 2 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 1000 bytes | 195.33µs |  |  | 132.91µs | 195.33µs | 2 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 10000 bytes | 1.731ms |  |  | 1.222ms | 1.731ms | 2 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 5000 bytes | 874.69µs |  |  | 611.52µs | 874.69µs | 2 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 1000 bytes | 241.23µs |  |  | 166.72µs | 241.23µs | 2 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 10000 bytes | 2.125ms |  |  | 1.478ms | 2.125ms | 2 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 5000 bytes | 1.072ms |  |  | 754.31µs | 1.072ms | 2 |
| tool-args › assistant-stream: complete accumulated arguments (single delta) › 10,000 array elements | 266.46µs |  |  | 176.58µs | 266.46µs | 2 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 array entries | 20.370ms |  |  | 13.228ms | 20.370ms | 2 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 object entries | 464.605ms |  |  | 370.501ms | 464.605ms | 2 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 1000 bytes | 187.75µs |  |  | 127.82µs | 187.75µs | 2 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 10000 bytes | 1.560ms |  |  | 1.059ms | 1.560ms | 2 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 5000 bytes | 793.94µs |  |  | 538.92µs | 793.94µs | 2 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 10000 bytes | 160.65µs |  |  | 95.54µs | 160.65µs | 2 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 50000 bytes | 750.22µs |  |  | 434.86µs | 750.22µs | 2 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 10000 bytes | 177.18µs |  |  | 106.43µs | 177.18µs | 2 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 50000 bytes | 790.98µs |  |  | 482.53µs | 790.98µs | 2 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRoot | 2.649ms |  |  | 1.853ms | 2.649ms | 2 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootDeps | 2.667ms |  |  | 1.865ms | 2.667ms | 2 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootStable | 2.582ms |  |  | 1.780ms | 2.582ms | 2 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › react | 2.648ms |  |  | 1.739ms | 2.648ms | 2 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › tapRoot | 1.723ms |  |  | 1.085ms | 1.723ms | 2 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRoot | 2.545ms |  |  | 1.648ms | 2.545ms | 2 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootDeps | 2.525ms |  |  | 1.629ms | 2.525ms | 2 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootStable | 194.10µs |  |  | 134.31µs | 194.10µs | 2 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › react | 107.22µs |  |  | 77.99µs | 107.22µs | 2 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › tapRoot | 1.333ms |  |  | 878.82µs | 1.333ms | 2 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › deps | 1.418ms |  |  | 914.84µs | 1.418ms | 2 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › no-deps | 1.484ms |  |  | 988.22µs | 1.484ms | 2 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › deps | 37.61µs |  |  | 26.84µs | 37.61µs | 2 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › no-deps | 40.06µs |  |  | 28.59µs | 40.06µs | 2 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › deps | 53.21µs |  |  | 39.26µs | 53.21µs | 2 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › no-deps | 1.121ms |  |  | 726.77µs | 1.121ms | 2 |

informational; points come from different runners of the same class, so read trends, not single deltas.
