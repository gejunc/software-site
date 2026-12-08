# -*- coding: utf-8 -*-
"""把 Java 视频学习加入网站。"""

import json
import os

SITE = r"D:\ds-work\software-site"
P = os.path.join(SITE, "assets", "data", "softwares.js")

DL = "https://github.com/gejunc/software-site/releases/download/java"

ENTRY = {
    "id": "java-video-learner",
    "name": "Java 视频学习",
    "englishName": "JavaVideoLearner",
    "subtitle": "46 节代码生成的视频课 · 92 道练习题 · 内置代码台",
    "version": "1.0.0",
    "updated": "2026-11-12",
    "status": "released",
    "statusText": "已发布",
    "platforms": ["Windows"],
    "tags": ["Java", "编程教学", "离线可用"],
    "icon": "assets/img/java-video-learner/icon.png",
    "intro": "把「看视频 + 读代码 + 做练习 + 动手跑 + 记笔记 + 跟进度」放在一起的 Java 学习软件。视频不是录屏，而是用代码逐帧画出来的动画课，带中文旁白和字幕；代码台直接调用本机 JDK，写错立刻看到 javac 的原始报错。",
    "highlights": [
        {"value": "46", "label": "节视频课"},
        {"value": "14", "label": "个章节"},
        {"value": "88", "label": "分钟视频"},
        {"value": "92", "label": "道练习题"},
    ],
    "screenshots": [
        {"src": "assets/img/java-video-learner/shot1.png",
         "caption": "主界面：左侧课程目录，中间播放器，下方代码示例与笔记"},
    ],
    "features": [
        {"title": "视频是代码画出来的",
         "desc": "Pillow 逐帧渲染 1920×1080 画面，自写 Java 语法高亮，系统 TTS 合成中文旁白，ffmpeg 直接编码。没有录屏，改一个字重出一版。"},
        {"title": "代码台真的编译运行",
         "desc": "内置编辑器，Ctrl+Enter 调用本机 javac 编译、java 执行。编译错误原样展示文件名和行号，支持标准输入，死循环自动杀进程。"},
        {"title": "92 道练习题都带可运行答案",
         "desc": "每课 2 道，含提示、参考答案、讲解。答案能直接一键丢进代码台跑，不是伪代码。"},
        {"title": "覆盖到并发实战",
         "desc": "从 hello world 到泛型、Stream、线程池、CompletableFuture，最后用一个命令行记账本把全部知识串起来。"},
        {"title": "完全离线",
         "desc": "视频、练习、数据都在本地。断网能学，不收集任何数据。进度和笔记存本地，拷走文件夹就能带走。"},
    ],
    "requirements": [
        {"label": "操作系统", "value": "Windows 10 / 11（64 位）"},
        {"label": "磁盘空间", "value": "约 400 MB"},
        {"label": "内存", "value": "2 GB 以上"},
        {"label": "代码台额外依赖", "value": "本机需装有 JDK 17 或更高；没装也能看视频做题，只是不能编译"},
    ],
    "downloads": [
        {
            "label": "Windows 安装包",
            "url": f"{DL}/JavaVideoLearner-Setup-1.0.0.exe",
            "size": "约 200 MB",
            "note": "向导式安装，自动创建快捷方式，带卸载程序，卸载保留学习数据",
        },
    ],
    "changelog": [
        {
            "version": "1.0.0",
            "date": "2026-11-12",
            "items": [
                "46 节课，14 章，88 分钟视频",
                "92 道练习题，答案可直接运行",
                "内置代码台：调用本机 javac / java",
                "第 14 章项目实战：命令行记账本",
            ],
        },
    ],
    "known": [
        "代码台依赖本机 JDK：可用 winget install EclipseAdoptium.Temurin.21.JDK 安装",
        "安装包未做数字签名，首次运行可能被 SmartScreen 提示，点「更多信息 → 仍要运行」即可",
    ],
}


def main():
    raw = open(P, encoding="utf-8").read()
    marker = "window.SITE_DATA = "
    start = raw.index(marker) + len(marker)
    body = raw[start:].rstrip().rstrip(";")
    data = json.loads(body)

    if any(s["id"] == ENTRY["id"] for s in data["softwares"]):
        print("已存在，跳过")
    else:
        # 放在 C++ 学习后面（第二个），保持编程课在一起
        idx = next((i for i, s in enumerate(data["softwares"])
                    if s["id"] == "cpp-video-learner"), -1)
        data["softwares"].insert(idx + 1, ENTRY)
        print("已插入到第", idx + 2, "位")

    out = ("/* 站点数据：加新软件就在这里加一条，页面会自动渲染 */\n"
           "window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n")
    open(P, "w", encoding="utf-8").write(out)

    print("\n当前软件：")
    for s in data["softwares"]:
        print(f"  - {s['name']:<16} {','.join(s['platforms'])}")


if __name__ == "__main__":
    main()
