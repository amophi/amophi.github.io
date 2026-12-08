# Convert the source pictures into web-sized WebP files under assets/img/.
# Sources: captures of the projects' own public pages, the teams' sites and repositories, the games' store page.
# They are kept in tools/sources/ (not committed; the WebP files under assets/img/ are what the site uses).
# Run from the repository root:  python tools/prep_images.py [folder that holds the sources]
import os, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "sources")
OUT = os.path.join(os.path.dirname(HERE), "assets", "img")
os.makedirs(OUT, exist_ok=True)

PHONE = (301, 272, 1701, 1672)      # the phone on the SoundVisualizer product page, with room around it
PAGE = (0, 140, 2880, 1800)         # a product page below its white menu bar

# name: (source file, max width, crop box in source pixels or None)
JOBS = {
    # hero: the same phone while its edge shows three kinds of sound
    "hero-sv-1": ("sv_hero_frame_4.png", 900, PHONE),
    "hero-sv-2": ("sv_hero_frame_5.png", 900, PHONE),
    "hero-sv-3": ("sv_hero_frame_6.png", 900, PHONE),

    # SoundVisualizer
    "sv-android-page": ("sv_hero_frame_4.png", 1800, PAGE),
    "sv-windows-page": ("sv_win_frame_2.png", 1800, PAGE),
    "sv-demo-1": ("sovis_demo_wave_3.png", 1368, None),
    "sv-demo-2": ("sovis_demo_wave_5.png", 1368, None),
    "sv-demo-3": ("sovis_demo_wave_1.png", 1368, None),
    "sv-android": ("sv_android_banner.png", 2000, None),
    "sv-windows": ("sv_windows_screens.png", 2400, None),
    "t-sv": ("sv_hero_frame_4.png", 1100, (301, 200, 2701, 1700)),

    # SwapStay
    "swapstay-desk": ("swapstay_home_desk.png", 1800, None),
    "swapstay-phone": ("swapstay_home_phone.png", 900, None),
    "swapstay-explore": ("swapstay_explore_desk.png", 1800, None),
    "swapstay-explore-phone": ("swapstay_explore_phone.png", 900, None),
    "swapstay-fee": ("swapstay_fee.png", 1800, None),
    "t-swapstay": ("swapstay_home_desk.png", 1100, None),

    # CampusScanner
    "campusscanner-desk": ("mevi_scr-cs-desk.webp", 1280, None),
    "campusscanner-explore": ("mevi_scr-cs-explore.webp", 600, None),
    "campusscanner-list": ("mevi_scr-cs-list.webp", 600, None),
    "campusscanner-detail": ("mevi_scr-cs-detail.webp", 600, None),
    "t-campusscanner": ("mevi_scr-cs-desk.webp", 1000, None),

    # GCS
    "gcs-phone": ("gcs_home_phone.png", 900, None),
    "gcs-archive-phone": ("gcs_archive_phone.png", 900, None),
    "t-gcs": ("gcs_home_phone.png", 520, None),

    # games
    "pildong-1": ("pildong_1.png", 1280, None),
    "pildong-2": ("pildong_2.png", 1280, None),
    "pildong-3": ("pildong_3.png", 1280, None),
    "pildong-4": ("pildong_4.png", 1280, None),
    "pildong-5": ("pildong_5.png", 1280, None),
    "t-pildong": ("pildong_4.png", 1000, None),
    "dead0": ("game_d19a1afe.png", 1400, None),
    "t-dead0": ("game_d19a1afe.png", 900, None),
    "highscore": ("game_d9da1afe.png", 1000, None),
}

for name, (path, maxw, crop) in JOBS.items():
    im = Image.open(os.path.join(SRC, path)).convert("RGB")
    if crop:
        im = im.crop(crop)
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    dst = os.path.join(OUT, name + ".webp")
    im.save(dst, "WEBP", quality=80, method=6)
    print(f"{name:26} {im.width}x{im.height}  {os.path.getsize(dst)//1024} KB")
