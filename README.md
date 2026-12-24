# Tanzim Hossain Romel

I'm an M.Sc. student in Computing Science at the University of Alberta, in the [U-A-Goose lab](https://u-a-goose.github.io/) with Dr. Zhou Yang. I study the reliability of AI agents: what steers their choices, what they remember, and which files coding agents read before they edit.

Before grad school I was a software engineer at IQVIA.

[Website](https://tanzimhromel.com/) · [CV](https://tanzimhromel.com/cv/) · [Google Scholar](https://scholar.google.com/citations?user=zHV4EU8AAAAJ) · [LinkedIn](https://linkedin.com/in/thromel) · [Email](mailto:tanzimho@ualberta.ca)

## Research

- **[Choice as an Attack](https://tanzimhromel.com/publications/romel2026shift/)** (under review, 2026)<br>Can a hidden cue steer an agent toward one option while it still completes the task?
- **[Remote Code Execution in ML Model Hosting Ecosystems](https://arxiv.org/abs/2601.14163)** (preprint, 2026)<br>A study of about 45,000 repositories on five platforms, looking at when loading a model runs someone else's code.
- **[Scoped Memory](https://tanzimhromel.com/projects/scoped-memory/)** ([results and code](https://github.com/thromel/right-memory-wrong-time))<br>A chat assistant that lets you make an exception to a saved preference without deleting it.

## Projects

<table>
<tr>
<td width="50%" valign="top">

**[ctxhelm](https://github.com/thromel/ctxhelm)** · Rust

Suggests which files a coding agent should read first, using symbols, tests and Git history.

</td>
<td width="50%" valign="top">

**[PatchSmith](https://github.com/thromel/patchsmith)** · Python

Runs an agent's patch in a sandbox and saves the diff, logs and test results for review.

</td>
</tr>
<tr>
<td width="50%" valign="top">

**[AwayPad](https://github.com/thromel/awaypad)** · C, Swift, Metal

PS5 Remote Play for Apple Silicon Macs with a native Metal renderer. A fork of chiaki-ng.

</td>
<td width="50%" valign="top">

**[1brc-csharp](https://github.com/thromel/1brc-csharp)** · C#

A One Billion Row Challenge solver tuned for Apple Silicon. [Read the write-up.](https://tanzimhromel.com/blog/building-fast-1brc-csharp-apple-silicon/)

</td>
</tr>
</table>

## Open source

Some of my merged work:

| Project | What I changed |
| :-- | :-- |
| [RefactoringMiner](https://github.com/tsantalis/RefactoringMiner/pulls?q=author%3Athromel+is%3Amerged) | Added a local [MCP server](https://github.com/tsantalis/RefactoringMiner/pull/1063) and fixed a [matcher slowdown](https://github.com/tsantalis/RefactoringMiner/pull/1085) |
| [EF Core](https://github.com/dotnet/efcore/pulls?q=author%3Athromel+is%3Amerged) | Added [runtime migrations](https://github.com/dotnet/efcore/pull/37415) and [`ON DELETE SET DEFAULT`](https://github.com/dotnet/efcore/pull/37380) |
| [SREGym](https://github.com/SREGym/SREGym/pulls?q=author%3Athromel+is%3Amerged) | Turned real outages into agent benchmarks for [scheduling](https://github.com/SREGym/SREGym/pull/821) and [networking](https://github.com/SREGym/SREGym/pull/828) |
| [TypeScript Go](https://github.com/microsoft/typescript-go/pull/3314) | Fixed alias reuse in declaration emit |
| [Dafny](https://github.com/dafny-lang/dafny/pull/6637) | Fixed a missed aliasing check in `:-` assignments |

[All merged pull requests](https://github.com/pulls?q=author%3Athromel+type%3Apr+is%3Apublic+is%3Amerged+-user%3Athromel)
