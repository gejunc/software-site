# -*- coding: utf-8 -*-
"""把网站上的 macOS 下载项指向 GitHub Releases 的固定地址。"""

import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, "assets", "data", "softwares.js")

REPO = "https://github.com/gejunc/CppVideoLearner"
TAG = "mac-latest"

raw = open(P, encoding="utf-8").read()
marker = "window.SITE_DATA = "
start = raw.index(marker) + len(marker)
body = raw[start:].rstrip().rstrip(";")
data = json.loads(body)

sw = data["softwares"][0]
assert sw["id"] == "cpp-video-learner"

# 去掉旧的 macOS 占位项
sw["downloads"] = [d for d in sw["downloads"]
                   if not str(d.get("label", "")).startswith("macOS")]

sw["downloads"].extend([
    {
        "label": "macOS (Apple Silicon)",
        "url": f"{REPO}/releases/download/{TAG}/CppVideoLearner-arm64.zip",
        "size": "约 226 MB",
        "note": "M1 / M2 / M3 / M4 芯片。下载后解压，把 App 拖进「应用程序」",
    },
    {
        "label": "macOS (Intel)",
        "url": f"{REPO}/releases/download/{TAG}/CppVideoLearner-x64.zip",
        "size": "约 226 MB",
        "note": "2020 年及更早的 Intel Mac。首次打开若被拦截：右键 App → 打开",
    },
])

if "macOS" not in sw["platforms"]:
    sw["platforms"].append("macOS")

sw["platformNote"] = ("Windows 版为安装包；macOS 版由 GitHub Actions 自动构建，"
                      "按你的 Mac 芯片选 arm64 或 x64。")

out = ("/* 站点数据：加新软件就在这里加一条，页面会自动渲染 */\n"
       "window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n")
open(P, "w", encoding="utf-8").write(out)

print("已更新下载项：")
for d in sw["downloads"]:
    print(f"  - {d['label']:<24} {d.get('size','')}")
