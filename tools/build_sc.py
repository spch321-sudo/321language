"""由繁體版產生 sc/ 簡體版。改完繁體檔後執行：python3 tools/build_sc.py
需要：pip install opencc-python-reimplemented"""
import re, json, pathlib, opencc
R = pathlib.Path(__file__).resolve().parent.parent
cc = opencc.OpenCC('tw2sp')
RUN = re.compile(r"[\u3005\u3040-\u30fa\u30fc-\u30ff\u4e00-\u9fff]+")   # 不含「・」
RO = sorted(json.loads((R / 'reading.js').read_text(encoding='utf-8').split('var RO=')[1].rstrip().rstrip(';')), key=len, reverse=True)
RO = [x for x in RO if len(x) > 1]
JW = ['番線 ', '準備中 ', '試着 ', '半額 ', '現在、']      # 說明文字裡的日文漢字詞
def conv(s, foreign=False):
    keep = []
    if foreign:                        # 先藏起日文、韓文原句與招牌
        def hold(m): keep.append(m.group()); return '\ue000%d\ue001' % (len(keep) - 1)
        s = re.sub(r'"[<>][^|"]*\|', hold, s); s = re.sub(r'\|[^=|"]+=', hold, s)
        for x in RO + JW:
            x = x.replace('\n', '\\n')
            if x in s: keep.append(x); s = s.replace(x, '\ue000%d\ue001' % (len(keep) - 1))
    def hide(m):                       # 含假名的整段是日文，不可轉
        if re.search(r'[\u3040-\u30fa\u30fc-\u30ff]', m.group()):
            keep.append(m.group()); return '\ue000%d\ue001' % (len(keep) - 1)
        return m.group()
    s = cc.convert(RUN.sub(hide, s))
    for x, y in [('文本', '文字'), ('交互', '互动'), ('信道', '通道'), ('后缀', '词尾'), ('拷贝', '复制'), ('食酰', '食醯'), ('结帐', '结账'), ('全部数据', '全部资料'), ('我的数据', '我的资料'), ('数据已删除', '资料已删除')]:
        s = s.replace(x, y)            # 修正自動換詞不自然的地方
    while '\ue000' in s: s = re.sub('\ue000(\\d+)\ue001', lambda m: keep[int(m.group(1))], s)
    return s
for f in ['index.html', 'app.js', 'pack-common.js', 'pack-en-us.js', 'pack-en-60.js', 'pack-ja.js', 'pack-ko.js', 'orig.js', 'pack-he.js', 'pack-el.js', 'pack-orig.js', 'pack-abc.js', 'manual.html', 'manifest.webmanifest', 'sw.js']:
    s = conv((R / f).read_text(encoding='utf-8'), f in ('pack-ja.js', 'pack-ko.js'))
    s = s.replace('zh-Hant-TW', 'zh-Hans').replace('Traditional Chinese used in Taiwan', 'Simplified Chinese').replace('Traditional Chinese', 'Simplified Chinese')
    s = s.replace("P='llt-tc-'", "P='llt-sc-'").replace('github.io/321language/', 'github.io/321language/sc/')
    s = s.replace('"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei"', '"PingFang SC","Noto Sans SC","Noto Sans CJK SC","Microsoft YaHei"')
    s = s.replace('>繁体</a>', '>繁體</a>')
    (R / 'sc' / f).write_text(s, encoding='utf-8')
import shutil; shutil.copy(R / 'reading.js', R / 'sc' / 'reading.js')
print('sc/ 已更新')
