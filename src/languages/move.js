/** @type {import('../types.d.ts').LanguageProto<'move'>} */
export default {
	id: 'move',
	grammar () {
		const string = {
			pattern: /b?"(?:[^"\\]|\\.)*"/,
			greedy: true,
		};

		return {
			'comment': [
				{
					pattern: /\/\/\/.*/,
					greedy: true,
					alias: 'doc-comment',
				},
				{
					pattern: /\/\/.*/,
					greedy: true,
				},
				{
					pattern: /\/\*[\s\S]*?\*\//,
					greedy: true,
				},
			],
			'string': string,

			// Annotations like #[view], #[test], #[expected_failure(abort_code = 1)]
			'attribute': {
				pattern: /#\[[\s\S]*?\]/,
				greedy: true,
				alias: 'attr-name',
				inside: {
					'string': string,
				},
			},

			// Address literals: @0x1, @aptos_framework, @std
			'address-literal': {
				pattern: /@(?:0x[\da-fA-F]+|\w+)/,
				alias: 'constant',
			},

			'function-definition': {
				pattern: /(\bfun\s+)\w+/,
				lookbehind: true,
				alias: 'function',
			},
			'type-definition': {
				pattern: /(\b(?:enum|struct)\s+)\w+/,
				lookbehind: true,
				alias: 'class-name',
			},
			'module-declaration': {
				pattern: /(\bmodule\s+)(?:(?:0x[\da-fA-F]+|\w+)::)?\w+/,
				lookbehind: true,
				alias: 'namespace',
				inside: {
					'punctuation': /::/,
				},
			},

			'keyword': [
				{
					// Visibility: public(friend), public(package), public(script)
					pattern: /\bpublic\s*\(\s*(?:friend|package|script)\s*\)/,
				},
				{
					pattern: /\b(?:abort|acquires|as|break|const|continue|else|entry|enum|friend|fun|has|if|inline|let|loop|macro|match|module|move|mut|native|public|return|script|spec|struct|use|while)\b/,
				},
			],

			// Abilities: has key, store, copy, drop
			'ability': {
				pattern: /\b(?:copy|drop|key|store)\b/,
				alias: 'keyword',
			},

			'builtin': /\b(?:address|bool|signer|u8|u16|u32|u64|u128|u256|vector)\b/,
			'boolean': /\b(?:false|true)\b/,

			// Hex literals: 0x1, 0xCAFE
			'number': [
				{
					pattern: /\b0x[\da-fA-F][\da-fA-F_]*\b/,
				},
				{
					pattern: /\b\d[\d_]*(?:u8|u16|u32|u64|u128|u256)?\b/,
				},
			],

			'constant': /\b[A-Z][A-Z\d_]+\b/,

			'namespace': {
				pattern: /(?:\b[a-z]\w*\s*::\s*)*\b[a-z]\w*\s*::(?!\s*<)/,
				inside: {
					'punctuation': /::/,
				},
			},

			'function': /\b[a-z_]\w*(?=\s*(?:::<[^>]*>)?\s*\()/,
			'class-name': /\b[A-Z]\w*\b/,

			'operator': /=>|->|::|&&|\|\||[!=<>]=?|[+\-*/%&|^]=?|<<?|>>?/,
			'punctuation': /[{}[\]();,.:]/,
		};
	},
};