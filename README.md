# conventional-changelog

Efortless `CHANGELOG.md` for [conventional commits](https://conventional-commits.vercel.app/).

## Install

```bash
npx @kikobeats/conventional-changelog
```

## Usage

Prepend the latest release to your changelog:

```bash
conventional-changelog -i CHANGELOG.md -o CHANGELOG.md -r 1
```

Regenerate the entire changelog (overwrites outfile):

```bash
conventional-changelog -i CHANGELOG.md -o CHANGELOG.md -r 0
```

Write the latest release to a different file:

```bash
conventional-changelog -i CHANGELOG.md -o /tmp/notes.md -r 1
```

## Options

- `-i, --infile`          Read from this file (default: `CHANGELOG.md`)
- `-o, --outfile`         Write to this file (default: infile)
- `-r, --release-count`   Number of releases to generate (default: `1`; `0` regenerates everything)

## License

**conventional-changelog** © [Kiko Beats](https://kikobeats.com), released under the [MIT](https://github.com/kikobeats/conventional-changelog/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Kiko Beats](https://kikobeats.com) with help from [contributors](https://github.com/kikobeats/conventional-changelog/contributors).

> [kikobeats.com](https://kikobeats.com) · GitHub [Kiko Beats](https://github.com/kikobeats) · Twitter [@kikobeats](https://twitter.com/kikobeats)
