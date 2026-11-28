# Media guide

Every image and video on the site is declared in **`src/content/media.ts`**.

## Current state: free-licensed photography

The site uses free-licensed photographs from Wikimedia Commons. Each one is public domain, CC0, or CC BY, and nothing is share-alike or non-commercial. Each image's author, source page, and license are recorded in `src/content/media-credits.json` and shown publicly at **/credits**, which the footer links to. **CC BY images require that attribution, so keep /credits live while they are in use.**

Selection rules that were applied:
- No military photos that show identifiable service members, to avoid implying endorsement. The two U.S. DoD photos in use show only a hand and an anonymous silhouette, and /credits carries DoD's required non-endorsement notice.
- No visible brand logos.
- No people presented as Legacy Holdings staff, partners, or clients. The /credits page states that the images are illustrative.

All images were resized to a maximum width of 2560px and recompressed. `next/image` serves responsive AVIF/WebP versions. A shared CSS grade (`.grade` in `globals.css`) unifies their color.

There is **no hero video yet.** The only suitably licensed clip found didn't fit the brief, so the hero plays a sequence of crossfading stills with a slow push-in. The video pipeline is ready: add `video` sources to a hero slot (see below).

Each slot keeps a `plate` (original generative SVG artwork in `src/components/media/plates.tsx`) as a fallback if its file is removed.

## Replacing a slot

1. Put files in `public/media/` (for example `public/media/hero/01-horizon.mp4`).
2. In `src/content/media.ts`, add `image` and/or `video` to the slot, and add a matching entry (author, source page, license) to `src/content/media-credits.json`:

```ts
{
  caption: "Industrial landscape at sunrise",
  alt: "Aerial view of a manufacturing campus at sunrise.",
  plate: "horizon", // kept as the fallback
  image: "/media/hero/01-horizon-poster.avif",
  video: {
    webm: "/media/hero/01-horizon-1080.webm",
    mp4: "/media/hero/01-horizon-1080.mp4",
    mobileMp4: "/media/hero/01-horizon-720.mp4",
  },
  credit: "hero-horizon", // key in media-credits.json
}
```

A slot with a video renders `<video>`. A slot with only an image renders `next/image`. A slot with neither falls back to its plate.

**Use only media you have the rights to use.** Keep a record of each file's source and license, both in `credit` and in the table below.

## Hero sequence

`heroSequence` plays in order and crossfades between shots. Video slots advance when the clip ends. Still and plate slots advance every 7 seconds. Visitors can pause at any time, and playback pauses automatically when the hero is off-screen, when the tab is hidden, and by default for reduced-motion users.

| # | Intended shot |
|---|---|
| 1 | Aerial footage of an American industrial facility at sunrise |
| 2 | Warehouse or distribution operations |
| 3 | Close-up of hands, tools, and craftsmanship |
| 4 | HVAC technicians, rooftop units, or service vehicles |
| 5 | An owner walking through their facility |

## Recommended specs

| Asset | Spec |
|---|---|
| Hero video, desktop | 1920×1080 (4K master optional), 8–12 s, no audio track, WebM (VP9/AV1, ~3–5 Mbps) plus MP4 (H.264, ~5–6 Mbps), `-movflags +faststart` |
| Hero video, mobile | 1280×720 or a vertical 720×1280 crop, MP4 H.264, ~1.5–2 Mbps |
| Poster / still | AVIF or WebP, 2560px wide (1600px for panels), first frame of the clip |
| Industry panels | Portrait-safe composition: panels are tall on desktop and 3:4 on mobile |

Example encode commands (ffmpeg):

```sh
ffmpeg -i master.mov -an -vf "scale=1920:-2" -c:v libvpx-vp9 -b:v 4M -row-mt 1 01-horizon-1080.webm
ffmpeg -i master.mov -an -vf "scale=1920:-2" -c:v libx264 -crf 23 -preset slow -movflags +faststart 01-horizon-1080.mp4
ffmpeg -i master.mov -an -vf "scale=1280:-2" -c:v libx264 -crf 26 -preset slow -movflags +faststart 01-horizon-720.mp4
ffmpeg -i master.mov -vframes 1 -vf "scale=2560:-2" 01-horizon-poster.png   # then convert to AVIF/WebP
```

Grading: the site applies dark legibility gradients, a vignette, and film grain over all media, so deliver footage with natural contrast. Warm, low-sun light suits the bronze palette best.

## Media inventory

| File | Author | License | Source |
|---|---|---|---|
| `public/media/hero-refinery-dusk.jpg` | Carol M. Highsmith | Public domain | [source](https://commons.wikimedia.org/wiki/File:Dusk_view_of_the_Valero_Energy_Corporation%27s_refinery_in_Port_Arthur,_Texas_LCCN2014633835.tif) |
| `public/media/hero-warehouse.jpg` | Walmart Corporate | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [source](https://commons.wikimedia.org/wiki/File:Refrigeration_Warehouse.jpg) |
| `public/media/hvac-gauge.jpg` | U.S. Air force photo by Senior Airman Thomas Karol | Public domain | [source](https://commons.wikimedia.org/wiki/File:HVAC-_Bringing_the_Heat_(8198793).jpg) |
| `public/media/factory-hall-1936.jpg` | Finnish Heritage Agency (Museovirasto), via Finna | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [source](https://commons.wikimedia.org/wiki/File:A_factory_hall,_machinery_and_a_worker_of_Toppila_Oy_1936_(JOKAKAL3B-3879).tif) |
| `public/media/welder-sparks.jpg` | Petty Officer 1st Class Russell Stewart | Public domain | [source](https://commons.wikimedia.org/wiki/File:Sparks_110718-N-LL945-105.jpg) |
| `public/media/factory-hall-1934.jpg` | Finnish Heritage Agency (Museovirasto), via Finna | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [source](https://commons.wikimedia.org/wiki/File:The_hall,_machinery_and_workers_at_the_factory_of_Veljekset_%C3%85str%C3%B6m_Oy_1934_(JOKAKAL3B-3617).tif) |
| `public/media/foundry-pour.jpg` | Lowe, Jet, creator | Public domain | [source](https://commons.wikimedia.org/wiki/File:MOLTEN_METAL_FROM_ELECTRIC_MELTING_FURNACE_IS_TRANSFERRED_THROUGH_RUNNER_BOX_TO_HOLDING_FURNACE_PRIOR_TO_POURING._VIEW_FROM_BEHIND_%22NORTH_STATION%22_IN_CAST_SHOP._THE_RUNNER_HAER_NY,15-BUF,25-51_(CT).tif) |
| `public/media/foundry-furnace.jpg` | Lowe, Jet, creator | Public domain | [source](https://commons.wikimedia.org/wiki/File:MOLTEN_METAL_FROM_ELECTRIC_MELTING_FURNACE_IS_TRANSFERRED_THROUGH_RUNNER_BOX_TO_HOLDING_FURNACE_PRIOR_TO_POURING._VIEW_FROM_BEHIND_%22NORTH_STATION%22_IN_CAST_SHOP._THE_RUNNER_HAER_NY,15-BUF,25-50_(CT).tif) |
| `public/media/plant-floor.jpg` | Alamance County Public Libraries, via the Digital Public Library of America | Public domain | [source](https://commons.wikimedia.org/wiki/File:View_of_plant_floor_with_many_workers_using_manufacturing_equipment_at_various_stations_-_DPLA_-_05f5928aa6a980e2d6f2902bd45fbf25.jpg) |
| `public/media/dusk-reflection.jpg` | W.carter | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [source](https://commons.wikimedia.org/wiki/File:Sunset_over_Trommekilen_from_Norrkila_6.jpg) |
| `public/media/sugar-refinery-dusk.jpg` | booledozer | Public domain | [source](https://commons.wikimedia.org/wiki/File:Distant_Redpath_Sugar_Refinery,_at_dusk,_2015_01_30.jpg) |
| `public/media/boiler-room.jpg` | Braedencapaul | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [source](https://commons.wikimedia.org/wiki/File:Boiler_room_in_a_high_school.jpg) |
| `public/media/office-city-view.jpg` | YUEO YRUAIN LUKAM | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [source](https://commons.wikimedia.org/wiki/File:HK_WCN_Wan_Chai_North_HKCEC_window_view_office_buildings_city_April_2024_R12S_01.jpg) |
| `public/media/facade-maintenance.jpg` | Retired electrician | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [source](https://commons.wikimedia.org/wiki/File:Moscow,_Kadashevskaya_6,_washing_facade,_May_2026_01.jpg) |
| `public/media/loading-dock.jpg` | darkday from Brisbane, Australia | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [source](https://commons.wikimedia.org/wiki/File:Loading_Dock_(14040923789).jpg) |

When you replace a file, update `media-credits.json` too, because /credits is generated from it.
