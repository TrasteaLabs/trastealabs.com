---
huella: 'cb394764a28d'
significa: weather
tituloSeo: Tiempo, a weather app for Android
frase: A weather app for Android, in Spanish, that tells you at a glance what the weather is like and what it’s going to do, also in a widget.
lema: Today’s weather, simple on the outside and precise on the inside.
idea: The idea is to keep it simple. You open it and get the day’s forecast, whether it’s cold and whether it’s going to rain, and nothing else. Inside, it combines several forecast models to get as close as it can.
tarjeta: Tiempo is Spanish for weather. I wanted to open the weather app and get the day’s forecast without going through it hour by hour. So I made my own, with no ads and without collecting any data.
plataforma: Android 12 or later
capturas:
  principal:
    alt: The main screen of Tiempo, showing 24 degrees Celsius and clear skies in Madrid, the summary, the next 24 hours and the days ahead.
    pie: Main screen
  parte:
    alt: The window for a rainy day, with the written summary of the day, the temperature and the rain hour by hour, the wind and the humidity.
    pie: The day
  widgets:
    alt: The home screen of a phone with two Tiempo widgets above other apps. The large one has the temperature, the next six hours and the days ahead, and the small one has the temperature and three hours.
    pie: The widgets
  ajustes:
    alt: The settings of Tiempo, with the morning notification, the AI key and what it has cost so far, and the version, up to date, with the option of getting beta versions.
    pie: Settings
ambientes:
  ambiente-tormenta:
    alt: The main screen during a storm, with a purple background and rain falling.
    pie: Storm
  ambiente-nieve:
    alt: The main screen while it snows at zero degrees Celsius, with a white background and snowflakes.
    pie: Snow
  ambiente-noche:
    alt: The main screen at night, with a dark blue background, the moon and the stars.
    pie: Night
  ambiente-calor:
    alt: The main screen at 41 degrees Celsius, with the orange background of extreme heat.
    pie: Heat
distinta:
  - titulo: The summary of the day
    texto: The first thing you see when you open it is the day’s forecast already written out, with the low and the high, whether it’s going to rain and at what time. In the morning you also get it as a notification, so you can check it quickly without going hour by hour.
  - titulo: Several forecast models, for free
    texto: It combines several forecast models and, by comparing what each one says, tells you how much you can trust the forecast for each day. No payments or subscriptions.
  - titulo: Very light
    texto: It takes up {peso}. It carries nothing it doesn’t need, and the widgets show the last thing that was downloaded without asking for anything on their own, so they don’t use extra battery.
pesoAprox: less than 10 MB
tambien:
  - The weather where you are and in the places you want to save.
  - Three home screen widgets, in different sizes.
  - Official weather warnings from AEMET, Spain’s weather agency, explained in plain words.
  - Air quality and pollen.
  - The background changes with the weather and the time.
  - If you add your own AI key, AI writes the forecast and you can ask it about the weather. Without a key it works just the same.
  - It tells you when there’s a new version and installs it when you ask it to.
aProposito:
  - It has no ads, no accounts and no analytics.
  - It doesn’t send your exact location. The forecast is requested with your location rounded to about one kilometer, and nobody else gets it.
falta:
  - It isn’t on the Play Store. You download it from GitHub.
  - There’s no iPhone version.
punto: It’s the first app I’ve released, and new changes come out first as a beta for anyone who wants to try them.
instalar:
  - Press “Download” and you’ll get the file, which ends in .apk.
  - Open it on your phone. The first time, Android asks you for permission to install apps from the browser or file manager you’re using.
  - Android will warn you that it doesn’t recognize the app, because it doesn’t come from the Play Store and Google doesn’t have the developer registered yet. If Google Play Protect says “App blocked to protect your device”, tap “More details” and then “Install anyway”. It may come up again with each update.
  - If you’d rather check what you’re installing first, the code is open and every version has its SHA-256 fingerprint on GitHub.
  - After that you don’t need to come back here. The app lets you know about new versions on its own.
fuentes:
  Open-Meteo: The forecast, the air quality and the pollen, under a CC BY 4.0 license.
  AEMET: The warnings, from Spain’s State Meteorological Agency, which has no part in this app and doesn’t sponsor it.
  Copernicus: The air quality data (CAMS), through Open-Meteo.
  GeoNames: The place names, under a CC BY 4.0 license. The list is inside the app.
  NASA: The map of the Moon, from the CGI Moon Kit, made with data from the LRO spacecraft. It’s in the public domain.
---

Tiempo puts the full forecast, the temperature and the rain in one place, but the first thing you see is a summary of the day. The app writes it itself with its own rules or, if you add the key from your AI provider, you get a proper weather report every day. In the morning it arrives as a notification with what I consider essential, which is the low and the high, whether it’s going to rain and at what time, and whether there’s anything worth pointing out. That way you check it quickly and don’t have to go hour by hour.

It doesn’t collect any of your data and the code is open, in case you want to see how it works or change it to your liking.
