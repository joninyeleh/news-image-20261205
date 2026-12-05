# World News — Saturday 5 December 2026

[![news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/joninyeleh/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/joninyeleh/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

One image that sums up the world's news of **Saturday 5 December 2026**, drawn
as an illustrated newspaper front page: a masthead naming the day, six story
panels with original vector-style illustrations, and an "also today" ticker.

`main.ts` (Node 22, standard library only, no network) copies the shipped
`entry.png` (1024×1024, under 1 MiB) to `/output/entry.png` — or to
`$MAKEFUN_OUTPUT_DIR/entry.png` / a path given as an argument — and verifies
the written bytes against the repository image by SHA-256, so repeated runs
produce identical output.

## The six stories

1. **U.S. F-16 down near Hormuz, pilot rescued** — a U.S. F-16 went down near
   the Strait of Hormuz; a Saronic Corsair drone boat rescued the pilot, the
   cause was still unclear with early indications of a shootdown, and
   President Trump said the pilot was "in great shape".
   Sources: Reuters / WSJ / CNN —
   https://www.reuters.com/world/middle-east/f-16-goes-down-near-iran-pilot-rescued-by-drone-boat-wsj-reports-2026-12-04/
   · https://www.cnn.com/2026/12/04/politics/us-fighter-down-strait-of-hormuz-pilot-rescued?cid=external-feeds_iluminar_meta
2. **Kyiv hit again; blast at Russia nuclear centre** — Russian drone strikes
   damaged Germany's embassy and the National Opera house in Kyiv and Berlin
   summoned Russia's ambassador; five staff died in a gunpowder explosion at
   the Sarov nuclear research centre, with officials saying no radiation was
   released.
   Sources: BBC/CNN reporting via
   https://www.thedailycontext.com/article/russian-strikes-kyiv-german-embassy-national-opera-damaged-25-killed-ukraine-december-2026
   · https://www.breitbart.com/national-security/2026/12/04/russian-nuclear-weapons-center-reports-spontaneous-deadly-gunpowder-explosion/
3. **Papua unrest toll rises to 62 dead** — Indonesian police reported 62 dead,
   69 injured and 11,111 displaced in unrest across Papua after the
   1 December independence-anniversary protests, with 39 deaths in Wamena.
   Sources: AP / Al Jazeera —
   https://www.ktsa.com/death-toll-rises-to-62-in-unrest-in-indonesias-papua-region-after-independence-anniversary/
   · https://www.devdiscourse.com/article/international/4016496-at-least-62-killed-in-indonesias-papua-riots-since-tuesday-police-say
4. **Winter floods swamp Gaza tent camps** — heavy rain flooded some 20,000
   displacement tents, the UN urged removal of obstacles to aid, and the
   international stabilization force said up to 500 peacekeepers would deploy
   to Rafah within 60 days.
   Sources: https://bahamasspectator.com/israel-and-hamas-urged-to-remove-obstacles-to-aid-as-storms-batter-gaza/
   · https://www.devdiscourse.com/article/international/4016085-foreign-peacekeepers-to-deploy-to-gaza-within-60-days-commander-says
5. **Nvidia chief grilled over chips to China** — CEO Jensen Huang told a
   Senate committee that computers containing Nvidia chips were being
   smuggled into China and that he should have been more careful.
   Sources: Le Monde / USA Today —
   https://www.lemonde.fr/en/international/article/2026/12/04/i-should-have-been-more-careful-grilled-by-us-senators-jensen-huang-admits-nvidia-chips-were-smuggled-to-china_6794944_4.html
   · https://www.usatoday.com/story/news/politics/2026/12/03/jensen-huang-senate-grilling-takeaways/93073167007/
6. **Record El Niño to burn into 2027** — the WMO called it the strongest
   El Niño since 1950 (Pacific surface temperatures about +3.6 °C above
   normal), and India's central bank raised its repo rate 50 basis points to
   6% as food inflation bit.
   Sources: https://www.onemint.com/articles/record-el-nino-2027-heat-will-food-vegetable-prices-rise-india
   · https://www.outlookmoney.com/invest/rbi-repo-rate-50-bps-hike-february-2027-rate-pause-or-further-hike

Ticker: John Bolton sentenced to six months for mishandling classified
information (WSJ/CNN); Kim Jong Un's first state visit to China (Reuters);
World Chess Championship — Javokhir Sindarov leads Gukesh Dommaraju 5.5–3.5
after a drawn game nine in Geneva (Chess.com/FIDE).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
sha256sum out/entry.png entry.png   # identical
```

## License

MIT — see [LICENSE](LICENSE). The illustration is original work drawn for
this entry; no photographs or third-party artwork are used.
