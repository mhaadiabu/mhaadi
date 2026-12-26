---
title: '2026, from the inside'
date: 'December 26, 2026'
description: 'what 2026 looked like from where i was standing'
---

if you only looked at my GitHub graph for 2026, it would look like a very tidy year.

3,992 contributions. 409 pull requests, 386 of them merged. 23 new repos. three packages on npm. 14 versions of @mhaadi/svg. and 133 pull requests sent to repos that aren't mine.

from the outside, it reads like one long run. from the inside, it was a series of switches: how i wrote code, what i wrote it on, who i was building with, and what i was willing to call good enough. the numbers don't show any of that. they don't show the todo app that broke, the laptop that couldn't keep up, or the release i sat on for weeks because it wasn't ready.

so this is the year from where i was standing. it starts in the last week of december 2025, because that's where my 2026 actually started.

## before the clankers

i finished december 2025 with 232 contributions on GitHub. 149 of them landed between the 23rd and the 31st. that stretch is where this whole year began.

the feeling i remember is that i had to get better. not in a vague, new-year-resolution way. i had been writing software for a while and i still felt like i was borrowing the backend from other people. so i went back to the fundamentals with one goal: get comfortable with the core of backend and API work.

the first thing i built was a todo app in JavaScript. the point wasn't the todo app. i wanted to understand state management and the React ideas underneath it. it broke in ways i couldn't figure out. that was frustrating, and it was also exactly the point. so i rebuilt it as [TaskThing](https://github.com/mhaadiabu/TaskThing), in TypeScript.

TypeScript didn't magically fix the app, but the errors pointed at the parts i had been hand-waving. i could finally see what was going on. i didn't want to leave it as another todo app, so i wired up auth. then i learnt tRPC while wiring it in, which is still my favourite way to learn anything: pick the thing i can't do yet, find the smallest excuse to need it, and figure it out on the way to something working. i pushed 61 commits to TaskThing before the new year.

on december 27, while TaskThing was still taking shape, i started SchoolThing. it's a school management system for tertiary institutions, and it started as something of a product i was working on that i admitted might not go far. now it's what i'm using for my final-year project. the first five days were 59 commits. it's a group project, and if you know me, you probably know i'm the one doing all the work: the repo has 1,083 commits from me by december, which tells you how much of my year it took.

then the calendar turned and the pattern of the first four months set in. SchoolThing was the base layer. everything else went on top of it: TaskThing, a hospital management system for the clinic at my school, a multi-university exam system. from january onward i was also helping a friend with an analytics dashboard for his final-year project.

i wasn't doing any of this without agents, though. opus 4.5 dropped on november 24, 2025, and by december i was using agents. but the ai-generated code wasn't good enough for me to trust yet. a lot of it would have been better off written by hand, so i didn't use them much until 5.3 codex came out in february. 5.4 in march was the oh shit moment, and that's when i started to use them more. the logs on my machine only start on may 30, because that's when i set up OpenCode on the new laptop. before that, from january to april, most of the work was still mine: the commits were typed, the errors were mine, and the fixes came from reading things until they made sense. just me, docs, and a browser with too many tabs open.

there was nothing published either. no npm packages, no blog posts. i started mhaadi.dev on april 15 and spent four days on it: a 404 page, a projects page, a blog section, a footer, fonts, a theme toggle, a deploy to Cloudflare Workers. it wouldn't get its first post for another six weeks.

april and may were the floor of the year: 84 and 82 contributions. i was deep in SchoolThing and i hadn't put anything out into the world. if you had told me in april that i would end the year with three packages, an SVG library and more than 1,700 agent sessions and threads behind me, i'd have asked what an agent session was. then may arrived, and three things showed up at once: a new laptop, a blog, and a library.

## a blog, a library, and another laptop

on may 29, another laptop arrived. before it, i had been working on a smaller, low-spec windows 10 machine that would lag like two seconds after every line i typed. an exaggeration, but only just. it was slow enough that i was always waiting on it, and waiting on your computer is a miserable way to write software.

the new one was a different machine entirely. on may 30 i installed Arch with GNOME. niri came right after, and the first thing i ever set up in T3 Code, on may 31, was niri: the thread is literally called "Set up Niri on this machine". that desktop has been with me for the rest of the year. i'd rice it properly in november.

the bigger thing that week was BetterSVG. i started it on may 24, five days before the laptop arrived, and 0.1.0 was on npm by may 26. i've told the build story in [how i built BetterSVG](/blog/how-i-built-bettersvg), so i'll keep this short: [Derrick](https://x.com/uxderrick) was building [Navii](https://navii.dev) and wanted a simpler way to render the avatars it generated in React and React Native. i remembered [Astro Icon](https://www.astroicon.dev/), and a couple of days later i had a React component on npm. the first release was tiny. it was also the first thing i'd ever published.

then, on may 30, the blog went up. the first post was [hello](/blog/hello), a short note about wanting somewhere to dump my thoughts. i had built the site in april, but the first post waited until the end of may, which tells you something about how long i sit on things.

the same day i recorded my first OpenCode session. the title was "Install T3-Code AppImage". i had no idea what i was doing. the first T3 Code thread came a day later. that's how the agent tooling on the new laptop starts: not with a grand plan, but with an app i was trying to install and a desktop i wanted to try.

june was OpenCode all day: 292 sessions, then 250 in july. mostly UI bugs, mostly on free models with names like big-pickle, minimax-m3 and deepseek-v4-flash-free. SchoolThing took a lot of them, and so did BetterSVG. on june 10, 0.2.0 added React Native, Vue and Svelte adapters. on the 23rd and 25th, 0.2.2 and 0.2.3 followed (that's the whole `import.meta.glob` / Metro story, which lives in the build post).

i also sent my first PR to Derrick's Navii repo on june 28. it got closed, and the second one merged on july 20 with Vue, Svelte and React Native SDKs. that was the start of the year's other big habit: working in other people's repos. there's a chapter for that later.

the Codex CLI shows up in my logs for the first time on july 13. six days later, on july 19, i published my second post, [if it works, don't touch it](/blog/if-it-works-dont-touch-it), which is still the thing i'd point someone to if they asked what i think about breaking things on purpose.

by the end of july i had a blog, a library with four adapters, a desktop that didn't lag, and a new way of working that i didn't have a name for yet. on july 27, i started an internship at the Ministry of Defence. and august turned out to be a month of other people's problems.

## two months of other people's problems

august and september were not about my things.

i was interning at the Ministry of Defence's IT unit. i started on july 27, it was officially meant to end on august 28, and it ran through to september 4. i'll spare you the details of the internship itself. what matters for this story is that it overlapped with everything else in this chapter.

on august 2, [Kenneth](https://x.com/okenneth2255) and i started Finora for the MTN MoMo Fintech Lab hackathon. the one-line version is that Finora is a financial OS client and an MCP for AI chatbots and agents. Kenneth and i went at it hard: 35 pull requests to the upstream repo in august alone. moving from npm to Bun, setting up Turborepo, migrating to NativeWind, swapping in LegendList, the AI model gateway, Gmail OAuth on a deployed worker, the landing page, the mobile composer. every week it was something.

a few days later, on august 8 and 9, i ported Thinking Orbs to React Native. Thinking Orbs is the animated thinking indicator [Jakub Antalik](https://x.com/jakubantalik) and [Alex Brinza](https://x.com/a_brinza) made for the web. i rebuilt it in React Native with Reanimated and Skia, published [`@mhaadi/thinking-orbs-native`](https://www.npmjs.com/package/@mhaadi/thinking-orbs-native) on august 9, and put a docs site up at [orbs-native.mhaadi.dev](https://orbs-native.mhaadi.dev) on the 13th. 0.1.2 came on october 1. npm reports 2,245 downloads this year, which is more than i expected for a port of someone else's loading animation.

near the end of august i rebuilt mhaadi.dev on Astro and Tailwind. on august 28 i published the long one: [i was looking for a movie when i found software](/blog/how-i-got-into-software-engineering). that's the origin story, so i won't retell it here. near the end of the post i wrote that i was also working on something with Kenneth and would tell you about it soon enough. that was Finora.

in september i took SchoolThing apart properly. on the 6th i spent a 313-item thread called "Sharpen Plan Through Grilling" having an agent grill me about my own plan until it held up. "Implement Phases 1 and 2" followed on the 8th with 210 items, then a pass to make the system docs human-readable on the 10th. september ended up with 21 PRs on SchoolThing. letting a robot ask me hard questions about my own work is one of the more useful things i did all year.

also on september 16, Kenneth started Expojet, a CLI that scaffolds Expo apps with auth, styling, navigation, a database and monitoring already wired up. [`create-expojet`](https://www.npmjs.com/package/create-expojet) 0.1.0 went up on september 17 and reached 13 versions by october 8, ending on 0.8.1. i sent 20 PRs upstream: the docs home and stack builder, the docs palette, a release-notes template that gives contributors credit, a CI thing called release balls, a contributor-trust check called vouch, and a pile of generator and preset fixes.

by the end of september, BetterSVG was at 0.2.3, Thinking Orbs Native was on npm, Expojet was releasing weekly, Finora was real, and SchoolThing had a plan it deserved. i was also starting to notice that i cared a lot about the small things: the spacing, the wording, the colour, the way a button behaves when you press it. then october arrived and i went on a releasing spree.

## seven releases and a pitch

between october 2 and november 20, i published seven versions of [`@mhaadi/svg`](https://www.npmjs.com/package/@mhaadi/svg): 0.3.0, 0.3.1, 0.4.0, 0.4.1, 0.4.2, 0.5.0 and 0.5.1. seven releases in seven weeks. i don't think i've ever shipped that fast in my life.

the headlines: 0.3.0 added Solid, Astro and Angular adapters, which brought BetterSVG to seven frameworks. 0.3.1 added a paint override that reaches the actual shapes. 0.4.0 was sanitisation hardening, the fix for masks, icon catalogs and offline bundles. 0.4.1 and 0.4.2 were fixes on the 13th of november. 0.5.0 added catalog icon auto-registration with TypeScript suggestions, `?better-svg` static imports and tree-shaking. 0.5.1 fixed autocomplete in fresh Vite TypeScript projects and the dev-reload refresh. most of the story behind those is in the [BetterSVG post](/blog/how-i-built-bettersvg), so i won't retell it here.

on october 17, the same day 0.4.0 went out, Derrick merged the Solid, Angular and Astro SDK PRs i'd sent to Navii, all built on @mhaadi/svg 0.3.1. nine days later, on october 26, i started [Constellation](https://constellation.mhaadi.dev), a little analytics site for my packages: npm downloads, stars, issues. it's built on TanStack Start, Convex, Better Auth and ECharts, and it took a 2,117-item thread to get it out of my head. it's live at constellation.mhaadi.dev.

november was the month everything happened at once. on the 3rd Kenneth and i locked the Finora pitch, and on the 4th and 5th we presented it. the line was: "Tell Finora what to pay, by chat, email or voice. It prepares the payment. Nothing moves until you approve it with your fingerprint." i still think that's a good line. at one point while preparing, i wrote in the thread: "i hate 'timelines' like this. based on no data, mostly inaccurate." that might be the most honest thing to come out of pitch prep.

we dropped out before the next stage. that's the honest version. Finora went on hold after that: school was picking up, Kenneth's work was busy, and there's a licence to sort out before it can go further. i'll come back to that at the end.

Mates, Kenneth's project, has Sammy (Samuel Agbenyo, who leads the Expo community in Ghana) and me in it with him. the repo work started on november 6. on november 23 we picked Electron over Rune, and "Build Mates Electron App" became a 725-item thread. the first PRs went in that week. the december surge gets its own paragraph later.

on november 12 i started chat, an AI chat app at [chat.mhaadi.dev](https://chat.mhaadi.dev). TanStack Start, Clerk, Convex, shadcn/ui, Cloudflare Workers AI with gpt-oss-20b, Cloudflare AI Gateway, Parallel search. before it was an app it was a 1,336-item thread called "Plan a Web AI Chat App". it got math rendering in december. november 12 was also my busiest day of the year on GitHub: 144 contributions. that was the day the "Benchmark SVG Optimization Tradeoffs" thread started too, which is the 3,405-item thread that became the benchmark story in my BetterSVG post.

on november 21 i started ricing my desktop, which was the least productive and most satisfying thing i did all year. a Quickshell bar, a control center, a dock, a Spotlight, a notification center, a power menu, a clipboard history, a wallpaper picker, Hyprlock, Dolphin, btop, greetd. the thread is called "Rice My Setup" and it has 1,522 items. i kept going in december with Spotlight recents and translucent windows. the only deliverable was my own desktop, and honestly that's enough for me.

on november 23 i published [how i built BetterSVG](/blog/how-i-built-bettersvg), the longest thing i've written and the closest i've come to documenting a library from the first commit to the benchmark mess. it ends with me holding off on 0.5.2, which gets resolved in the next chapter.

the same week i rebuilt my voice card, the skill that tells agents how to write like me. in my own words, the old one "doesn't feel like it was made to match my voice but to match my writing for one task or writeup", which is a very neat way of saying an agent will do exactly what you taught it to do. the new one is built on examples, and on telling agents what to do instead of what not to do. if you tell an agent to find you a black cat and then say "not a pink elephant", it now has a pink elephant in mind every step of the way. so i try to just say "black cat".

around the same time i rebuilt the landing page for emojipick, a Wayland emoji picker, in Astro. i had opinions: i didn't want the picker copying to the clipboard, i wanted it filling the selected input, and i didn't want it disabling itself the moment i picked one emoji ("i'll disable myself"). the PR went in on november 29 with playground modes.

and on november 26 i rewrote my GitHub profile README. i didn't know where else to put that, so it's going here. it lists BetterSVG, Thinking Orbs Native and Expojet, which is as good a summary of the year's public output as any.

december was next. december had exams in it.

## the last stretch

december was the busiest month of my year. 595 contributions with only 26 days counted. 84 pull requests, the most of any month. and somewhere in there, exams.

the semester's exams ended on december 20. Business Policy was on the 2nd, E-business on the 5th, Systems Audit on the 15th, and in the gaps i built little study guides for myself. i'm not going to pretend that was a balanced month.

on december 18, with exams still on, PR #92 "prepare `@mhaadi/svg` 0.6.0" merged. on the 19th, #96 "release 0.6.0" merged. the work i'd been holding as 0.5.2 went out as 0.6.0: Next.js support through `withSvg()` for both Turbopack and webpack, staticContent, staticSprite, a pile of memory, cache and serialisation reductions, and security fixes. i'd held 0.5.2 back in november because i didn't want to ship it yet. by the 19th it had the Next.js work and enough verification behind it, so out it went, in the middle of exams. i don't recommend shipping during exams, but i also don't regret it.

SchoolThing had one of its best months in december: 21 PRs. Cloudflare preview environments, Convex preview deploys, a WorkOS production environment split, a UI revamp, institution access fixes. by the end of the month it had 84 ADRs and 22 plan files. the last commit was on december 22. i started it on december 27, 2025, with 59 commits in five days. a year later it's still standing. that feels good.

Mates went off in december: 40 PRs upstream in one month. the landing page got refreshed, the personal mate workspace and browser workspace landed, the composer got switched to markdown, settings got search, memory got a browser, and the app moved to BetterSVG and Hugeicons on december 5. on december 9 i spent 1,100 items on "Personal Assistant Direction" and "Desktop Direction". 44 upstream PRs by the end of the year, 42 merged, almost all of them in the last two months.

mhaadi.dev got eight PRs in december. the big one was "Improve Site Typography and Design" on december 12, a 488-item thread where i mostly had opinions about type. i asked for the section titles to read more like something i'd type, so "GitHub activity" became "green squares", and i wrote "love green squares" in the thread, which i stand by. the site also got previous and next post navigation, a gutter table of contents, oxfmt and oxlint instead of Prettier, and a move to Vite+ for the monorepo tooling. tiny site, lots of opinions. it's the only place on the internet that's actually mine, so it gets the most of me.

then came december 21. i was deep in the GitHub issue for GGDS, Ghana's government design system ([ghana-gds/ggds#9](https://github.com/ghana-gds/ggds/issues/9)). roiskid had opened ten PRs reworking the UI: removing kente strips, bands, shadows, boxes, eyebrows and the woven layer; adding dark mode, search suggestions, sheets and toasts; making the whole thing quieter and a lot more accessible. i read through the whole stack and merged it locally to look at it properly. the craft was clearly better.

and then i wrote a long comment saying the problem was the direction, not the execution. removing noise isn't the same as defining a language. once the woven work is gone, the only Ghanaian signals left were a 1px tricolour hairline and the coat of arms. the type was a generic system font stack, the flag colours were marked as placeholders, and the string files for Twi, Ewe, Ga, Hausa and Dagbani were empty while French was the only one populated. "take away the arms and these screens could be any government's." i suggested splitting the system into a service surface (forms, tables, buttons, validation, motion; restrained and universal) and a national surface (banner, header, footer, homepage, error pages, docs showcase; the stuff that should carry character), and writing a short brief for what "Ghana on the internet" should look and sound like before 0.7.

roiskid replied that day. he agreed with splitting the service surface from the national surface (#10 to #17 were the service surface; #18 wasn't part of the series), but saw the rest differently. GGDS should be the strict shared base every government site builds on, with identity left to each site. D-01 in the handover docs already sets the blue palette, flag colours as thin lines and bands, and system fonts. the Twi, Ewe, Ga, Hausa and Dagbani translations were done and waiting for government approval, so the files stay empty on purpose until then. the arms and the seal in #19 need NITA's sign-off, and he'd rather not hold #19: it reworks the banner, header, hero and footer, and whatever the brief decides can fill those parts later. fair enough on most of it.

the next morning i pushed back on the one thing i thought mattered. i wasn't asking for kente or adinkra motifs on top. if GGDS is the strict shared base, it still chooses why blue is the default rather than red, gold, green or black from the flag; why rounded rectangles for buttons and fields, and pills for tags; why shadows on floating things and borders on cards; why the system font stack instead of a chosen typeface. contrast and touch targets justify accessibility, not the aesthetic. "even a strict base isn't neutral. someone chose blue, 8px corners and system-ui. neutral is a position too, and it needs the same argument." i suggested opening a discussion in the repo about the established visual identity of the base, starting with the colour palette.

that's the closest i've come to writing down what i think good design is. a design system can't just be less sloppy. it has to decide what it is and be able to say why. GGDS shipped 0.6.0 on the 16th, 0.6.1 on christmas day and 0.6.2 on the 26th, so it's moving with or without me. i'm glad i said my piece.

on december 22 i started taskcraft, a Warcraft-themed todo list built with warcraftcn, TanStack Router, Hono and tRPC. 10 commits through the 25th. the year started with me rebuilding a todo app to learn the backend. it ends with me building a Warcraft-themed todo app for fun. i don't know what that means, but i like it.

also on december 22, with exams behind me, i started the site for Celsus. 22 commits through to december 26, PR #1 merged on the 26th, live the same day. the first pass had too much blue, so i dialled the palette back. the monospace headings were reading like slop tells to me, so they went too. i've been saying all year that the agents got good and i got pickier. Celsus was the clearest proof: the site was up in a few days, and the thing i cared most about was that the blue and the type were right.

and that was the year, really. exams done, 0.6.0 out, Mates flying, SchoolThing still standing, a Warcraft todo app, and a site i wouldn't look at until the blue was right. if i had to sum up december: i was tired, i was busy, and i had opinions.

then there's the part that didn't happen in my own repos.

## 133 pull requests i didn't open for myself

133 of my 409 pull requests this year went to 12 repos i don't own. that's about a third of them.

102 of those went to Kenneth: 38 to Finora, 20 to Expojet and 44 to Mates. most of that wasn't flashy. it was the middle of a project: moving Finora from npm to Bun, setting up Turborepo, the NativeWind and LegendList migrations, the AI model gateway, the mobile composer. in Expojet it was the docs home and stack builder, a release-notes template that credits contributors, docs for the palette, Release Balls CI, vouch, and generator fixes. in Mates it was the landing page, the desktop workspace, the browser workspace, the markdown composer, settings search, the memory browser, Electron Wayland fixes, build fixes, the tsrs migration, and moving the app to BetterSVG and Hugeicons.

working in Kenneth's repos taught me how to fit into code that isn't mine. all three of those projects already had a shape and a direction; my job was to make my bit match it without making the whole thing wobble. in december, Mates #221 moved the app's icons to BetterSVG and Hugeicons across desktop, mobile and web. a library i built because Derrick wanted avatars to render simply ended up in Mates. that's a nice loop to close.

7 more went to Derrick's repos: 6 to Navii and one dependency update to doccs. Navii is where BetterSVG started, so it's fitting that my PRs there were mostly SDKs. in july i added the Vue, Svelte and React Native SDKs. in october, on the back of @mhaadi/svg 0.3.1, i added Solid, Angular and Astro. there's still a PR open that moves the SDKs to the installed adapter and animates native avatars on the UI thread. i'll get back to it.

18 went to a friend's final-year project, an analytics dashboard: 17 merged, mostly between january and april (dashboard shell, schema, auth flow, theme, sidebar, revenue metrics). across the year i also helped other friends with their final-year projects: a student engagement app, a hotel management app, and a couple more. i'm not naming the projects or the people. they were theirs, not mine. but i was in those codebases a lot this year, and helping friends ship theirs was one of the better parts of the year.

the last six were single PRs to six different repos: a landing page rebuild in Astro with playground modes for emojipick, UploadThing storage for a resource hub, and four that closed without merging.

and some of them never landed. i opened [T3 Code #8260](https://github.com/pingdotgg/t3code/pull/8260) to add OpenCode as a usage provider; it was opened and closed on the same day. i opened [JetBrains/swot #37552](https://github.com/JetBrains/swot/pull/37552) in march to add my school's email domain to their list; closed. DevCongress/website #10 in june; closed. a tsrs migration for Thinking Orbs Native; closed. there were others in Finora, Mates and Navii too. it happens. a PR is a conversation, not a receipt, and sometimes the answer is no.

the year i spent in other people's repos taught me something i didn't expect: the best work i did wasn't always in my own repos. half the things i'm proudest of have someone else's name in the commit history next to mine, or someone else's package on npm with my PR number in the changelog. i don't know if that's a lesson, but it's the thing i want to remember.

## what's next

so where does that leave me on december 26?

Finora is on hold. school came up, Kenneth is busy with work, and there's a licence to sort out before it can go further. it's not dead. it's parked, and when those things line up, Kenneth and i will pick it back up.

Mates is the focus now.

i'm looking for a software engineering internship over the break, frontend or fullstack. i've been drafting outreach. if you know a team that will let me work on either and learn from people who have been doing it longer than me, my [dms are open](https://x.com/mhaadiabu).

i graduate around august 2027, so there's a bit of school left. SchoolThing is what i'm using for my final-year project now, and it's still alive. i plan to keep it that way until it's done.

what did i learn this year? a few things, in no particular order.

the plans i made in january were not the year i got. almost nothing that defined 2026 was on a list: not BetterSVG, not the blog, not the laptop switch, not Finora, not Mates, not the design-system argument, not the Warcraft todo app. i said yes to a lot of things i didn't know how to do, and most of them worked out. i'd like to keep doing that. maybe with slightly more sleep.

the agents got good, and i got pickier. both had to happen. i can have an agent write a feature in the time it takes me to get a glass of water now, but i still have to know what "good" looks like, and i still have to say no. taste is the part i can't hand off. the black cat rule applies to more than voice cards.

shipping is the visible part of the work, and it's the smallest part. the stuff i'm proudest of this year is mostly boring: a changelog that marks a version unreleased, a benchmark i reran because the first one gave me nothing, a PR that keeps an SDK on the installed adapter so a bug fix doesn't have to wait for a rebuild, a comment that says the base isn't neutral. nobody is going to star a repo for any of that. it's still the work.

and the best parts were shared. the 133 PRs, the Finora pitch, Mates, the design-system argument with a stranger in an issue thread, the friends' final-year projects. i like building alone, but i don't think i'd have had half the year i had without other people.

so that's where i'm at. Mates, SchoolThing, an internship to find, one more year of school, and a desktop that finally feels like mine. if 2027 is anything like 2026, i'll have no idea what i'm doing by february and i'll still be writing it all down in december.

thanks for reading all of this. i know it was long. i needed to get it out of my system.

later, nerds!
