import type { Page } from "./book";

// Ampliación pedagógica original, complementaria al Word.
export const expansion: Record<number, Page[]> = {
  "1": [
    {
      "title": "Un engaño no siempre parece un ataque",
      "paragraphs": [
        "Imagina que alguien te escribe desde una cuenta que conoces. El mensaje parece normal, pero te pide hacer algo que no esperabas: entrar en un enlace, instalar una aplicación o entregar un código. El ataque intenta aprovechar tu confianza antes de que puedas comprobar la situación.",
        "La ingeniería social puede combinarse con técnicas informáticas. Una página falsa, por ejemplo, puede estar preparada para recibir información, mientras el mensaje intenta convencerte de visitarla. No necesitas conocer programación para reconocer señales."
      ],
      "tip": "La confianza se verifica; no se concede automáticamente.",
      "kind": "extension"
    },
    {
      "title": "El factor humano también protege",
      "paragraphs": [
        "Las personas no son el problema: pueden convertirse en una defensa muy importante. Una persona que confirma una solicitud, pide ayuda o reporta una anomalía contribuye a proteger a toda su comunidad.",
        "Los controles técnicos también importan. Un filtro de correo, un gestor de contraseñas y la autenticación multifactor ayudan, pero no sustituyen la atención al contexto. Combina tecnología y hábitos."
      ],
      "tip": "Si dudas, preguntar a tiempo es una decisión inteligente.",
      "kind": "extension"
    },
    {
      "title": "¿Qué información debemos cuidar?",
      "paragraphs": [
        "Una contraseña permite acceder a una cuenta. Un código temporal puede autorizar un ingreso o una operación. Una dirección, un horario o una fotografía privada pueden revelar detalles de tu vida que no quieres compartir.",
        "Distingue entre información pública y aquella que solo debe llegar a personas autorizadas. Antes de publicar algo, piensa quién podría verlo, copiarlo o reenviarlo. También protege la información de tus compañeros."
      ],
      "tip": "Nunca uses claves ni datos reales en los ejercicios de esta cartilla.",
      "kind": "extension"
    },
    {
      "title": "La secuencia del engaño",
      "paragraphs": [
        "Un intento de ingeniería social suele comenzar con un contacto, una historia que parece creíble y una petición. Luego puede haber presión para actuar sin consultar. La consecuencia depende de lo que el atacante consiga.",
        "Puedes interrumpir esa secuencia: no sigas la instrucción, confirma el origen de forma independiente y reporta el mensaje. No necesitas esperar a que ocurra un daño para pedir ayuda."
      ],
      "tip": "Detectar la petición inesperada es tan importante como revisar el remitente.",
      "kind": "extension"
    },
    {
      "title": "Tu radar antes de actuar",
      "paragraphs": [
        "Hazte cuatro preguntas: ¿quién lo envía?, ¿qué me solicita?, ¿por qué ahora?, ¿cómo puedo comprobarlo sin usar el enlace o teléfono que me enviaron?",
        "Si recibes un supuesto premio escolar o un video sobre ti, no respondas por impulso. Puedes consultar directamente con un compañero o con el colegio y avisar a un adulto de confianza."
      ],
      "tip": "Detente, verifica y decide. No tienes que resolverlo todo de inmediato.",
      "kind": "extension"
    }
  ],
  "2": [
    {
      "title": "Phishing: más allá del correo",
      "paragraphs": [
        "El phishing intenta que una comunicación parezca legítima para obtener información o inducir una acción. Puede ser masivo o dirigido a una persona concreta. El aspecto del mensaje no demuestra quién lo envió.",
        "Cuando una plataforma te avisa de un problema, abre su aplicación o escribe la dirección oficial que ya conoces. No inicies sesión desde un enlace recibido inesperadamente."
      ],
      "tip": "Un logotipo bonito no autentica un mensaje.",
      "kind": "extension"
    },
    {
      "title": "Smishing y vishing: el canal importa",
      "paragraphs": [
        "El smishing es phishing por SMS; los engaños por aplicaciones de chat se estudian también como phishing en mensajería. Un mensaje puede pedir que actualices una entrega, pagues un supuesto cargo o compartas un código.",
        "El vishing utiliza la voz, por ejemplo en una llamada. La voz puede sonar convincente o incluso imitar a alguien. Cuelga si hay presión y llama tú mismo a un número que ya conoces."
      ],
      "tip": "No uses el número que te dicta la persona sospechosa.",
      "kind": "extension"
    },
    {
      "title": "Baiting: el atractivo del señuelo",
      "paragraphs": [
        "Los cebos pueden ser físicos o digitales: una memoria USB desconocida, una supuesta recompensa o un archivo que promete contenido exclusivo. La curiosidad no convierte el objeto en seguro.",
        "En el colegio, entrega una memoria encontrada a un responsable sin conectarla. Para aplicaciones o juegos, utiliza las tiendas y fuentes oficiales; evita descargas de procedencia dudosa."
      ],
      "tip": "Que algo sea gratis no significa que sea confiable.",
      "kind": "extension"
    },
    {
      "title": "Pretexting: la historia inventada",
      "paragraphs": [
        "El pretexting se apoya en una identidad o historia ficticia. Puede parecer una entrevista, un trámite de beca o un procedimiento de soporte. La persona intenta que la solicitud tenga sentido dentro de esa historia.",
        "Antes de entregar información, confirma que el trámite existe y que la persona está autorizada. Consulta con el docente, la institución o el servicio mediante un contacto obtenido de forma independiente."
      ],
      "tip": "Una explicación detallada también puede ser inventada.",
      "kind": "extension"
    },
    {
      "title": "Quishing: códigos QR",
      "paragraphs": [
        "Un QR representa información que el dispositivo puede interpretar, como una dirección web. El código por sí solo no muestra de manera evidente a dónde lleva. Un QR puede estar alterado o pertenecer a un anuncio falso.",
        "Revisa la vista previa del destino antes de abrirlo. Si se trata de pagos, accesos o registros, consulta la fuente oficial. No instales aplicaciones ni entregues credenciales por una instrucción inesperada."
      ],
      "tip": "Escanear no significa confiar: comprueba antes de continuar.",
      "kind": "extension"
    },
    {
      "title": "Diferencias y coincidencias",
      "paragraphs": [
        "Phishing, smishing, vishing y quishing describen formas de presentar un engaño; baiting y pretexting destacan estrategias de persuasión. Una situación puede combinar más de una modalidad.",
        "Por ejemplo, un supuesto premio enviado por SMS utiliza el canal de smishing y puede incluir un cebo. Identifica el canal, la petición y la estrategia para elegir una defensa."
      ],
      "tip": "No necesitas encajar cada mensaje en una sola categoría.",
      "kind": "extension"
    }
  ],
  "3": [
    {
      "title": "Canal y técnica no son lo mismo",
      "paragraphs": [
        "El canal es el medio por el que llega la comunicación: correo, chat, llamada, SMS, red social o página web. La técnica explica cómo intentan convencerte. El mismo mensaje engañoso puede circular por varios canales.",
        "En cada medio cambia lo que puedes comprobar: una dirección de correo, un perfil, un número conocido o el dominio de una página. No dependas únicamente de un nombre o una fotografía."
      ],
      "tip": "Pregúntate por dónde llegó y qué busca que hagas.",
      "kind": "extension"
    },
    {
      "title": "Correo y redes sociales",
      "paragraphs": [
        "En el correo, mira la dirección completa del remitente y el contexto de los archivos adjuntos. Si aparenta venir del colegio, confirma el trámite desde un canal institucional conocido.",
        "En redes sociales, un perfil puede ser clonado o una cuenta auténtica puede estar comprometida. Una solicitud inesperada de dinero o información merece comprobación, incluso si tiene una foto familiar."
      ],
      "tip": "Un mensaje de un amigo también puede requerir verificación.",
      "kind": "extension"
    },
    {
      "title": "SMS y mensajería instantánea",
      "paragraphs": [
        "Un mensaje de entrega, un premio de un juego o una alerta bancaria pueden llegar por SMS. Abre el servicio oficial de forma independiente si necesitas consultar el estado de un trámite.",
        "En chats, nunca reenvíes códigos de verificación. Si una persona conocida te pide dinero o un código, habla con ella por otra vía. Evita reenviar a otros un enlace que no has verificado."
      ],
      "tip": "El código de seis dígitos es para tu operación, no para quien te escribe.",
      "kind": "extension"
    },
    {
      "title": "Llamadas y sitios falsos",
      "paragraphs": [
        "Una llamada puede presionar con una falsa emergencia. Si la conversación es inesperada, finalízala y verifica con tu familiar o con el número oficial de la entidad. No entregues datos para supuestamente demostrar tu identidad.",
        "Los sitios falsos pueden imitar páginas de inicio de sesión. También hay ventanas emergentes que anuncian falsos virus. Cierra la pestaña y consulta la seguridad del dispositivo desde herramientas que conoces."
      ],
      "tip": "Una página que copia otra no adquiere su legitimidad.",
      "kind": "extension"
    },
    {
      "title": "Un engaño puede cruzar varios medios",
      "paragraphs": [
        "Una persona recibe un mensaje en un chat que la conduce a una página falsa. Después recibe una llamada de supuesto soporte. Aunque los canales cambien, las solicitudes pertenecen a una misma situación sospechosa.",
        "Interrumpe la cadena sin continuar la conversación: verifica desde un contacto independiente, guarda solo evidencia segura y reporta en la plataforma correspondiente."
      ],
      "tip": "Cambiar de canal no vuelve legítima una solicitud.",
      "kind": "extension"
    }
  ],
  "4": [
    {
      "title": "Urgencia: la prisa impuesta",
      "paragraphs": [
        "Las frases que fijan un plazo muy corto buscan reducir el tiempo disponible para comprobar. Una solicitud legítima también puede ser urgente, por lo que el plazo no es una prueba de fraude.",
        "Cuando un aviso te presiona, lee despacio y confirma desde una fuente independiente. La pausa de 30 segundos es una herramienta para recuperar tiempo de reflexión, no una garantía de seguridad."
      ],
      "tip": "No dejes que otra persona decida cuánto tiempo tienes para pensar.",
      "kind": "extension"
    },
    {
      "title": "Autoridad y confianza",
      "paragraphs": [
        "Un supuesto rector, policía o funcionario puede usar su cargo para que una petición parezca obligatoria. La amistad también puede hacer que una petición parezca menos sospechosa.",
        "Comprueba si la persona tiene realmente ese rol y si el procedimiento es habitual. Ser respetuoso no significa entregar claves o datos privados cuando te los solicitan."
      ],
      "tip": "Puedes decir: «Voy a confirmar esto por el canal oficial».",
      "kind": "extension"
    },
    {
      "title": "Miedo e intimidación",
      "paragraphs": [
        "Las amenazas de bloqueo, sanción, pérdida económica o problemas familiares pueden generar una reacción intensa. La intención puede ser que respondas antes de pensar en alternativas.",
        "Si alguien amenaza a tu familia, no pagues ni des datos bajo presión. Busca a un adulto de confianza, confirma con tu familiar y recurre a las autoridades cuando corresponda."
      ],
      "tip": "Pedir ayuda no es una derrota; es una forma de protección.",
      "kind": "extension"
    },
    {
      "title": "Curiosidad y deseo de recompensa",
      "paragraphs": [
        "Un supuesto chisme, fotografías privadas o una oferta extraordinaria despiertan la curiosidad. Una recompensa fácil también puede hacer que aceptemos condiciones que normalmente cuestionaríamos.",
        "No compartas fotos privadas ni enlaces dudosos para comprobar si son reales. Si una promoción te interesa, consulta su existencia en el servicio oficial sin utilizar el enlace que recibiste."
      ],
      "tip": "La curiosidad puede esperar; tus datos merecen cuidado.",
      "kind": "extension"
    },
    {
      "title": "Practica una respuesta tranquila",
      "paragraphs": [
        "Identifica qué estás sintiendo. Respira, no pulses el enlace ni respondas con información. Después identifica qué te están pidiendo y qué prueba independiente puedes obtener.",
        "Una misma situación puede combinar miedo, autoridad y urgencia. No necesitas adivinar todas las emociones para tomar una decisión segura: basta con reconocer la presión y verificar."
      ],
      "tip": "Tu regla: detenerte, comprobar y pedir apoyo cuando lo necesites.",
      "kind": "extension"
    }
  ],
  "5": [
    {
      "title": "Inspección de remitentes",
      "paragraphs": [
        "El nombre visible del remitente puede parecer institucional, pero la dirección completa ayuda a detectar incoherencias. Una cuenta legítima también puede haber sido comprometida.",
        "Compara el dominio con el que ya conoces de la organización. Si el mensaje es inesperado, no respondas para comprobarlo: usa un canal independiente."
      ],
      "tip": "Revisa la dirección, no solo el nombre que aparece en pantalla.",
      "kind": "extension"
    },
    {
      "title": "Enlaces, dominios y HTTPS",
      "paragraphs": [
        "Un sitio puede copiar colores y logotipos de una institución. Revisa el dominio real, no solo las palabras que contiene la dirección. Una extensión poco frecuente por sí sola no demuestra que exista fraude.",
        "HTTPS protege la comunicación con el sitio al que te conectaste. No garantiza que quien controla ese sitio sea la entidad que pretende representar. Evita entrar a páginas sospechosas para comprobarlas."
      ],
      "tip": "HTTPS es una protección de la conexión, no un sello de confianza.",
      "kind": "extension"
    },
    {
      "title": "Archivos y avisos inesperados",
      "paragraphs": [
        "Un archivo adjunto puede ser un documento legítimo o un riesgo. Si no lo esperabas, verifica primero con quien supuestamente lo envió. No habilites contenido adicional por una instrucción de un desconocido.",
        "Una ventana que anuncia una infección puede intentar asustarte para que descargues una aplicación. Cierra la pestaña sin seguir sus indicaciones y consulta la protección instalada en tu equipo."
      ],
      "tip": "No necesitas abrir algo peligroso para demostrar que es sospechoso.",
      "kind": "extension"
    },
    {
      "title": "El lenguaje y el contexto",
      "paragraphs": [
        "Los saludos genéricos, errores y peticiones incoherentes pueden ser señales útiles. Sin embargo, un mensaje bien escrito también puede ser fraudulento, y un error ortográfico no demuestra por sí mismo un ataque.",
        "Presta especial atención a solicitudes de claves, códigos, dinero o datos que no deberían pedirse de esa forma. Considera si el trámite era esperado y si puedes confirmarlo."
      ],
      "tip": "Busca un conjunto de señales, no una regla infalible.",
      "kind": "extension"
    },
    {
      "title": "Una alerta de inicio de sesión",
      "paragraphs": [
        "Si recibes un aviso de acceso desde una ubicación que no reconoces, no pulses el enlace de la notificación. Abre la cuenta desde la aplicación oficial y revisa la actividad y las sesiones activas.",
        "La ubicación puede ser aproximada y el aviso también puede ser falso. Si confirmas un acceso desconocido, cambia la contraseña, cierra sesiones ajenas y solicita ayuda."
      ],
      "tip": "Verifica la alerta dentro de la cuenta antes de tomar decisiones.",
      "kind": "extension"
    }
  ],
  "6": [
    {
      "title": "Contraseñas que protegen",
      "paragraphs": [
        "Usa contraseñas largas, únicas y difíciles de adivinar. Evita datos personales, patrones previsibles y repetir la misma clave en diferentes servicios. Una contraseña expuesta no debería abrir todas tus cuentas.",
        "Un gestor de contraseñas confiable puede ayudarte a generar y guardar claves diferentes. Protege su acceso principal y no utilices ejemplos de esta cartilla como contraseñas reales."
      ],
      "tip": "Una cuenta, una contraseña distinta.",
      "kind": "extension"
    },
    {
      "title": "Autenticación de múltiples factores",
      "paragraphs": [
        "La autenticación multifactor combina comprobaciones de categorías distintas, como algo que sabes y algo que posees. Un autenticador o llave de seguridad puede ofrecer una segunda barrera frente al robo de una contraseña.",
        "Nunca entregues códigos de seguridad ni apruebes solicitudes de ingreso que no iniciaste. Cuando una plataforma lo permita, guarda los códigos de recuperación de forma segura."
      ],
      "tip": "La segunda barrera no sirve si tú autorizas el acceso del atacante.",
      "kind": "extension"
    },
    {
      "title": "Verificación independiente",
      "paragraphs": [
        "Si un amigo pide dinero, confirma la solicitud en persona o por una llamada al número que ya conoces. No uses un número incluido en el mensaje sospechoso.",
        "Si un mensaje afirma ser del colegio, del banco o de soporte, entra desde la aplicación oficial o utiliza el contacto que conocías previamente. Comparte solo los datos necesarios."
      ],
      "tip": "Verifica antes de transferir, compartir o descargar.",
      "kind": "extension"
    },
    {
      "title": "Equipos compartidos y actualizaciones",
      "paragraphs": [
        "En equipos del colegio o públicos, evita guardar claves y cierra la sesión cuando termines. Cerrar una pestaña no siempre cierra tu sesión. No dejes datos privados en carpetas compartidas.",
        "Actualiza el sistema operativo y las aplicaciones desde sus mecanismos oficiales. Activa las actualizaciones automáticas cuando sea posible y utiliza software de fuentes confiables."
      ],
      "tip": "Mantener el equipo actualizado es una capa, no toda la defensa.",
      "kind": "extension"
    },
    {
      "title": "Si ya caíste en un engaño",
      "paragraphs": [
        "Si entregaste una clave, entra por el canal oficial desde un dispositivo confiable, cambia esa contraseña y las repetidas, revisa sesiones y activa la protección adicional. Si entregaste información bancaria, contacta inmediatamente a la entidad.",
        "Si instalaste algo sospechoso, pide apoyo técnico y evita ingresar más credenciales en ese equipo. Reporta el incidente y avisa a un adulto de confianza. No difundas datos privados ni te culpes por pedir ayuda."
      ],
      "tip": "Actuar pronto y con ayuda puede reducir el daño.",
      "kind": "extension"
    }
  ],
  "7": [
    {
      "title": "La ciudadanía digital",
      "paragraphs": [
        "La ética digital implica respetar la privacidad, el consentimiento y los límites de acceso. Que un archivo o cuenta esté al alcance no significa que tengas permiso para consultarlo o difundirlo.",
        "La Ley 1273 de 2009 es parte del marco penal colombiano sobre protección de la información y los datos. Los ejemplos de esta cartilla son pedagógicos; la calificación jurídica depende de los hechos y los requisitos legales."
      ],
      "tip": "No intentes investigar una cuenta ajena para demostrar una sospecha.",
      "kind": "extension"
    },
    {
      "title": "Acceso abusivo y software malicioso",
      "paragraphs": [
        "El artículo 269A se relaciona con el acceso o permanencia sin autorización o fuera de lo acordado en sistemas informáticos. No pruebes contraseñas ajenas ni entres a cuentas de compañeros sin permiso.",
        "El artículo 269E contempla determinadas conductas no autorizadas relacionadas con software malicioso. Si encuentras un archivo sospechoso, no lo abras ni lo distribuyas; pide apoyo a quien administra el equipo."
      ],
      "tip": "La práctica de ciberseguridad exige autorización y límites claros.",
      "kind": "extension"
    },
    {
      "title": "Datos personales y páginas falsas",
      "paragraphs": [
        "El artículo 269F contempla determinadas conductas no autorizadas respecto de datos personales. No publiques listas, fotografías o información de otras personas sin tener en cuenta su privacidad y la autorización correspondiente.",
        "El artículo 269G contempla conductas de suplantación de sitios web para capturar datos personales bajo los requisitos de la ley. Si detectas una copia sospechosa del portal escolar, no ingreses credenciales ni busques datos de otros."
      ],
      "tip": "Protege la evidencia sin acceder a información privada ajena.",
      "kind": "extension"
    },
    {
      "title": "Cómo actuar y reportar",
      "paragraphs": [
        "Primero evita continuar el contacto o abrir archivos. Guarda evidencia que ya tengas de forma segura, como una captura del mensaje con fecha, sin recopilar ni difundir contraseñas o información íntima.",
        "Informa a un adulto de confianza y al responsable de tecnología o coordinación del colegio. Para orientación sobre incidentes y denuncias, consulta directamente los canales oficiales de la Policía Nacional y la Fiscalía."
      ],
      "tip": "Reportar a la plataforma y presentar una denuncia penal son acciones distintas.",
      "kind": "extension"
    },
    {
      "title": "Responsabilidad y ayuda",
      "paragraphs": [
        "No respondas con ataques, amenazas o exposición pública de la persona sospechosa. La investigación corresponde a las autoridades competentes. Respeta también los derechos de quienes aparecen en capturas o conversaciones.",
        "Consulta las rutas institucionales desde sus dominios oficiales cuando tengas conexión. Si existe peligro inmediato, busca ayuda de emergencia. La cartilla funciona sin Internet, pero no envía denuncias por ti."
      ],
      "tip": "Ser responsable en Internet también significa saber cuándo pedir ayuda.",
      "kind": "extension"
    }
  ]
};
