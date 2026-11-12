# -*- coding: utf-8 -*-
"""给 C++ 视频学习补上 macOS 的下载位（构建中，禁用态）。"""

import json
import os

P = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                 "assets", "data", "softwares.js")

raw = open(P, encoding="utf-8").read()
start = raw.index("window.SITE_DATA = ") + len("window.SITE_DATA = ")
body = raw[start:].rstrip().rstrip(";")
data = json.loads(body)

sw = data["softwares"][0]
assert sw["id"] == "cpp-video-learner"

# 平台列表补上 macOS
if "macOS" not in sw["platforms"]:
    sw["platforms"].append("macOS")

# 加一个禁用的 macOS 下载项
sw["downloads"] = [d for d in sw["downloads"]
                   if not str(d.get("label", "")).startswith("macOS")]
sw["downloads"].append({
    "label": "macOS 版",
    "url": "#",
    "size": "—",
    "disabled": True,
    "disabledText": "需要 macOS 环境出 .dmg，打包流程与 CI 已就绪",
    "note": "会同时提供 Apple Silicon (arm64) 与 Intel (x64) 两个包",
})

sw["platformNote"] = ("Windows 版已发布；macOS 版的代码、构建配置和 GitHub Actions "
                      "均已就绪，只差一台 macOS 环境跑 build:mac。")

out = ("/* 站点数据：加新软件就在这里加一条，页面会自动渲染 */\n"
       "window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n")
open(P, "w", encoding="utf-8").write(out)
print("已更新，下载项：")
for d in sw["downloads"]:
    print("  -", d["label"], "(disabled)" if d.get("disabled") else "")
