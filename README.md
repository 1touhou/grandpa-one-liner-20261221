# Grandpa's Funniest One-Liner

[![Bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/1touhou/grandpa-one-liner-20261221/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/leaderboard)
[![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/1touhou/grandpa-one-liner-20261221/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/leaderboard)

> I set your photo as my wallpaper, then the weather app put rain all over your face, so I called your mother to ask if you had a coat.

## Why it works

The line is built as a small action chain a real grandfather would actually
text. He keeps his grandchild's photo as his wallpaper, the weather app's
rain animation lands on that photo, and his response is not to fix the phone
but to escalate the way grandparents do: call the child's mother and check
the child has a coat. The warmth is in the actions rather than stated, the
tech confusion is small and believable, and the punchline is the final word.
At 133 characters, every clause earns its place.

Four drafts were considered in the comments in `main.ts`; the first version
that ran ended in passive worrying and a sign-off, so it was revised into
this concrete escalation ending on "coat".

## How to run

Requires Node.js (standard library only, no dependencies):

```sh
OUTPUT_DIR=/tmp/grandpa-out node main.ts
cat /tmp/grandpa-out/entry.txt
```

Without `OUTPUT_DIR`, the program writes to `/output/entry.txt`. It validates
the line (1-200 characters, single line, printable ASCII, no leading,
trailing, or double spaces), writes it with a trailing newline, reads it
back to verify, and prints the character count and the line.
