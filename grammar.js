// One argument of a line as Bazel splits it: whitespace and `#` end it unless quoted or escaped.
const PART = /[^\s"'#\\]|\\[^\r\n]|"([^"\\\r\n]|\\[^\r\n])*"|'([^'\\\r\n]|\\[^\r\n])*'/.source;
// A quote left open takes the rest of the line.
const OPEN = /"([^"\\\r\n]|\\[^\r\n])*|'([^'\\\r\n]|\\[^\r\n])*/.source;
const WORD = new RegExp(`(${PART})+(${OPEN})?|${OPEN}`);

module.exports = grammar({
  name: "bazelrc",

  // A backslash at the end of a line continues it.
  extras: (_) => [/[ \t]/, /\\\r?\n/],

  rules: {
    source_file: ($) =>
      seq(
        repeat(seq(optional($._line), $._newline)),
        // The last line need not end in a newline.
        optional($._line),
      ),

    _line: ($) => choice($.comment, seq(choice($.try_import, $.import, $.command), optional($.comment))),

    comment: (_) => token(prec(1, /#([^\r\n\\]|\\[^\r\n]|\\\r?\n)*/)),

    _newline: (_) => /\r?\n/,

    command: ($) =>
      seq(
        field("name", $.command_name),
        optional(seq(token.immediate(prec(1, ":")), field("config", $.config_name))),
        repeat($.option),
      ),

    command_name: (_) => /[a-z][a-z_\-]+/,
    config_name: (_) => token.immediate(prec(1, /[^\s#]+/)),

    option: (_) => token(WORD),

    try_import: ($) => seq("try-import", $.import_path),
    import: ($) => seq("import", $.import_path),
    import_path: (_) => token(WORD),
  },
});
