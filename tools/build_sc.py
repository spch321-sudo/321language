"""由繁體版產生 sc/ 簡體版。改完繁體檔後執行：python3 tools/build_sc.py
需要：pip install opencc-python-reimplemented"""
import re, pathlib, opencc
R = pathlib.Path(__file__).resolve().parent.parent
cc = opencc.OpenCC('tw2sp')
RUN = re.compile(r'[\u3005\u3040-\u30ff\u4e00-\u9fff]+')
def conv(s):
    keep = []
    def hide(m):                       # 含假名的整段是日文，不可轉
        if re.search(r'[\u3040-\u30ff]', m.group()):
            keep.append(m.group()); return '\ue000%d\ue001' % (len(keep) - 1)
        return m.group()
    s = cc.convert(RUN.sub(hide, s))
    return re.sub('\ue000(\\d+)\ue001', lambda m: keep[int(m.group(1))], s)
for f in ['index.html', 'app.js', 'pack-common.js', 'pack-en-us.js', 'pack-en-60.js', 'manifest.webmanifest', 'sw.js']:
    s = conv((R / f).read_text(encoding='utf-8'))
    s = s.replace('zh-Hant-TW', 'zh-Hans').replace('Traditional Chinese used in Taiwan', 'Simplified Chinese').replace('Traditional Chinese', 'Simplified Chinese')
    s = s.replace("P='llt-tc-'", "P='llt-sc-'").replace('github.io/321language/', 'github.io/321language/sc/')
    s = s.replace('"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei"', '"PingFang SC","Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei"')
    s = s.replace('>繁体</a>', '>繁體</a>')
    (R / 'sc' / f).write_text(s, encoding='utf-8')
print('sc/ 已更新')
