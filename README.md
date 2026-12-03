## aui-perf nightly record

_1 points · 2026-12-03T03:57:53.205Z to 2026-12-03T03:57:53.205Z · latest runner: AMD EPYC 9V45 96-Core Processor · Node v26.13.0_

| bench | latest | Δ7d | Δ30d | min | max | points |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 chunks from one source stream | 432.02µs |  |  | 432.02µs | 432.02µs | 1 |
| accumulator › assistant-stream: raw controller enqueue overhead › 10,000 controller.enqueue calls | 670.82µs |  |  | 670.82µs | 670.82µs | 1 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 16 deltas × 250 chars | 29.38µs |  |  | 29.38µs | 29.38µs | 1 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 250 deltas × 16 chars | 342.30µs |  |  | 342.30µs | 342.30µs | 1 |
| accumulator › assistant-stream: same 4000-char text, chunk size A/B › 4000 deltas × 1 char (per-token) | 5.363ms |  |  | 5.363ms | 5.363ms | 1 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 100 deltas | 142.85µs |  |  | 142.85µs | 142.85µs | 1 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 1000 deltas | 1.321ms |  |  | 1.321ms | 1.321ms | 1 |
| accumulator › assistant-stream: stream + accumulator per-delta cost (16-char deltas) › 4000 deltas | 5.344ms |  |  | 5.344ms | 5.344ms | 1 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 100 deltas | 5.19µs |  |  | 5.19µs | 5.19µs | 1 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 1000 deltas | 43.11µs |  |  | 43.11µs | 43.11µs | 1 |
| accumulator › assistant-stream: stream round trip baseline, no accumulator › 4000 deltas | 167.52µs |  |  | 167.52µs | 167.52µs | 1 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 128 parts, distinct providers (stress) | 49.75µs |  |  | 49.75µs | 49.75µs | 1 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 16 parts, one repeated provider | 24.96µs |  |  | 24.96µs | 24.96µs | 1 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 2 parts, one repeated provider | 26.33µs |  |  | 26.33µs | 26.33µs | 1 |
| ai-sdk-system-metadata › ai-sdk: system-message metadata conversion through the runtime › 512 parts, distinct providers (stress) | 141.61µs |  |  | 141.61µs | 141.61µs | 1 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 10 static tools | 38.30µs |  |  | 38.30µs | 38.30µs | 1 |
| ai-sdk-toolkit › ai-sdk: convert fresh AISDKToolkit schemas › 100 static tools | 397.80µs |  |  | 397.80µs | 397.80µs | 1 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 10 static tools | 5.02µs |  |  | 5.02µs | 5.02µs | 1 |
| ai-sdk-toolkit › ai-sdk: reuse converted AISDKToolkit schemas › 100 static tools | 40.35µs |  |  | 40.35µs | 40.35µs | 1 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 100 deltas | 368.74µs |  |  | 368.74µs | 368.74µs | 1 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 1000 deltas | 3.259ms |  |  | 3.259ms | 3.259ms | 1 |
| data-stream › assistant-stream: data stream decode (16-char deltas) › 4000 deltas | 12.879ms |  |  | 12.879ms | 12.879ms | 1 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 100 parts | 1.959ms |  |  | 1.959ms | 1.959ms | 1 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 2000 parts | 61.532ms |  |  | 61.532ms | 61.532ms | 1 |
| data-stream › assistant-stream: data stream decode + accumulate, one tool-call start per part › 500 parts | 10.477ms |  |  | 10.477ms | 10.477ms | 1 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 100 deltas | 189.97µs |  |  | 189.97µs | 189.97µs | 1 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 1000 deltas | 1.846ms |  |  | 1.846ms | 1.846ms | 1 |
| data-stream › assistant-stream: data stream encode (16-char deltas) › 4000 deltas | 7.358ms |  |  | 7.358ms | 7.358ms | 1 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 1000 messages, 6-part replies | 137.22µs |  |  | 137.22µs | 137.22µs | 1 |
| external-message-conversion › core: cached external message conversion, one streaming delta › 5000 messages, 20-part replies | 819.42µs |  |  | 819.42µs | 819.42µs | 1 |
| external-message-conversion › core: external message reasoning continuations › 100 matches | 32.43µs |  |  | 32.43µs | 32.43µs | 1 |
| external-message-conversion › core: external message reasoning continuations › 1000 matches | 336.71µs |  |  | 336.71µs | 336.71µs | 1 |
| external-message-conversion › core: external message reasoning continuations › 5000 matches | 1.810ms |  |  | 1.810ms | 1.810ms | 1 |
| external-message-conversion › core: external message tool results › 100 matches | 37.34µs |  |  | 37.34µs | 37.34µs | 1 |
| external-message-conversion › core: external message tool results › 1000 matches | 377.06µs |  |  | 377.06µs | 377.06µs | 1 |
| external-message-conversion › core: external message tool results › 5000 matches | 1.985ms |  |  | 1.985ms | 1.985ms | 1 |
| external-message-conversion › core: external message unique tool calls › 100 matches | 19.50µs |  |  | 19.50µs | 19.50µs | 1 |
| external-message-conversion › core: external message unique tool calls › 1000 matches | 189.38µs |  |  | 189.38µs | 189.38µs | 1 |
| external-message-conversion › core: external message unique tool calls › 5000 matches | 1.011ms |  |  | 1.011ms | 1.011ms | 1 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 1 text parts | 0.14µs |  |  | 0.14µs | 0.14µs | 1 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 10 text parts | 0.24µs |  |  | 0.24µs | 0.24µs | 1 |
| from-thread-message-like › core: fromThreadMessageLike text parts › 100 text parts | 1.41µs |  |  | 1.41µs | 1.41µs | 1 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 1 tool calls | 0.36µs |  |  | 0.36µs | 0.36µs | 1 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 10 tool calls | 1.61µs |  |  | 1.61µs | 1.61µs | 1 |
| from-thread-message-like › core: fromThreadMessageLike tool calls › 100 tool calls | 14.30µs |  |  | 14.30µs | 14.30µs | 1 |
| interactable-array-patches › core: id-keyed interactable array patches › 1000 items and patches | 84.67µs |  |  | 84.67µs | 84.67µs | 1 |
| interactable-array-patches › core: id-keyed interactable array patches › 5000 items and patches | 428.85µs |  |  | 428.85µs | 428.85µs | 1 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tilde runs on one line | 1.328ms |  |  | 1.328ms | 1.328ms | 1 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 tildes after prose | 96.83µs |  |  | 96.83µs | 96.83µs | 1 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 20,000 triple-backtick spans on one line | 1.735ms |  |  | 1.735ms | 1.735ms | 1 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, 5,000 code spans in one paragraph | 244.82µs |  |  | 244.82µs | 244.82µs | 1 |
| markdown-preprocess › react-markdown: preprocess › escapeCurrencyDollars, mixed message, 100 sections | 350.75µs |  |  | 350.75µs | 350.75µs | 1 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tilde runs on one line | 3.732ms |  |  | 3.732ms | 3.732ms | 1 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 tildes after prose | 435.56µs |  |  | 435.56µs | 435.56µs | 1 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 20,000 triple-backtick spans on one line | 10.308ms |  |  | 10.308ms | 10.308ms | 1 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, 5,000 code spans in one paragraph | 1.723ms |  |  | 1.723ms | 1.723ms | 1 |
| markdown-preprocess › react-markdown: preprocess › normalizeMathDelimiters, mixed message, 100 sections | 1.346ms |  |  | 1.346ms | 1.346ms | 1 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown | 1.496ms |  |  | 1.496ms | 1.496ms | 1 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 10 KB fenced Markdown deferred | 1.636ms |  |  | 1.636ms | 1.636ms | 1 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown | 10.839ms |  |  | 10.839ms | 10.839ms | 1 |
| markdown-streaming › react-markdown: one token after an unchanged fenced code block › 100 KB fenced Markdown deferred | 12.120ms |  |  | 12.120ms | 12.120ms | 1 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 1 paragraphs | 826.77µs |  |  | 826.77µs | 826.77µs | 1 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 10 paragraphs | 1.458ms |  |  | 1.458ms | 1.458ms | 1 |
| markdown-streaming › react-markdown: one token changed in the last paragraph, by message length › 50 paragraphs | 5.412ms |  |  | 5.412ms | 5.412ms | 1 |
| markdown-streaming › react-markdown: the same token with defer on › 1 paragraphs deferred | 1.446ms |  |  | 1.446ms | 1.446ms | 1 |
| markdown-streaming › react-markdown: the same token with defer on › 10 paragraphs deferred | 1.441ms |  |  | 1.441ms | 1.441ms | 1 |
| markdown-streaming › react-markdown: the same token with defer on › 50 paragraphs deferred | 4.438ms |  |  | 4.438ms | 4.438ms | 1 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 1000 character argument in 16-character deltas | 179.45µs |  |  | 179.45µs | 179.45µs | 1 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 10000 character argument in 16-character deltas | 1.471ms |  |  | 1.471ms | 1.471ms | 1 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 500 short object entries in 16-character deltas | 144.676ms |  |  | 144.676ms | 144.676ms | 1 |
| react-langgraph › react-langgraph: streamed tool argument accumulation › 50000 character argument in 16-character deltas | 7.323ms |  |  | 7.323ms | 7.323ms | 1 |
| react-pi-message-projection › react-pi: streaming tail projection › 10 stable messages | 1.21µs |  |  | 1.21µs | 1.21µs | 1 |
| react-pi-message-projection › react-pi: streaming tail projection › 1000 stable messages | 5.49µs |  |  | 5.49µs | 5.49µs | 1 |
| react-pi-message-projection › react-pi: streaming tail projection › 5000 stable messages | 17.22µs |  |  | 17.22µs | 17.22µs | 1 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 1 chunks | 4.50µs |  |  | 4.50µs | 4.50µs | 1 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 100 KiB, 101 chunks | 12.93µs |  |  | 12.93µs | 12.93µs | 1 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1 chunks | 44.19µs |  |  | 44.19µs | 44.19µs | 1 |
| sse-fragmentation › assistant-stream: fragmented SSE events › 1024 KiB, 1025 chunks | 172.08µs |  |  | 172.08µs | 172.08µs | 1 |
| thread-scaling › external-store thread: mount+unmount by message count › 10 messages | 3.199ms |  |  | 3.199ms | 3.199ms | 1 |
| thread-scaling › external-store thread: mount+unmount by message count › 100 messages | 21.760ms |  |  | 21.760ms | 21.760ms | 1 |
| thread-scaling › external-store thread: mount+unmount by message count › 1000 messages | 307.871ms |  |  | 307.871ms | 307.871ms | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 10 messages | 236.19µs |  |  | 236.19µs | 236.19µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 100 messages | 406.67µs |  |  | 406.67µs | 406.67µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › 20 message window, 1000 messages | 1.829ms |  |  | 1.829ms | 1.829ms | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 10 messages | 235.30µs |  |  | 235.30µs | 235.30µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 100 messages | 671.73µs |  |  | 671.73µs | 671.73µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages by id, 1000 messages | 5.938ms |  |  | 5.938ms | 5.938ms | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 10 messages | 215.02µs |  |  | 215.02µs | 215.02µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 100 messages | 498.95µs |  |  | 498.95µs | 498.95µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › all messages, 1000 messages | 3.397ms |  |  | 3.397ms | 3.397ms | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 10 messages | 110.14µs |  |  | 110.14µs | 110.14µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 100 messages | 220.09µs |  |  | 220.09µs | 220.09µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › provider only, 1000 messages | 1.746ms |  |  | 1.746ms | 1.746ms | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 10 messages | 11.81µs |  |  | 11.81µs | 11.81µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 100 messages | 21.10µs |  |  | 21.10µs | 21.10µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by layer › runtime only, 1000 messages | 134.10µs |  |  | 134.10µs | 134.10µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 10 messages | 299.59µs |  |  | 299.59µs | 299.59µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 100 messages | 495.15µs |  |  | 495.15µs | 495.15µs | 1 |
| thread-scaling › external-store thread: one token changed in the last message, by thread length › 1000 messages | 3.737ms |  |  | 3.737ms | 3.737ms | 1 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 1000 bytes | 132.91µs |  |  | 132.91µs | 132.91µs | 1 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 10000 bytes | 1.222ms |  |  | 1.222ms | 1.222ms | 1 |
| tool-args › assistant-stream: accumulator tool arguments (16-char deltas) › 5000 bytes | 611.52µs |  |  | 611.52µs | 611.52µs | 1 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 1000 bytes | 166.72µs |  |  | 166.72µs | 166.72µs | 1 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 10000 bytes | 1.478ms |  |  | 1.478ms | 1.478ms | 1 |
| tool-args › assistant-stream: active-reader tool arguments (16-char deltas) › 5000 bytes | 754.31µs |  |  | 754.31µs | 754.31µs | 1 |
| tool-args › assistant-stream: complete accumulated arguments (single delta) › 10,000 array elements | 176.58µs |  |  | 176.58µs | 176.58µs | 1 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 array entries | 13.228ms |  |  | 13.228ms | 13.228ms | 1 |
| tool-args › assistant-stream: dense accumulated arguments (16-char deltas) › 2,000 object entries | 370.501ms |  |  | 370.501ms | 370.501ms | 1 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 1000 bytes | 127.82µs |  |  | 127.82µs | 127.82µs | 1 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 10000 bytes | 1.059ms |  |  | 1.059ms | 1.059ms | 1 |
| tool-args › assistant-stream: execute-only tool arguments (16-char deltas) › 5000 bytes | 538.92µs |  |  | 538.92µs | 538.92µs | 1 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 10000 bytes | 95.54µs |  |  | 95.54µs | 95.54µs | 1 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › accumulator: 50000 bytes | 434.86µs |  |  | 434.86µs | 434.86µs | 1 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 10000 bytes | 106.43µs |  |  | 106.43µs | 106.43µs | 1 |
| tool-args › assistant-stream: long string arguments (4096-char deltas) › active-reader: 50000 bytes | 482.53µs |  |  | 482.53µs | 482.53µs | 1 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRoot | 1.853ms |  |  | 1.853ms | 1.853ms | 1 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootDeps | 1.865ms |  |  | 1.865ms | 1.865ms | 1 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › createTapRootStable | 1.780ms |  |  | 1.780ms | 1.780ms | 1 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › react | 1.739ms |  |  | 1.739ms | 1.739ms | 1 |
| tree › tree mount+unmount, 500 leaves x 10 hooks › tapRoot | 1.085ms |  |  | 1.085ms | 1.085ms | 1 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRoot | 1.648ms |  |  | 1.648ms | 1.648ms | 1 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootDeps | 1.629ms |  |  | 1.629ms | 1.629ms | 1 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › createTapRootStable | 134.31µs |  |  | 134.31µs | 134.31µs | 1 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › react | 77.99µs |  |  | 77.99µs | 77.99µs | 1 |
| tree › tree update: one leaf dispatch, 500 leaves x 10 hooks › tapRoot | 878.82µs |  |  | 878.82µs | 878.82µs | 1 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › deps | 914.84µs |  |  | 914.84µs | 914.84µs | 1 |
| useResources › useResources mount+unmount, 500 children x 10 hooks › no-deps | 988.22µs |  |  | 988.22µs | 988.22µs | 1 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › deps | 26.84µs |  |  | 26.84µs | 26.84µs | 1 |
| useResources › useResources: one child dispatch, 500 children x 10 hooks › no-deps | 28.59µs |  |  | 28.59µs | 28.59µs | 1 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › deps | 39.26µs |  |  | 39.26µs | 39.26µs | 1 |
| useResources › useResources: rebuild elements array, 500 children x 10 hooks › no-deps | 726.77µs |  |  | 726.77µs | 726.77µs | 1 |

informational; points come from different runners of the same class, so read trends, not single deltas.
