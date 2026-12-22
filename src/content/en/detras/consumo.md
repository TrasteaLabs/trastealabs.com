---
huella: 'b6d36ea2866c'
significa: usage
tipo: Plugin
texto: A panel for keeping an eye on how much of my Claude usage each project takes while I build it.
idea: The idea is to know, without leaving what I’m doing, how much of my weekly limit the project I have open is taking.
pasos:
  - Every minute, and every time the AI finishes a reply, a small program reads the work history on the computer without changing anything.
  - It gathers everything that belongs to the same piece of work, including what was handed to other sessions, and counts each reply only once.
  - It weighs each model by what it costs and compares it with the limit for the week.
  - The card shows it, following the same Cristal rules as the rest of my things.
queHace: It tells me how much of the week’s usage I’ve spent and how much I have left. I can see how much each project is taking and when the limit resets, and it warns me if the data is out of date. With that I decide whether to carry on with something or leave it for another day.
queNoHace: It doesn’t measure money, because I pay a flat fee. What gets spent is the usage for the week. It doesn’t show anything I talk about with the AI either, only figures. And it doesn’t keep past weeks, so it’s no use for comparing one month with another.
punto: It’s at version 0.4 and I keep it open while I work. The code isn’t public for now.
---

I work with a Claude subscription, which has a usage limit per week. With several sessions working at once I didn’t know which project was taking how much, and to find out I had to run a small program by hand and read a list of figures.

Consumo is a small card that floats over the chat in the Claude app on my computer. In large type it says how much of the weekly limit the work in the open session has taken, counting the sessions it has launched and their helpers. Below that come the split by model, the account limits with when they reset and, if there’s a Becario job running, which phase it’s in.

I wasn’t happy with the first version, from November 17. I had a feeling it wasn’t measuring properly, and the next day it was checked by counting one project’s sessions by hand. It was counting 17% too little, it weighed every model the same even though some cost twice as much as others and, if they didn’t fit, it dropped one from the legend. I redid it so that every figure matches the others and a count by hand, which can now be repeated with a single command.

There’s one thing I don’t know, and the card says so. To split up the limit, each model is weighed by its list price. That the subscription counts them the same way is an assumption, not something Anthropic has said, so the percentage always carries an “approx.”
