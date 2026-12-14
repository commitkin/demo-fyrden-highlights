# Commitkin replay for Fyrden and Pierre maintainers

[Commitkin](https://www.commitkin.com) runs Fyrden’s existing Markdown highlighting tests against [packaged Pierre Highlights snapshots](https://github.com/commitkin/demo-pierre-highlights). This independent historical comparison implies no affiliation or endorsement.

The test, Vitest configuration, highlight-languages.ts, highlight-palette.ts and fjord.ts are unchanged from [Fyrden c9f7f8dbf78a](https://github.com/nabobery/fyrden/tree/c9f7f8dbf78a10fb211939efb97b55ee078527ae/apps/web) on November 29, 2026, after the October 27 Pierre change. The original Apache 2.0 license is included. Only the five tests in apps/web/test/highlight.test.ts run. No browser, worker or coverage run is implied.

The demo replaces the pnpm workspace with a focused npm lock containing one registry copy of @pierre/highlights 0.3.0, Vite 8.3.4 and Vitest 5.0.3, pinned to the consumer’s versions. Run npm ci and npm test for the registry baseline. Commitkin substitutes the packed library at that locked location. The wrapper records paths, checksums and label counts before Vitest runs.

[Fyrden #165](https://github.com/nabobery/fyrden/pull/165) held back the update. [The standalone update](https://github.com/nabobery/fyrden/pull/195) failed [the same equality assertion](https://github.com/nabobery/fyrden/actions/runs/48490649050/job/148961130364). [Fyrden #268](https://github.com/nabobery/fyrden/pull/268) updated the list for 0.6.0 and reserved mermaid for diagrams. That wider update spans multiple changes.
