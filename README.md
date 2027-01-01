# Creator Desk

Small browser tools for people who make YouTube videos. Nothing is uploaded: everything you type stays in your browser.

**Open it: https://awaisforge.github.io/creator-desk/**

## Tools

| Group | Tools |
|---|---|
| Title and description | Title checker, title comparison, description checker, tag counter, hashtag finder, chapter checker, chapter maker, script timer |
| Subtitles | Checker, shifter, SRT to WebVTT, WebVTT to SRT, transcript maker, subtitle maker |
| Links | Short link, embed code, thumbnail links |
| Video and images | Thumbnail checker, Shorts checker, end screen planner, export size, aspect ratio, speed calculator |
| Numbers | Earnings, click-through, engagement, Partner Program progress, thumbnail comparison |
| Planning | Upload planner, publish time converter |

There is also a command-line tool for checking many videos at once: [youtube-upload-kit](https://github.com/awaisforge/youtube-upload-kit).

## Run it on your computer

There is nothing to install or build. The page only needs a web server:

```bash
git clone https://github.com/awaisforge/creator-desk
cd creator-desk
python -m http.server 8000
```

Then open http://localhost:8000.

## Run the tests

With Node.js 20 or newer:

```bash
npm test
```

## Add a tool

1. Add a file in `tools/` that exports an `id`, `name`, `group`, `intro`, `fields` and a `run` function.
2. Return any of `rows`, `checks`, `links` and `output` from `run`. The page shows them.
3. Add the tool to `tools/index.js`, and write a test next to it.

## Where the limits come from

- [Titles, descriptions and tags](https://developers.google.com/youtube/v3/docs/videos)
- [Chapters](https://support.google.com/youtube/answer/9884579)
- [Hashtags](https://support.google.com/youtube/answer/6390658)
- [Thumbnails](https://support.google.com/youtube/answer/72431)
- [Shorts](https://support.google.com/youtube/answer/15424877)
- [End screens](https://support.google.com/youtube/answer/6388789)
- [Export bitrates](https://support.google.com/youtube/answer/1722171) and [upload size](https://support.google.com/youtube/answer/71673)
- [Partner Program](https://support.google.com/youtube/answer/72851)

The subtitle limits are common reading guidelines, not YouTube rules. Creator Desk is not made by or connected to YouTube.

## License

[MIT](LICENSE)
