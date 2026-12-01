const plugins = [
	{
		"name": "vis-autoclose",
		"repo": "https://codeberg.org/luxanna/vis-autoclose",
		"desc": "automatically close/remove brackets"
	},
	{
		"name": "vis-backspace",
		"repo": "https://github.com/milhnl/vis-backspace",
		"desc": "remove backspaces with alignment to tabwidth, like vim's softtabstop"
	},
	{
		"name": "vis-backup",
		"repo": "https://github.com/hucal/vis-backup",
		"file": "backup",
		"desc": "make backups of current files before saving"
	},
	{
		"name": "vis-bpts",
		"repo": "https://codeberg.org/shitpostalotl/vis-bpts",
		"desc": "insert mode using bullet-points for personal note taking"
	},
	{
		"name": "vis-bundle",
		"repo": "https://repo.or.cz/vis-bundle.git",
		"desc": "install (and periodically update) vis plugins from Git repos"
	},
	{
		"name": "vis-build",
		"repo": "https://codeberg.org/muhq/vis-build",
		"desc": "asynchronously run (build) commands"
	},
	{
		"name": "vis-commentary",
		"repo": "https://github.com/Nomarian/vis-commentary",
		"desc": "automatic block comments for most languages"
	},
	{
		"name": "vis-caseswitch",
		"repo": "https://github.com/Nomarian/vis-caseswitch",
		"desc": "Changes case of selection PascalCase, camelCase, etc"
	},
	{
		"name": "vis-complete-line",
		"repo": "https://repo.or.cz/vis-complete-line.git",
		"desc": "`<C-e>`, `<C-y>`, and `<C-x><C-l>`, like in vim"
	},
	{
		"name": "vis-cscope",
		"repo": "https://git.sr.ht/~emg/vis-cscope",
		"desc": "cscope support similar to vim's"
	},
	{
		"name": "vis-ctags",
		"repo": "https://github.com/kupospelov/vis-ctags",
		"desc": "add basic ctags support"
	},
	{
		"name": "vis-cursors",
		"repo": "https://github.com/erf/vis-cursors",
		"desc": "remember last cursor position per file"
	},
	{
		"name": "vis-cursormode",
		"repo": "https://github.com/ste1ee-dot/vis-cursormode",
		"desc": "add different cursor for insert/replace mode"
	},
	{
		"name": "vis-insertbar",
		"repo": "https://github.com/erf/vis-insertbar",
		"desc": "blinking bar cursor in insert mode"
	},
	{
		"name": "vis-editorconfig",
		"repo": "https://github.com/vktec/vis-editorconfig",
		"desc": "automatically parse and apply `.editorconfig` files"
	},
	{
		"name": "vis-editorconfig-options",
		"repo": "https://github.com/milhnl/vis-editorconfig-options",
		"desc": ".editorconfig support without external dependencies"
	},
	{
		"name": "vis-eval",
		"repo": "https://codeberg.org/wf/vis-eval",
		"desc": "evaluate an arbitrary piece of Lua"
	},
	{
		"name": "vis-exchange",
		"repo": "https://repo.or.cz/vis-exchange.git",
		"desc": "operator for swapping a pair of ranges"
	},
	{
		"name": "vis-fenced-insert",
		"repo": "https://repo.or.cz/vis-fenced-insert.git",
		"desc": "insert mode as that of traditional vi"
	},
	{
		"name": "vis-filetype-settings",
		"repo": "https://github.com/jocap/vis-filetype-settings",
		"file": "vis-filetype-settings",
		"desc": "set options automatically depending on filetype"
	},
	{
		"name": "vis-format",
		"repo": "https://github.com/milhnl/vis-format",
		"desc": "integrate vis with external formatters"
	},
	{
		"name": "vis-fzf-mru",
		"repo": "https://github.com/peaceant/vis-fzf-mru",
		"file": "fzf-mru",
		"desc": "open recently used files with fzf"
	},
	{
		"name": "vis-fzf-open",
		"repo": "https://codefloe.com/mcepl/vis-fzf-open",
		"desc": "open files with fzf"
	},
	{
		"name": "vis-go",
		"repo": "https://gitlab.com/timoha/vis-go",
		"file": "vis-go",
		"desc": "[Go](https://golang.org) development plugin"
	},
	{
		"name": "vis-goto-file",
		"repo": "https://repo.or.cz/vis-goto-file.git",
		"desc": "`gf` and `<C-w>f`, similar to vim's"
	},
	{
		"name": "vis-ins-completion",
		"repo": "https://github.com/jpaulogg/vis-ins-completion",
		"desc": "basic vim-like insert mode completion."
	},
	{
		"name": "vis-inotify",
		"repo": "https://codeberg.org/muhq/vis-inotify",
		"desc": "watch files using inotifywait"
	},
	{
		"name": "vis-highlight",
		"repo": "https://github.com/erf/vis-highlight",
		"desc": "highlight multiple Lua patterns with optional style"
	},
	{
		"name": "vis-jump",
		"repo": "https://codefloe.com/mcepl/vis-jump",
		"desc": "`gx` jump to the external link (with custom processor, if required), like in the vim’s netrw."
	},
	{
		"name": "vis-lockfiles",
		"repo": "https://codeberg.org/muhq/vis-lockfiles",
		"desc": "detect concurrent edits"
	},
	{
		"name": "vis-lspc",
		"repo": "https://codeberg.org/muhq/vis-lspc",
		"desc": "language server protocol client"
	},
	{
		"name": "vis-modelines",
		"repo": "https://github.com/lutobler/vis-modelines",
		"desc": "basic support for Vim modelines"
	},
	{
		"name": "vis-motsel",
		"repo": "https://repo.or.cz/vis-motsel.git",
		"desc": "create selections from motions"
	},
	{
		"name": "vis-open_rej",
		"repo": "https://codefloe.com/mcepl/vis-open_rej",
		"desc": "open the .rej file if present for the currently opened file."
	},
	{
		"name": "vis-options-backport",
		"repo": "https://github.com/milhnl/vis-options-backport",
		"desc": "make vis options available in lua for vis <=0.8"
	},
	{
		"name": "vis-outdated",
		"repo": "https://github.com/erf/vis-outdated",
		"desc": "keep up-to-date with a list of git repos"
	},
	{
		"name": "vis-pairs",
		"repo": "https://repo.or.cz/vis-pairs.git",
		"desc": "textobjects and motions for delimited blocks"
	},
	{
		"name": "vis-parkour",
		"repo": "https://repo.or.cz/vis-parkour.git",
		"desc": "structured editing for Lisps"
	},
	{
		"name": "vis-plug",
		"repo": "https://github.com/erf/vis-plug",
		"desc": "a minimal plugin (and theme) manager for vis"
	},
	{
		"name": "vis-paw",
		"repo": "https://codeberg.org/wf/vis-paw",
		"desc": "an alternative statusbar for vis"
	},
	{
		"name": "vis-quickfix",
		"repo": "https://repo.or.cz/vis-quickfix.git",
		"desc": "most of vim's QuickFix commands"
	},
    {
		"name": "vis-restree",
		"repo": "https://github.com/kamil-koziol/vis-restree",
		"desc": "Plugin for the lightweight restree API client"
    },
	{
		"name": "vis-shebang",
		"repo": "https://github.com/e-zk/vis-shebang",
		"desc": "set syntax based on file [shebang](https://en.wikipedia.org/wiki/Shebang_(Unix))"
	},
	{
		"name": "vis-smart-backspace",
		"repo": "https://github.com/ingolemo/vis-smart-backspace",
		"desc": "delete spaces at start of lines, like vim's softtabstop"
	},
	{
		"name": "vis-sneak",
		"repo": "https://github.com/erf/vis-sneak",
		"desc": "jump to a location specified by two characters "
	},
	{
		"name": "vis-spellcheck",
		"repo": "https://codeberg.org/muhq/vis-spellcheck",
		"desc": "syntax aware spellchecking"
	},
	{
		"name": "vis-super-shellout",
		"repo": "https://github.com/seifferth/vis-super-shellout",
		"file": "super-shellout",
		"desc": "an alternative way to insert output from arbitrary shell commands"
	},
	{
		"name": "vis-surround",
		"repo": "https://repo.or.cz/vis-surround.git",
		"desc": "operators for adding/changing/deleting block delimiters"
	},
	{
		"name": "vis-tables",
		"repo": "ssh://anonymous@thyssentishman.com/ptt",
		"home": "https://www.thyssentishman.com/git/ptt/log.html",
		"desc": "an editor agnostic plain text table formatter with bindings for vis"
	},
	{
		"name": "vis-title",
		"repo": "https://github.com/erf/vis-title",
		"desc": "set terminal title to current file"
	},
	{
		"name": "vis-tmux-repl",
		"repo": "https://github.com/maciejjan/vis-tmux-repl",
		"file": "tmux-repl",
		"desc": "send text from vis to another tmux pane (e.g. a read-eval-print loop)"
	},
	{
		"name": "vis-toggler",
		"repo": "https://repo.or.cz/vis-toggler.git",
		"desc": "improved `<C-a>`/`<C-x>`, `~`, `g~`, `gu`, and `gU`"
	},
	{
		"name": "vis-ultisnips",
		"repo": "https://github.com/machinedgod/vis-ultisnips",
		"desc": "snippet plugin. Supports both SnipMate and UltiSnips, however has limited support for latter."
	},
	{
		"name": "vis-tasks",
		"repo": "https://github.com/mpolitzer/vis-tasks",
		"desc": "a simple todo list manager"
	},
	{
		"name": "vis-tabautoconf",
		"repo": "https://github.com/Nomarian/vis-tab-autoconf",
		"desc": "Inherits tab settings from current file"
	},
	{
		"name": "vis-remove-trailing-whitespace",
		"repo": "https://github.com/Nomarian/vis-remove-trailing-whitespace",
		"desc": "Remove trailing whitespace on file save event"
	},
	{
		"name": "vis-resetconf",
		"repo": "https://github.com/Nomarian/vis-resetconf",
		"desc": "Command to reset configuration to the default"
	},
	{
		"name": "vis-info",
		"repo": "https://github.com/Nomarian/vis-info",
		"desc": "Command announces state"
	},
	{
		"name": "vis-pipe_command_maker",
		"repo": "https://github.com/Nomarian/vis-pipe_command_maker",
		"desc": "Wrapper/closure for vis:pipe"
	},
	{
		"name": "vis-autoinserthb",
		"repo": "https://github.com/Nomarian/vis-autoinserthb",
		"desc": "On new file open, auto inserts correct #!"
	},
	{
		"name": "vis-command",
		"repo": "https://github.com/Nomarian/vis-command",
		"desc": "Run command, output goes to new window"
	},
	{
		"name": "vis-modal",
		"repo": "https://git.symlinx.net/vis-modal",
		"desc": "A status line colorizer"
	},
	{
		"name": "vis-korea-ime",
		"repo": "https://codeberg.org/ywbird/vis-korea-ime",
		"desc": "Korean IME for vis editor"
	},
	{
		"name": "plugin_register",
		"repo": "https://github.com/stalker57241/plugin_register",
		"desc": "Plugin register util for better integration between plugins",
		"home": "https://github.com/stalker57241/plugin_register/blob/general/API.md"
	},
	{
		"name": "treeview",
		"repo": "https://github.com/stalker57241/treeview",
		"desc": "Tree view of files for vis editor",
		"home": "https://github.com/stalker57241/treeview/blob/general/API.md",
		"tags": ["linux", "dep:luafilesystem", "opt-dep:tabview"]
	},
	{
		"name": "tabview",
		"repo": "https://github.com/stalker57241/tabview",
		"desc": "Tab view allows to store files in tabs at background",
		"home": "https://github.com/stalker57241/tabview/blob/general/API.md"
	},
	{
		"name": "tabdisplay",
		"repo": "https://github.com/stalker57241/tabdisplay",
		"desc": "Frontend for tabview",
		"home": "https://github.com/stalker57241/tabdisplay/blob/general/API.md",
		"tags": ["dep:tabview"]
	},
	{
		"name": "tabconfig",
		"repo": "https://github.com/stalker57241/tabconfig",
		"desc": "Configuration for treeview, tabview, and tabdisplay"
	},
	{
		"name": "vis-go-back-on-esc",
		"repo": "https://github.com/FinGu/vis-go-back-on-esc",
		"desc": "Allows you to have the vim behaviour of going back a character on esc"
	},
	{
		"name": "viscosity",
		"repo": "https://codeberg.org/iambird/viscosity",
		"desc": "An oil-style file tree for the martanne/vis editor"
	},
	{
		"name": "vis-oil",
		"repo": "https://github.com/newor0599/vis-oil",
		"desc": "A file manager for vis text editor inspired by oil.nvim"
	},
	{
		"name": "vis-prevfiles",
		"repo": "https://github.com/mapperr/vis-prevfiles",
		"desc": "A vis plugin to go back to previous files: C-^ and more."
	},
	{
		"name": "vis-ts-highlight",
		"repo": "https://github.com/w0x7y/vis-ts-highlight",
		"desc": "tree-sitter highlighting from compiled parsers and highlights.scm queries (Neovim's, if installed), falling back to the lpeg lexers. Run make in its folder once",
		"tags": ["dep:tree-sitter"]
	},
	{
		"name": "vis-semantic-tokens",
		"repo": "https://github.com/w0x7y/vis-semantic-tokens",
		"desc": "LSP semantic token highlighting over the lpeg lexers or vis-ts-highlight, hooking into vis-lspc without patching it",
		"tags": ["dep:vis-lspc"]
	},
	{
		"name": "vis-gitsigns",
		"repo": "https://github.com/w0x7y/vis-gitsigns",
		"desc": "git signs in the line numbers, updated as you type, and the cursor line's blame, like gitsigns.nvim. The sign bar and the blame need vis with win:text_pos (see homepage)",
		"home": "https://github.com/w0x7y/vis-plugins-w0x7y#patched-vis",
		"tags": ["dep:git"]
	},
	{
		"name": "vis-cursorshape",
		"repo": "https://github.com/w0x7y/vis-cursorshape",
		"desc": "the terminal cursor's shape follows the mode, like Neovim: block, bar or underline. Needs vis newer than 0.9"
	},
	{
		"name": "vis-diredit",
		"repo": "https://github.com/w0x7y/vis-diredit",
		"desc": "edit a folder like a buffer, like oil.nvim: rename, delete and add lines to change files, confirmed on :w"
	},
	{
		"name": "vis-smartindent",
		"repo": "https://github.com/w0x7y/vis-smartindent",
		"desc": "smart indentation while typing: indents after a line that opens a block and dedents closing brackets and words like end"
	},
	{
		"name": "vis-indent-guides",
		"repo": "https://github.com/w0x7y/vis-indent-guides",
		"desc": "a │ at each indent level, like indent-blankline.nvim. Needs vis with win:text_pos (see homepage)",
		"home": "https://github.com/w0x7y/vis-plugins-w0x7y#patched-vis"
	},
	{
		"name": "vis-cmp",
		"repo": "https://github.com/w0x7y/vis-cmp",
		"desc": "a completion menu like blink.cmp: language server, path and buffer completions fuzzy-matched as you type, with a docs panel. Needs vis with win:text_pos (see homepage)",
		"home": "https://github.com/w0x7y/vis-plugins-w0x7y#patched-vis",
		"tags": ["opt-dep:vis-lspc"]
	},
	{
		"name": "vis-peek",
		"repo": "https://github.com/w0x7y/vis-peek",
		"desc": "K shows the definition under the cursor in a popup, or the hover docs when there's none. Needs vis with win:text_pos (see homepage)",
		"home": "https://github.com/w0x7y/vis-plugins-w0x7y#patched-vis",
		"tags": ["dep:vis-lspc"]
	}
]
