import {test} from 'supertape';
import {rename} from './rename.js';

test('palabra: parser: rename: array', (t) => {
    const result = rename({
        name: 'gh',
        version: '2.93.0',
        directorio: '~/.local/share',
        rename: [
            'gh_{{ version }}_linux_amd64',
            'gh_{{ version }}_macos_arm64',
        ],
    });
    
    const expected = [
        'if [ -e ~/.local/share/gh_2.93.0_linux_amd64 ]; then rm -rf ~/.local/share/gh; fi',
        'if [ -e ~/.local/share/gh_2.93.0_linux_amd64 ]; then mv -f ~/.local/share/gh_2.93.0_linux_amd64 ~/.local/share/gh; fi',
        'if [ -e ~/.local/share/gh_2.93.0_macos_arm64 ]; then rm -rf ~/.local/share/gh; fi',
        'if [ -e ~/.local/share/gh_2.93.0_macos_arm64 ]; then mv -f ~/.local/share/gh_2.93.0_macos_arm64 ~/.local/share/gh; fi',
    ];
    
    t.deepEqual(result, expected);
    t.end();
});
