---
nombre: Consumo
orden: 3
tipo: Plugin
texto: Un panel para tener controlado cuánto me cuesta cada proyecto mientras lo construyo.
idea: La idea es saber, sin dejar lo que estoy haciendo, qué parte de mi límite semanal se está llevando el proyecto que tengo abierto.
pasos:
  - Cada minuto, y cada vez que la inteligencia artificial termina de contestar, un pequeño programa lee el historial de trabajo del ordenador, sin cambiar nada.
  - Junta todo lo que pertenece al mismo trabajo, también lo que se ha encargado a otras sesiones, y cuenta cada respuesta una sola vez.
  - Pesa cada modelo según lo que cuesta y lo compara con el límite de la semana.
  - La tarjeta lo enseña con las mismas reglas de Cristal que el resto de mis cosas.
queHace: Me dice cuánto llevo gastado del uso de la semana y cuánto me queda. Veo qué parte se lleva cada proyecto y cuándo se renueva, y si los datos están desactualizados me avisa. Con eso decido si sigo con algo o lo dejo para otro día.
queNoHace: No mide dinero, porque pago una cuota fija. Lo que se gasta es el uso de la semana. Tampoco enseña nada de lo que hablo con la inteligencia artificial, solo cifras. Y no guarda las semanas anteriores, así que no sirve para comparar un mes con otro.
punto: Va por la versión 0.4 y lo tengo abierto mientras trabajo. De momento el código no es público.
---

Trabajo con una suscripción de Claude, que tiene un límite de uso por semana. Con varias sesiones trabajando a la vez no sabía qué proyecto se llevaba qué parte, y para saberlo tenía que lanzar a mano un pequeño programa y leer una lista de cifras.

Consumo es una tarjeta pequeña que flota sobre el chat de la aplicación de Claude en el ordenador. En grande dice qué parte del límite semanal lleva el trabajo de la sesión abierta, contando también las sesiones que ha lanzado y sus ayudantes. Debajo van el reparto por modelo, los límites de la cuenta con cuándo se renuevan y, si hay un encargo de Becario en marcha, en qué fase está.

La primera versión, del 17 de noviembre, no me convencía. Tenía la sensación de que no medía bien, y al día siguiente se comprobó contando a mano las sesiones de un proyecto. Contaba un 17 % de menos, pesaba igual todos los modelos aunque unos cuesten el doble que otros y, si no cabían, se comía alguno en la leyenda. La rehice para que cada cifra cuadre con las demás y con un recuento a mano, que ahora se puede repetir con una orden.

Hay una cosa que no sé, y la tarjeta lo dice. Para repartir el límite, cada modelo pesa según su precio de lista. Que la suscripción cuente igual es una suposición, no un dato de Anthropic, así que el porcentaje siempre lleva «aprox.».
