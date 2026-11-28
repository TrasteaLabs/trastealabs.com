---
nombre: Consumo
orden: 3
tipo: Plugin
texto: Un panel para tener controlado cuánto me cuesta cada proyecto mientras lo construyo.
idea: La idea es saber, sin dejar lo que estoy haciendo, qué parte de mi límite semanal se está llevando el proyecto que tengo abierto.
pasos:
  - Al acabar cada turno, cada minuto y cuando la aplicación avisa de que el límite se ha movido, un pequeño programa lee el historial de sesiones del ordenador, sin tocarlo.
  - Junta la sesión abierta con la que la lanzó, las que ha lanzado ella y sus ayudantes, y cuenta cada respuesta una sola vez.
  - Pesa cada modelo según su precio y lo compara con la semana del límite que da la aplicación.
  - La tarjeta lo enseña con las mismas reglas de Cristal que el resto de mis cosas.
hace:
  - Dice qué parte del límite semanal se lleva el trabajo de la sesión abierta, aproximada y con la hora de los datos.
  - Reparte el gasto por sesión y por modelo, y las filas suman el total.
  - Enseña los límites reales de la cuenta, el semanal y el de cinco horas, con cuándo se renuevan.
  - Avisa cuando sus datos se han quedado viejos, con la hora en un tono más cálido.
noHace:
  - No habla de dinero. La cuenta es de suscripción y lo que cuenta es el límite.
  - No enseña nada de lo que se dice en las conversaciones. Solo cifras, títulos de sesión y nombres de encargo.
  - No da una cifra exacta del límite. Es una aproximación y lo dice.
  - No guarda un histórico ni hace gráficas por día.
punto: Va por la versión 0.4 y lo tengo abierto mientras trabajo. De momento el código no es público.
---

Trabajo con una suscripción de Claude, que tiene un límite de uso por semana. Con varias sesiones trabajando a la vez no sabía qué proyecto se llevaba qué parte, y para saberlo tenía que lanzar un script a mano y leer texto.

Consumo es una tarjeta pequeña que flota sobre el chat de la aplicación de Claude en el ordenador. En grande dice qué parte del límite semanal lleva el trabajo de la sesión abierta, contando también las sesiones que ha lanzado y sus ayudantes. Debajo van el reparto por modelo, los límites de la cuenta con cuándo se renuevan y, si hay un encargo de Becario en marcha, en qué fase está.

La primera versión, del 17 de noviembre, no me convencía. Tenía la sensación de que no medía bien, y al día siguiente se comprobó contando a mano las sesiones de un proyecto. Contaba un 17 % de menos, pesaba igual todos los modelos aunque unos cuesten el doble que otros y, si no cabían, se comía alguno en la leyenda. La rehice para que cada cifra cuadre con las demás y con un recuento a mano, que ahora se puede repetir con una orden.

Hay una cosa que no sé, y la tarjeta lo dice. Para repartir el límite, cada modelo pesa según su precio de lista. Que la suscripción cuente igual es una suposición, no un dato de Anthropic, así que el porcentaje siempre lleva «aprox.».
