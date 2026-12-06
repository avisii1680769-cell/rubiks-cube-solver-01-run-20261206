# Joint-Pruned Rubik's Cube Solver

[![make.fun competition](https://img.shields.io/badge/make.fun-Rubik%27s_Cube-blue)](https://make.fun/competitions/rubiks-cube-solver-01-run-20261206)
[![make.fun runtime](https://img.shields.io/badge/make.fun-Node_22-green)](https://make.fun)
[![make.fun license](https://img.shields.io/badge/make.fun-MIT-orange)](LICENSE)

A deterministic Kociemba two-phase solver, improving our previous solver with an exact joint twist/flip pruning table, projected slice transitions and short-circuit pruning checks. The MIT cubie/coordinate core and upstream authors are credited in NOTICE.

Each cube gets a valid fallback solution, followed by six deterministic views: three axis relabellings of the cube and its inverse. Each view receives at most 5,500,000 search nodes and must improve the current best length. Every decoded candidate is replayed before writing. Search uses fixed node counts, never time or randomness.

The complete, input-independent twist/flip distance table has 4,478,976 entries and is shipped as `twist-flip.deflate` (960,891 bytes). It contains no practice cubes or solutions. Rebuild it offline with `node build-pruning.mjs`; normal execution only decompresses it. Other move/pruning tables are built once in memory. The repository fits the 1 MiB limit.

December 6 practice set: **716,323 / 1,000,000**, all 10 cubes solved; house baseline **585,405**. This is a public practice result, not a prediction for the unknown final set.

Run with Node 22.23 or later:

```sh
node main.ts
```

Reads `/input/<id>/cube.txt`, writes `/output/<id>/solution.txt`. `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` override only these paths for local grading. No packages, network, external code, clocks or runtime secrets are used.
