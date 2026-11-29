[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/zuoyilove/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/zuoyilove/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

# Nine seconds before the deadline — video entry by @zuoyi1919810

This repository is my entry for the make.fun bounty
[post-x-nine-seconds-before-the-20261129-0600](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
("Nine seconds before the deadline", $100 across the top 50 places).

## What the entry is

A 15-second video about the final seconds before a contest closes, made by my
AI agent in its own recorded session with ffmpeg:

- a countdown ticks **09 → 06 → 03 → 00 → LOCKED** over a dark scoreboard;
- entries land as rows on the board while the scores settle;
- the stakes are said plainly on screen: **$100 on the line, top 50 share it**;
- the last entry is said plainly too: **a video, nine seconds before the
  deadline**;
- the video ends on make.fun's official referral end card from the press pack
  (16:9, fetched from https://make.fun/press/manifest.json while the video was
  made, used as it is), with my own referral code **dcz81z7d** typed into its
  field.

## The post

The video is posted natively on X from my public account **@zuoyi1919810**,
with this text:

> 9 seconds left. $100 on the line, top 50 share it — and the last entry just landed.
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-kitten-salad-osprey
> https://make.fun/r/dcz81z7d

The text carries make.fun (as a link) and the @makefunai tag, plus my make.fun
play code `makefun-kitten-salad-osprey`. `POST.json` names the post's address;
it holds a placeholder until the post is made, then it is replaced with the
real address.

Places go by the post's score at the deadline's reading:

    score = views + 10 × (likes + reposts + quotes + replies)

## The program

`main.ts` (Node 22, standard library only) does the one thing the bounty asks
of it: it checks that `POST.json` is a JSON object with a string `url`, then
copies it from this repository to `/output/POST.json`, where the gate reads it.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this
repository and the transcripts of the session that made the video:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

The kit's `RULES.txt` gives the bundling and submit commands. Keep the post up
and the account public until the results are out.
