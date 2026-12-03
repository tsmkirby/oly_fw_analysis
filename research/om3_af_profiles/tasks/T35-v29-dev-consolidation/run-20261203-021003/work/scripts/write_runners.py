"""Write the seven run batch files. Does not start a run."""
import pathlib

root = pathlib.Path('work/out/cmd')
clear = '\r\n'.join([
    'set QM_LINK=',
    'set QM_EDGE=',
    'set QM_SEED=',
    'set QM_QMSAVE=',
    'set QM_LINKOFF=',
])
runs = {
    '01': clear + '\r\ncall node26 work\\scripts\\codec_v4.test.mjs 1>work\\out\\cmd\\01-stdout.txt 2>work\\out\\cmd\\01-stderr.txt\r\n',
    '02': clear + '\r\ncall node26 work\\scripts\\qm_v1.mjs cand q01 1>work\\out\\cmd\\02-stdout.txt 2>work\\out\\cmd\\02-stderr.txt\r\n',
    '03': 'set QM_LINK=1\r\nset QM_EDGE=\r\nset QM_SEED=\r\nset QM_QMSAVE=\r\nset QM_LINKOFF=\r\ncall node26 work\\scripts\\qm_v1.mjs cand q02 1>work\\out\\cmd\\03-stdout.txt 2>work\\out\\cmd\\03-stderr.txt\r\n',
    '04': 'set QM_LINK=\r\nset QM_EDGE=1\r\nset QM_SEED=\r\nset QM_QMSAVE=\r\nset QM_LINKOFF=\r\ncall node26 work\\scripts\\qm_v1.mjs cand q03 1>work\\out\\cmd\\04-stdout.txt 2>work\\out\\cmd\\04-stderr.txt\r\n',
    '05': clear + '\r\ncall node26 work\\scripts\\qm_row_v1.mjs r04 1>work\\out\\cmd\\05-stdout.txt 2>work\\out\\cmd\\05-stderr.txt\r\n',
    '06': 'set QM_LINK=\r\nset QM_EDGE=\r\nset QM_SEED=1\r\nset QM_QMSAVE=1\r\nset QM_LINKOFF=1\r\ncall node26 work\\scripts\\qm_row_v1.mjs r05 1>work\\out\\cmd\\06-stdout.txt 2>work\\out\\cmd\\06-stderr.txt\r\n',
    '07': clear + '\r\ncall node26 work\\scripts\\t34.mjs cand q06 rest 1>work\\out\\cmd\\07-stdout.txt 2>work\\out\\cmd\\07-stderr.txt\r\n',
}
for n, body in runs.items():
    text = '@echo off\r\ncd /d "%~dp0..\\..\\.."\r\n' + body + f'set EC=%ERRORLEVEL%\r\n>work\\out\\cmd\\{n}-exit.txt echo %EC%\r\nexit /b %EC%\r\n'
    (root / f'run-{n}.cmd').write_bytes(text.encode('ascii'))
print('wrote', len(runs), 'runners')
