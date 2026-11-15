# -*- coding: utf-8 -*-
"""把三个软件的图标和截图整理到网站素材目录。"""

import os
import shutil

from PIL import Image

SITE = r"D:\ds-work\software-site"
IMG = os.path.join(SITE, "assets", "img")
TMP = os.path.join(SITE, ".tmp")

APPS = [
    {
        "id": "write-studio",
        "ico": r"D:\ds-work\WriteStudio\Assets\app.ico",
        "shot": os.path.join(TMP, "shot-writestudio2.png"),
    },
    {
        "id": "shiguang-diary",
        "ico": r"D:\ds-work\ShiGuangDiary\Assets\app.ico",
        "shot": os.path.join(TMP, "shot-shiguang.png"),
    },
    {
        "id": "video-learner-player",
        "ico": None,   # 下面自动找
        "shot": os.path.join(TMP, "shot-videolearner.png"),
    },
]

# 视频学习播放器：在项目里找图标
candidates = [
    r"D:\ds-work\VideoLearner\build\icon.ico",
    r"D:\ds-work\VideoLearner\build\icon.png",
    r"D:\ds-work\VideoLearner\icon.ico",
    r"D:\ds-work\VideoLearner\icon.png",
    r"D:\ds-work\VideoLearner\视频学习播放器\_internal\icon.ico",
]
for c in candidates:
    if os.path.isfile(c):
        APPS[2]["ico"] = c
        break

for app in APPS:
    out_dir = os.path.join(IMG, app["id"])
    os.makedirs(out_dir, exist_ok=True)

    # ---- 图标
    icon_path = os.path.join(out_dir, "icon.png")
    if app["ico"] and os.path.isfile(app["ico"]):
        im = Image.open(app["ico"])
        # ico 里可能有多尺寸，取最大的那帧
        try:
            sizes = im.info.get("sizes")
            if sizes:
                im.size = max(sizes)
        except Exception:
            pass
        im = im.convert("RGBA")
        im = im.resize((1024, 1024), Image.LANCZOS)
        im.save(icon_path)
        print(f"[{app['id']}] 图标 -> {icon_path}  (源: {os.path.basename(app['ico'])})")
    else:
        print(f"[{app['id']}] 没有图标源，跳过")

    # ---- 截图（缩到 1600 宽）
    if os.path.isfile(app["shot"]):
        shot_path = os.path.join(out_dir, "shot1.png")
        im = Image.open(app["shot"]).convert("RGB")
        w, h = im.size
        if w > 1600:
            im = im.resize((1600, int(h * 1600 / w)), Image.LANCZOS)
        im.save(shot_path, quality=92)
        print(f"[{app['id']}] 截图 -> {shot_path}  {im.size[0]}x{im.size[1]}")
    else:
        print(f"[{app['id']}] 截图缺失: {app['shot']}")
