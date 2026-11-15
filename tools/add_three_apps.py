# -*- coding: utf-8 -*-
"""往网站数据里加入三个 Windows 软件：写作工坊、拾光日记、视频学习播放器。"""

import json
import os

SITE = r"D:\ds-work\software-site"
P = os.path.join(SITE, "assets", "data", "softwares.js")

DL = "https://github.com/gejunc/software-site/releases/download/apps"

NEW = [
    {
        "id": "write-studio",
        "name": "写作工坊",
        "englishName": "WriteStudio",
        "subtitle": "章节式写小说，实时字数统计与每日目标",
        "version": "1.0.0",
        "updated": "2026-11-06",
        "status": "released",
        "statusText": "已发布",
        "platforms": ["Windows"],
        "tags": ["写作", "效率", "离线可用"],
        "icon": "assets/img/write-studio/icon.png",
        "intro": "给写小说的人用的轻量编辑器。一本书分章节管理，写的时候自动保存，右下角实时显示本书、本章的字数和预计阅读时长，右侧有每日目标进度条。不联网、不登录、没有账号体系，数据就存在本地。",
        "highlights": [
            {"value": "自动", "label": "保存，不用按 Ctrl+S"},
            {"value": "2000", "label": "字/天的默认目标"},
            {"value": "本书 / 本章", "label": "两级字数统计"},
        ],
        "screenshots": [
            {"src": "assets/img/write-studio/shot1.png", "caption": "左侧章节树，中间编辑区，右侧实时统计与每日目标"},
        ],
        "features": [
            {"title": "章节式管理", "desc": "一本书下挂多个章节，双击章节名直接改名，新建章节一键搞定。"},
            {"title": "停下就存", "desc": "内容自动保存，不需要记得按 Ctrl+S，关掉窗口也不会丢。"},
            {"title": "字数看得见", "desc": "本书总字数、本章字数、预计阅读时长同时显示，写到哪心里有数。"},
            {"title": "每日目标", "desc": "默认 2000 字/天，用进度条盯着自己，写够了会有反馈。"},
            {"title": "一键导出全书", "desc": "全部章节合并导出，拿去投稿或备份都方便。"},
            {"title": "完全离线", "desc": "不联网、不登录、不收集任何数据。书籍数据存在程序目录的 data 文件夹，拷走就能带走。"},
        ],
        "requirements": [
            {"label": "操作系统", "value": "Windows 10 / 11（64 位）"},
            {"label": "磁盘空间", "value": "约 140 MB（已内置 .NET 运行时）"},
            {"label": "安装方式", "value": "解压即用，无需安装"},
        ],
        "downloads": [
            {
                "label": "Windows 版（zip）",
                "url": f"{DL}/WriteStudio.zip",
                "size": "57.2 MB",
                "note": "解压后双击 WriteStudio.exe 即可运行，不需要另装 .NET 运行时",
            }
        ],
        "changelog": [
            {"version": "1.0.0", "date": "2026-11-06",
             "items": ["章节式写作", "自动保存", "字数统计与每日目标", "导出全书"]},
        ],
        "known": ["首次运行时单文件解压需要几秒，属正常现象"],
    },
    {
        "id": "shiguang-diary",
        "name": "拾光日记",
        "englishName": "ShiGuangDiary",
        "subtitle": "按日期记日记，自动统计连续记录天数",
        "version": "1.0.0",
        "updated": "2026-11-05",
        "status": "released",
        "statusText": "已发布",
        "platforms": ["Windows"],
        "tags": ["日记", "记录", "离线可用"],
        "icon": "assets/img/shiguang-diary/icon.png",
        "intro": "一个安静的本地日记本。左边是日历，点哪天就看哪天；右边写正文，标题和内容都能搜。左下角统计本月篇数、总篇数和连续记录天数——后者是坚持写下去的小动力。",
        "highlights": [
            {"value": "日历", "label": "按日期翻阅"},
            {"value": "连续记录", "label": "天数自动累计"},
            {"value": "全文搜索", "label": "标题和正文都能找"},
        ],
        "screenshots": [
            {"src": "assets/img/shiguang-diary/shot1.png", "caption": "左侧日历与统计，中间日记列表，右侧写作区"},
        ],
        "features": [
            {"title": "日历选信", "desc": "点日期直接跳到那一天的日记，空白日期就是还没写。"},
            {"title": "连续记录统计", "desc": "本月篇数、总计篇数、连续记录天数，坚持看得见。"},
            {"title": "全文搜索", "desc": "搜索框同时匹配标题和正文，翻旧日记很快。"},
            {"title": "一天一篇", "desc": "每天一条记录，结构简单，不用纠结怎么组织。"},
            {"title": "完全离线", "desc": "日记存在本地文件里，不上传任何服务器。"},
        ],
        "requirements": [
            {"label": "操作系统", "value": "Windows 10 / 11（64 位）"},
            {"label": "磁盘空间", "value": "约 140 MB（已内置 .NET 运行时）"},
            {"label": "安装方式", "value": "解压即用，无需安装"},
        ],
        "downloads": [
            {
                "label": "Windows 版（zip）",
                "url": f"{DL}/ShiGuangDiary.zip",
                "size": "57.2 MB",
                "note": "解压后双击 ShiGuangDiary.exe 即可运行，不需要另装 .NET 运行时",
            }
        ],
        "changelog": [
            {"version": "1.0.0", "date": "2026-11-05",
             "items": ["日历式浏览", "全文搜索", "连续记录统计"]},
        ],
        "known": [],
    },
    {
        "id": "video-learner-player",
        "name": "视频学习播放器",
        "englishName": "Video Learner Player",
        "subtitle": "本地教程视频顺序连播，记住每集看到第几分几秒",
        "version": "1.0.0",
        "updated": "2026-11-07",
        "status": "released",
        "statusText": "已发布",
        "platforms": ["Windows"],
        "tags": ["视频", "学习", "离线可用"],
        "icon": "assets/img/video-learner-player/icon.png",
        "intro": "专门看教程视频的本地播放器。把一个装满视频的文件夹拖进来，它会按名称顺序排好，看完一集自动接下一集，并且记住每一集你看到了第几分几秒——下次打开接着看，不用自己找进度。",
        "highlights": [
            {"value": "顺序连播", "label": "按名称自动排列"},
            {"value": "进度记忆", "label": "每集看到哪都记得"},
            {"value": "书签", "label": "标记重点片段"},
        ],
        "screenshots": [
            {"src": "assets/img/video-learner-player/shot1.png", "caption": "把教程文件夹拖进来，右侧是播放列表与书签"},
        ],
        "features": [
            {"title": "拖文件夹就能用", "desc": "把存教程的文件夹直接拖进窗口，自动读取子文件夹里的视频。"},
            {"title": "按名称顺序连播", "desc": "文件名排好序，看完一集自动接下一集，适合成套课程。"},
            {"title": "记住每一集的进度", "desc": "关掉重开，每集从上次停下的位置继续，不用再拖进度条找。"},
            {"title": "书签", "desc": "遇到重点打一个书签，下次直接跳回那一段。"},
            {"title": "键盘操作", "desc": "空格播放暂停，左右方向键 5 秒，J/L 10 秒，N/P 上下集，[ ] 调变速，F 全屏。"},
            {"title": "本地播放", "desc": "视频不经过网络，不压缩，不收集观看记录。"},
        ],
        "requirements": [
            {"label": "操作系统", "value": "Windows 10 / 11（64 位）"},
            {"label": "磁盘空间", "value": "约 50 MB（不含视频文件）"},
            {"label": "支持格式", "value": "浏览器能播的都支持（mp4 / webm / mkv 等）"},
            {"label": "安装方式", "value": "解压即用，无需安装"},
        ],
        "downloads": [
            {
                "label": "Windows 版（zip）",
                "url": f"{DL}/VideoLearnerPlayer.zip",
                "size": "10.5 MB",
                "note": "解压后双击「视频学习播放器.exe」即可运行",
            }
        ],
        "changelog": [
            {"version": "1.0.0", "date": "2026-11-07",
             "items": ["文件夹导入与顺序连播", "播放进度记忆", "书签", "键盘快捷键"]},
        ],
        "known": [],
    },
]


def main():
    raw = open(P, encoding="utf-8").read()
    marker = "window.SITE_DATA = "
    start = raw.index(marker) + len(marker)
    body = raw[start:].rstrip().rstrip(";")
    data = json.loads(body)

    existing = {s["id"] for s in data["softwares"]}
    added = []
    for sw in NEW:
        if sw["id"] in existing:
            print(f"跳过（已存在）: {sw['id']}")
            continue
        data["softwares"].append(sw)
        added.append(sw["name"])

    out = ("/* 站点数据：加新软件就在这里加一条，页面会自动渲染 */\n"
           "window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n")
    open(P, "w", encoding="utf-8").write(out)

    print("已添加:", "、".join(added) if added else "（无）")
    print("当前软件总数:", len(data["softwares"]))
    for s in data["softwares"]:
        print(f"  - {s['name']:<16} v{s['version']:<8} {','.join(s['platforms'])}")


if __name__ == "__main__":
    main()
