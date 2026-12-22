---
huella: '3f2be2298879'
titulo: How this site was made
resumen: The first version came together in an afternoon and I didn’t like it. Here’s what I looked at before starting, how I made it and what didn’t work the first time.
---

Tiempo was already out, but the only way to download it was to find its repo on GitHub. I needed somewhere to show the apps and explain why each one came about and who’s behind them. And since Trastea Labs is an experiment to see how far I get with AI, the site had to be made that way too, with Claude writing the code and me deciding everything else.

<div data-dibujo="linea-web"></div>

## First, looking

Before a single line was written I started looking at sites. The one I liked most was lusion.co, by a studio that makes 3D experiences, and instead of stopping at the screenshots I looked inside it with a tool made for that. It weighs 12 MB, draws almost half a million triangles in every frame, comes with 16 sounds and carries Google Analytics. It also ignores “reduce motion” and stays black if the browser has no 3D.

I kept what I liked about it, which is the thin type, the small labels and how quickly everything responds when you move the mouse over it. I left out the sound, the analytics and the hijacked scrolling, the kind where the site decides for you how far down you go.

Something similar happened with the typeface. The first sample sheet had nine pairs of free fonts next to the logo, and they all looked very standard to me. From the second one I picked Manrope, which is thin and has all the characters Spanish needs, and the logo was rewritten in it.

## The first version, with the symbol in 3D

The plan was a carefully made site with a single piece in 3D, the Trastea Labs symbol turning on the home page and following the mouse. Before building it, it was tried out in a separate throwaway file, to see how heavy it was and how it moved. It made 3 draw calls per frame, against Lusion’s 85.

It was built and published the same afternoon, on November 27. It worked, and on Lighthouse, Google’s test for websites, it scored 100 in accessibility and almost 90 in speed on mobile. But when I saw it live I didn’t like it. The cream background looked too much like something AI would make, I could have done without the huge headline and the cards, and the whole thing felt very static.

## The redesign

The next morning I started over, with a clearer idea. I wanted a clean site with an off-white background and something alive behind it. Instead of asking for the whole site, I asked for a test of the home page in a single file and kept adjusting it until I was convinced.

Some things got left behind along the way. I turned down two flashier tests because they were hard to read, and a portfolio has to be easy to follow. I tried having the apps stay pinned on the screen while you scroll, and that didn’t work either. And there was the loading counter that broke up into dots when it reached 100 and joined the logo, which sounded good in my head and didn’t work for me on the screen.

<div data-dibujo="antes-despues"></div>

The home page I kept is the one you see now. The logo is drawn with thousands of dots that move away from the pointer, and when you scroll down it dissolves and only a very faint trace is left in the background. The 3D symbol was removed completely, along with its library.

## What I was sure about from the start

There are things I decided at the beginning that the redesign hasn’t changed. The site loads nothing from other domains, no fonts, analytics or videos, so nobody else finds out you’re visiting except Cloudflare, which serves it. It sets no cookies and collects none of your data.

You also have to be able to read it any way you like. It works without JavaScript, and with “reduce motion” turned on there’s no counter and no dots moving. There’s a button to stop the motion, in the menu and in the footer, because the dots never stop, and anything that moves on its own for more than five seconds has to have a way to be stopped.

So that it doesn’t depend on me remembering, a check runs before publishing. It makes sure that no file asks another domain for anything, that the writing doesn’t have the tics that give a machine away, and that the lines I chose one by one are still word for word as I left them.

## How the work was done

It was all done with [Becario](/en/how-theyre-made/becario/), my way of working with Claude. I say what I want, a one-page plan gets written, I approve it, and another session builds it in parts, tests it in the browser and goes through a review before publishing it. The site is on its third plan, and this is the one that brought the blog.

The review of the redesign caught a bug I wouldn’t have seen. When you pressed “Stop the motion,” the logo made of dots stayed stuck behind the text. Now, when you stop it, the real logo comes back and the dots stay still in the background.

## What didn’t work the first time

The last thing before this blog was the screenshot viewer. On each app’s page, when you press a screenshot, the phone grows to the center and you can go through all of them inside it. The first version stuttered, because the background was being blurred while the phone grew, and blurring something that moves is very demanding. The blur was removed, the image gets ready before it starts, and on the computer it’s now much smoother. Then I tried it on my phone, and it runs well there too.

The funny thing is that [Cristal](/en/how-theyre-made/cristal/), the design language of my apps, already has that rule. What’s blurred doesn’t move. I skipped it on my own site and the viewer reminded me.

## What’s left

The site is public and its code is on GitHub, at [TrasteaLabs/trastealabs.com](https://github.com/TrasteaLabs/trastealabs.com). There are still things to do, like the credits page, the screenshots of the apps I haven’t released yet and a short video of each one. I’ll write about them here. And if you see something I could do better, write to me.
