# React Native Markdown benchmark

Generated 2026-12-03.

- Machine: Apple M4 Pro, 12 cores, 48 GB RAM (darwin 25.6.0)
- Node: v24.23.0, NODE_ENV=test (React development build, Jest + test-renderer)
- Versions: @phytech/react-native-markdown@0.1.0, react-native-markdown-display@7.0.2, react-native-marked@8.3.4, react-native-markdown-renderer@4.1.1, react@19.3.0, react-native@0.88.1, test-renderer@1.3.1, jest@30.5.2

- Documents: 2k = 2426 chars, 8k = 8012 chars, 32k = 32220 chars; streaming chunk = 20 chars

## 1. Parse a complete document (median of 30 runs, lower is better)

| Parser                                      |      2k |      8k |     32k | 32k time vs ours |
| :------------------------------------------ | ------: | ------: | ------: | ---------------: |
| @phytech/react-native-markdown (full parse) | 0.21 ms | 0.66 ms | 2.13 ms |             1.0x |
| react-native-markdown-display               | 0.23 ms | 0.63 ms | 2.23 ms |             1.0x |
| react-native-marked (lexer only)            | 0.13 ms | 0.34 ms | 1.25 ms |             0.6x |
| react-native-markdown-renderer              | 0.24 ms | 0.63 ms | 2.34 ms |             1.1x |
| marked.lexer (raw, gfm)                     | 0.10 ms | 0.30 ms | 1.13 ms |             0.5x |
| markdown-it 14 .parse (raw)                 | 0.06 ms | 0.17 ms | 0.70 ms |             0.3x |

## 2. Streaming parse: the text grows by 20 chars and is parsed after every chunk

### 2k (122 chunks, median of 10 passes)

| Parser                                       |   Total | Per chunk mean | Per chunk p95 | Total vs incremental |
| :------------------------------------------- | ------: | -------------: | ------------: | -------------------: |
| @phytech/react-native-markdown (full parse)  | 10.1 ms |        0.08 ms |       0.15 ms |                 3.7x |
| @phytech/react-native-markdown (incremental) | 2.74 ms |        0.02 ms |       0.05 ms |                 1.0x |
| react-native-markdown-display                | 12.4 ms |        0.10 ms |       0.18 ms |                 4.5x |
| react-native-marked (lexer only)             | 6.52 ms |        0.05 ms |       0.10 ms |                 2.4x |
| react-native-markdown-renderer               | 13.0 ms |        0.11 ms |       0.19 ms |                 4.8x |

### 8k (401 chunks, median of 5 passes)

| Parser                                       |   Total | Per chunk mean | Per chunk p95 | Total vs incremental |
| :------------------------------------------- | ------: | -------------: | ------------: | -------------------: |
| @phytech/react-native-markdown (full parse)  | 98.0 ms |        0.25 ms |       0.48 ms |                10.4x |
| @phytech/react-native-markdown (incremental) | 9.45 ms |        0.02 ms |       0.05 ms |                 1.0x |
| react-native-markdown-display                |  116 ms |        0.30 ms |       0.58 ms |                12.3x |
| react-native-marked (lexer only)             | 64.8 ms |        0.17 ms |       0.33 ms |                 6.9x |
| react-native-markdown-renderer               |  133 ms |        0.33 ms |       0.62 ms |                14.1x |

### 32k (1611 chunks, median of 3 passes)

| Parser                                       |   Total | Per chunk mean | Per chunk p95 | Total vs incremental |
| :------------------------------------------- | ------: | -------------: | ------------: | -------------------: |
| @phytech/react-native-markdown (full parse)  | 1529 ms |        0.94 ms |       1.78 ms |                24.2x |
| @phytech/react-native-markdown (incremental) | 63.2 ms |        0.04 ms |       0.07 ms |                 1.0x |
| react-native-markdown-display                | 1814 ms |        1.13 ms |       2.11 ms |                28.7x |
| react-native-marked (lexer only)             |  970 ms |        0.60 ms |       1.13 ms |                15.3x |
| react-native-markdown-renderer               | 1883 ms |        1.19 ms |       2.16 ms |                29.8x |

## 3. Initial render of a complete document (median of 10 mounts)

| Renderer                                        |      2k |      8k |     32k | Components rendered (32k) |
| :---------------------------------------------- | ------: | ------: | ------: | ------------------------: |
| @phytech/react-native-markdown                  | 3.18 ms | 6.29 ms | 24.8 ms |                      4583 |
| @phytech/react-native-markdown, highlighter off | 1.51 ms | 4.79 ms | 18.7 ms |                      3907 |
| react-native-markdown-display                   | 2.18 ms | 6.12 ms | 23.5 ms |                      2510 |
| react-native-marked                             | 2.20 ms | 6.35 ms | 25.2 ms |                      3874 |
| react-native-markdown-renderer                  | 1.53 ms | 4.91 ms | 20.5 ms |                      2655 |

## 4. Streaming render: the component re-renders after every 20-char chunk

### 2k (122 chunks, median of 3 passes)

| Renderer                                                  |   Total | Per chunk mean | Per chunk p95 | Components rendered per chunk | Components rendered total |
| :-------------------------------------------------------- | ------: | -------------: | ------------: | ----------------------------: | ------------------------: |
| @phytech/react-native-markdown                            | 30.9 ms |        0.28 ms |       0.51 ms |                            26 |                      3167 |
| @phytech/react-native-markdown streaming                  | 21.7 ms |        0.18 ms |       0.39 ms |                            26 |                      3152 |
| @phytech/react-native-markdown streaming, highlighter off | 18.7 ms |        0.16 ms |       0.39 ms |                            22 |                      2723 |
| react-native-markdown-display                             |  181 ms |        1.48 ms |       3.12 ms |                           117 |                     14221 |
| react-native-marked                                       |  148 ms |        1.21 ms |       2.09 ms |                           175 |                     21374 |
| react-native-markdown-renderer                            |  115 ms |        1.00 ms |       2.23 ms |                           122 |                     14840 |

### 8k (401 chunks, median of 2 passes)

| Renderer                                                  |   Total | Per chunk mean | Per chunk p95 | Components rendered per chunk | Components rendered total |
| :-------------------------------------------------------- | ------: | -------------: | ------------: | ----------------------------: | ------------------------: |
| @phytech/react-native-markdown                            |  178 ms |        0.46 ms |       0.79 ms |                            26 |                     10310 |
| @phytech/react-native-markdown streaming                  | 93.2 ms |        0.23 ms |       0.47 ms |                            26 |                     10227 |
| @phytech/react-native-markdown streaming, highlighter off | 85.4 ms |        0.25 ms |       0.55 ms |                            22 |                      8666 |
| react-native-markdown-display                             | 1534 ms |        3.83 ms |       7.60 ms |                           330 |                    132509 |
| react-native-marked                                       | 1492 ms |        3.75 ms |       7.24 ms |                           507 |                    203449 |
| react-native-markdown-renderer                            | 1163 ms |        3.05 ms |       5.78 ms |                           348 |                    139659 |

### 32k (1611 chunks, median of 1 pass)

| Renderer                                                  |    Total | Per chunk mean | Per chunk p95 | Components rendered per chunk | Components rendered total |
| :-------------------------------------------------------- | -------: | -------------: | ------------: | ----------------------------: | ------------------------: |
| @phytech/react-native-markdown                            |  2513 ms |        1.56 ms |       3.16 ms |                            25 |                     40819 |
| @phytech/react-native-markdown streaming                  |   996 ms |        0.62 ms |       1.19 ms |                            25 |                     40502 |
| @phytech/react-native-markdown streaming, highlighter off |   913 ms |        0.57 ms |       1.04 ms |                            21 |                     34518 |
| react-native-markdown-display                             | 22546 ms |        14.0 ms |       25.9 ms |                          1270 |                   2045901 |
| react-native-marked                                       | 25922 ms |        16.1 ms |       31.2 ms |                          1959 |                   3155932 |
| react-native-markdown-renderer                            | 18774 ms |        11.7 ms |       22.2 ms |                          1344 |                   2164916 |
