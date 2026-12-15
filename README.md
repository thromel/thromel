<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: reduce)" srcset="./assets/river-night-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/river-day-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/river-night.svg">
  <img width="100%" alt="Thromel Arcade. A pixel-art boat on the river in Dhaka and a train crossing the bridge in Edmonton." src="./assets/river-day.svg">
</picture>
</p>

<p align="center">
  <a href="https://tanzimhromel.com/arcade/branch-hop/"><img width="49%" src="./assets/play-hop.svg" alt="Play Branch Hop. Jump over bugs as a pixel goose."></a>
  <a href="https://tanzimhromel.com/arcade/memory-bits/"><img width="49%" src="./assets/play-memory.svg" alt="Play Memory Bits. Find six pairs of pixel sprites."></a>
</p>

<h2 align="center">Tanzim Hossain Romel</h2>

<p align="center">
  I’m an M.Sc. student in the <a href="https://u-a-goose.github.io/">U-A-Goose lab</a> at the University of Alberta.<br>
  I build tools to see which files a coding agent reads and how those choices affect its patches.
</p>

<p align="center">
  <a href="https://tanzimhromel.com/">Portfolio</a> ·
  <a href="https://tanzimhromel.com/publications/">Research</a> ·
  <a href="https://scholar.google.com/citations?user=zHV4EU8AAAAJ">Scholar</a> ·
  <a href="https://linkedin.com/in/thromel">LinkedIn</a> ·
  <a href="mailto:tanzimho@ualberta.ca">Email</a>
</p>

## <img src="./assets/console.svg" width="30" alt=""> <img src="./assets/bonus.svg" height="24" alt="Bonus round">

A red bug has slipped into the arcade. Which shelf is it on?

<img src="./assets/bug-hunt.svg" width="100%" alt="Three shelves of pixel collectibles labeled A, B and C. Find the tiny red creature with antennae.">

<details>
<summary><b>A</b> · Left shelf</summary>

That red sprite is a heart. The bug has legs and antennae.

</details>

<details>
<summary><b>B</b> · Middle shelf</summary>

Wrong shelf. The bug is hiding near something you can read.

</details>

<details>
<summary><b>C</b> · Right shelf</summary>

**+100 XP** · You found it on the lower shelf, between the steaming mug and the plant. Now try the [library puzzle](#library-puzzle).

</details>

## <img src="./assets/console.svg" width="30" alt=""> <img src="./assets/projects.svg" height="24" alt="Projects">

**[ctxhelm](https://github.com/thromel/ctxhelm)** · `Rust`<br>
Before a coding agent edits a file, where should it look? I built a local tool that follows symbols, tests and Git history to suggest a reading order. [HelmBench](https://github.com/thromel/helmbench) checks what the agent actually reads.

**[PatchSmith](https://github.com/thromel/patchsmith)** · `testing`<br>
A coding agent that runs a proposed patch against tests in a sandbox and records the evidence for review.

**[1brc-csharp](https://github.com/thromel/1brc-csharp)** · `.NET 10`<br>
I wrote a C# solver to aggregate a billion weather readings. [How I optimized it on Apple silicon.](https://tanzimhromel.com/blog/building-fast-1brc-csharp-apple-silicon/)

<details>
<summary>More builds, from an 8-bit CPU to macOS</summary>

- [ChannelDeck](https://github.com/thromel/channeldeck) · A native macOS IPTV player with multiview, recording and saved layouts.
- [Yet Another C Compiler](https://github.com/thromel/Yet-Another-C-Compiler) · A compiler project from my undergraduate days.
- [Computer architecture](https://github.com/thromel/CSE306-Computer-Architecture-Sessional) · An 8-bit MIPS pipeline, ALU and floating-point unit.

[Browse all repositories](https://github.com/thromel?tab=repositories)

</details>

## <img src="./assets/books.svg" width="30" alt=""> <img src="./assets/research.svg" height="24" alt="Research">

### Library puzzle

Two readers each borrow a different copy of the same book. How many rows does this query return?

```sql
WITH loans(reader, title) AS (
  VALUES ('Mina', 'Dune'),
         ('Sam',  'Dune')
), copies(id, title) AS (
  VALUES ('A', 'Dune'),
         ('B', 'Dune')
)
SELECT reader, id
FROM loans JOIN copies
USING (title);
```

<details>
<summary>Reveal the result and the missing key</summary>

**Four rows.** Suppose Mina borrowed A and Sam borrowed B. Joining on the title also gives each reader the other copy.

```diff
+ Mina  A
- Mina  B
- Sam   A
+ Sam   B
```

The query can't recover who borrowed which copy. Store the copy ID with each loan, then join on that ID. In [Text2Schema](https://tanzimhromel.com/projects/text2schema/), Ferdous Zeaul Islam and I tested whether a verifier could help a language model catch mistakes like this.

</details>

**[Can a correct answer hide a steered choice?](https://tanzimhromel.com/publications/romel2026shift/)** Two shops sell the same book at the same price. We study whether a small cue can consistently steer an agent toward one shop while it still completes the task.

**[Should an AI remember your budget on date night?](https://tanzimhromel.com/projects/scoped-memory-night-off/)** I built a prototype that lets you make an exception to a saved preference and see how the answer changes.

**[What happens when a model loads?](https://arxiv.org/abs/2601.14163)** We studied how developers encounter unexpected code execution across five model hosting platforms.

## <img src="./assets/branch.svg" width="30" alt=""> <img src="./assets/patches.svg" height="24" alt="Patch log">

Before grad school, I worked as a software engineer at IQVIA. My open source work spans **EF Core** migrations, **TypeScript** compiler behavior and **Apple container** networking. With the **SREGym** team, I helped [turn real outages into tests for agents](https://sregym.com/blog/postmortems-to-sre-benchmarks).

<details>
<summary>Inspect selected pull requests</summary>

| Project | Area | Notable PRs |
| --- | --- | --- |
| [dotnet/efcore](https://github.com/dotnet/efcore/pulls?q=author%3Athromel) | EF Core correctness, migrations, relational behavior | [#38493](https://github.com/dotnet/efcore/pull/38493), [#37560](https://github.com/dotnet/efcore/pull/37560), [#37415](https://github.com/dotnet/efcore/pull/37415), [#37380](https://github.com/dotnet/efcore/pull/37380) |
| [SREGym](https://github.com/SREGym/SREGym/pulls?q=author%3Athromel) | Kubernetes/SRE benchmark scenarios | [#828](https://github.com/SREGym/SREGym/pull/828), [#821](https://github.com/SREGym/SREGym/pull/821) |
| [tsantalis/RefactoringMiner](https://github.com/tsantalis/RefactoringMiner/pulls?q=author%3Athromel) | MCP server, WebDiff, AST-diff, perf | [#1063](https://github.com/tsantalis/RefactoringMiner/pull/1063), [#1085](https://github.com/tsantalis/RefactoringMiner/pull/1085), [#1101](https://github.com/tsantalis/RefactoringMiner/pull/1101) |
| [apple/container](https://github.com/apple/container/pulls?q=author%3Athromel), [Container-Compose](https://github.com/Mcrich23/Container-Compose/pulls?q=author%3Athromel) | Apple container networking, DNS, Compose | [apple/container#1810](https://github.com/apple/container/pull/1810), [#1811](https://github.com/apple/container/pull/1811), [#1815](https://github.com/apple/container/pull/1815), [Container-Compose#119](https://github.com/Mcrich23/Container-Compose/pull/119) |
| [microsoft/TypeScript](https://github.com/microsoft/TypeScript/pulls?q=author%3Athromel), [typescript-go](https://github.com/microsoft/typescript-go/pulls?q=author%3Athromel) | Compiler behavior, declaration emit, type-system edge cases | [TypeScript#62836](https://github.com/microsoft/TypeScript/pull/62836), [#62899](https://github.com/microsoft/TypeScript/pull/62899), [#62931](https://github.com/microsoft/TypeScript/pull/62931), [typescript-go#3314](https://github.com/microsoft/typescript-go/pull/3314) |
| [langchain-ai](https://github.com/pulls?q=author%3Athromel+org%3Alangchain-ai+type%3Apr), [openai/openai-python](https://github.com/openai/openai-python/pulls?q=author%3Athromel) | Agent/tool schema, model API behavior, CLI reliability | [langchain#34248](https://github.com/langchain-ai/langchain/pull/34248), [#34201](https://github.com/langchain-ai/langchain/pull/34201), [openai-python#2765](https://github.com/openai/openai-python/pull/2765) |

</details>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/goose-still.svg">
  <img src="./assets/goose.svg" width="100%" alt="A pixel goose follows a Git branch, catches a bug and turns it into a passing check.">
</picture>

[All public pull requests](https://github.com/pulls?q=author%3Athromel+type%3Apr+is%3Apublic) · [GitFut card](https://gitfut.com/thromel?country=bd) · [Get in touch](mailto:romel.rcs@gmail.com)
