# tree-sitter-bazelrc

[![CI](https://github.com/grammar-grove/tree-sitter-bazelrc/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-bazelrc/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for [bazelrc](https://bazel.build/run/bazelrc) files, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

The grammar starts from the source files of
[zaucy/tree-sitter-bazelrc](https://github.com/zaucy/tree-sitter-bazelrc) at commit
`3cea80b67f53178518e2c5f5011b51a4f8f6c0a5`. Upstream history was not carried over, because its example file copies the Bazel
documentation, which is under other licenses, and the tests here were written anew. The repository is not a fork: do not
merge upstream into it.

## Known limitations

- A backslash that continues a line in the middle of a word or a quoted string splits it into two options.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream author's copyright retained.
