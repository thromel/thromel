<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
  <img width="100%" src="./assets/hero-light.svg" alt="Tanzim Hossain Romel. I build developer tools and make native code faster. A commit graph shows my first merges into EF Core, TypeScript Go, RefactoringMiner, SREGym and Dafny.">
</picture>
</p>

I worked on C#/.NET backends at IQVIA for three years. Now I'm an M.Sc. student at the University of Alberta, building and testing tools for coding agents in the [U-A-Goose lab](https://u-a-goose.github.io/).

[Website](https://tanzimhromel.com/) · [CV](https://tanzimhromel.com/cv/) · [LinkedIn](https://linkedin.com/in/thromel) · [Google Scholar](https://scholar.google.com/citations?user=zHV4EU8AAAAJ) · [Email](mailto:tanzimho@ualberta.ca)

## Performance

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/bench-dark.svg">
  <img width="100%" src="./assets/bench-light.svg" alt="Median 1080p frame render time fell from 5.955 ms with Vulkan via MoltenVK to 0.696 ms with my Metal renderer. Wall time for one billion rows in C# fell from 16.2 s with mmap to 4.3 s with pread.">
</picture>
</p>

- **[AwayPad](https://github.com/thromel/awaypad)** is a PS5 Remote Play client for Apple Silicon Macs, forked from chiaki-ng. My Metal renderer reads decoded frames directly, so it skips the Vulkan upload. [How I built it](https://tanzimhromel.com/projects/chiaki-ng/)
- **[1brc-csharp](https://github.com/thromel/1brc-csharp)** solves the One Billion Row Challenge. Page faults were the bottleneck on macOS, so I switched large files from `mmap` to `pread`. [How I found it](https://tanzimhromel.com/blog/building-fast-1brc-csharp-apple-silicon/)

<sub>Frame times: 480 paired offscreen runs on an M5 Pro. The two renderers use different scaling filters. Row times: one full-size run of each input path on Apple Silicon.</sub>

## Tools I've built

| Tool | Built with | What it does |
| :-- | :-- | :-- |
| **[ctxhelm](https://github.com/thromel/ctxhelm)** | Rust, MCP | Ranks the files a coding agent should read first, using symbols, tests and Git history |
| **[HelmBench](https://github.com/thromel/helmbench)** | Rust | Measures which files an agent reads and whether it solves the task |
| **[PatchSmith](https://github.com/thromel/patchsmith)** | Python, Docker | Runs an agent's patch in a sandbox and saves the diff, logs and test results |
| **[ChannelDeck](https://github.com/thromel/channeldeck)** | Swift, AVKit | Plays IPTV on macOS with multiview and recording |

## Merged upstream

| Project | What I changed |
| :-- | :-- |
| **[RefactoringMiner](https://github.com/tsantalis/RefactoringMiner/pulls?q=author%3Athromel+is%3Amerged)** | Added an [MCP server](https://github.com/tsantalis/RefactoringMiner/pull/1063), fixed a [matcher slowdown](https://github.com/tsantalis/RefactoringMiner/pull/1085) and corrected [C++ macro locations](https://github.com/tsantalis/RefactoringMiner/pull/1171) |
| **[EF Core](https://github.com/dotnet/efcore/pulls?q=author%3Athromel+is%3Amerged)** | Added [runtime migrations](https://github.com/dotnet/efcore/pull/37415) and [`ON DELETE SET DEFAULT`](https://github.com/dotnet/efcore/pull/37380), and fixed a [reload bug](https://github.com/dotnet/efcore/pull/37560) |
| **[TypeScript Go](https://github.com/microsoft/typescript-go/pull/3314)** | Fixed a compiler bug that lost imported type aliases in generated declarations |
| **[Dafny](https://github.com/dafny-lang/dafny/pull/6637)** | Fixed a missed aliasing check in the verifier |
| **[SREGym](https://github.com/SREGym/SREGym/pulls?q=author%3Athromel+is%3Amerged)** | Turned real outages into Kubernetes benchmarks for [scheduling](https://github.com/SREGym/SREGym/pull/821) and [networking](https://github.com/SREGym/SREGym/pull/828) |

[All merged pull requests](https://github.com/pulls?q=author%3Athromel+type%3Apr+is%3Apublic+is%3Amerged+-user%3Athromel)

## Research

I study how reliable AI agents are. [Choice as an Attack](https://tanzimhromel.com/publications/romel2026shift/) (under review) tests whether hidden cues steer an agent's choices. Our [remote code execution study](https://arxiv.org/abs/2601.14163) (preprint) covers about 45,000 model repositories on five platforms.
