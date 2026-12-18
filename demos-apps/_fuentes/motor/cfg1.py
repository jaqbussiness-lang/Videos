PTS_HOW='Muestre su QR al pagar y gane puntos en cada visita. Canjéelos por premios.'
def H(t,s=None,cta=None,go=None,bd=None,e=None,toast=None):
    d={'t':'hero','title':t}
    if s:d['sub']=s
    if cta:d['cta']=cta
    if go is not None:d['go']=go
    if bd:d['bd']=bd
    if e:d['e']=e
    if toast:d['toast']=toast
    return d
def h(x):return{'t':'h','x':x}
def note(x):return{'t':'note','x':x}
def L(*items):return{'t':'list','items':[dict(zip(['e','n','d','r','tag','tc','b','bd'],i)) for i in items]}
def cl(items):
    out=[]
    for i in items:
        d={}
        for k,v in zip(['e','n','d','r','tag','tc','b','bd'],i):
            if v is not None:d[k]=v
        out.append(d)
    return{'t':'list','items':out}
def stats(*x):return{'t':'stats','items':[dict(zip(['n','v','s'],i)) for i in x]}
def bars(t,data):return{'t':'bars','title':t,'data':data}
def check(t,items,done=0):return{'t':'check','title':t,'items':items,'done':done}
def prog(items,cta=None,ok=None):
    d={'t':'prog','items':[dict(zip(['n','v','m','u'],i)) for i in items]}
    if cta:d['cta']=cta;d['ok']=ok
    return d
def tl(items,cta=None,ok=None):
    d={'t':'tl','items':[dict(zip(['h','n','d','s'],i)) for i in items]}
    if cta:d['cta']=cta;d['ok']=ok
    return d
def chat(*m):return{'t':'chat','items':[list(x) for x in m]}
def btn(x,ok,gh=False):return{'t':'btn','x':x,'ok':ok,'gh':gh}
def rows(*r):return{'t':'rows','items':[list(x) for x in r]}
def chips(*x):return{'t':'chips','items':list(x)}
def cards(items,msg=None,ic=None):
    d={'t':'cards','items':[dict(zip(['e','n','d','p'],i)) for i in items]}
    if msg:d['msg']=msg
    if ic:d['ic']=ic
    return d
def book(hours,full=(),services=None,sl=None,who=None,wl=None,cta=None,ok=None):
    d={'t':'book','hours':hours,'full':list(full)}
    if services:d['services']=services
    if sl:d['sl']=sl
    if who:d['who']=who;d['wl']=wl
    if cta:d['cta']=cta
    if ok:d['ok']=ok
    return d
def points(level,goal,pct,rewards,how=PTS_HOW):
    return{'t':'points','level':level,'goal':goal,'pct':pct,'how':how,'rewards':[dict(zip(['e','n','c'],r)) for r in rewards]}
def T(e,n,title,w,lock=False):
    d={'e':e,'n':n,'title':title,'w':w}
    if lock:d['lock']=True
    return d
N=None
CFG={}

# ---------- GIMNASIO ----------
CFG['gimnasio']=dict(name='Titán Gym',sub='Gimnasio · Palmares',emoji='🏋️',a='#f97316',a2='#b91c1c',points0=640,
side=dict(h='La app de su <span>gimnasio</span>',p='Sus clientes reservan clases, ven su rutina, pagan la mensualidad y ganan puntos. Usted ve quién viene, quién debe y quién está por irse.',
 li=['<b>Clases con cupo</b> y lista de espera','<b>Rutina y progreso</b> de cada cliente','<b>Mensualidades</b>: quién está al día y quién debe','<b>Alerta de abandono</b>: quién dejó de venir','<b>Club de puntos</b> y retos del mes']),
c=dict(notes=['Su mensualidad vence en 3 días','¡Reto de diciembre: le faltan 4 visitas!','Nueva clase: Funcional 6 pm'],tabs=[
 T('🏠','Inicio','¡Pura vida, Andrés! 💪',[H('Reto de diciembre: 20 visitas','Lleva 16. Si lo completa, gana una camiseta del gym.','Ver mis puntos',4,'🔥 Reto del mes','🏆'),
   stats(('Visitas este mes','16','+4 vs nov'),('Racha','5 días','¡No la rompa!'),('Peso','78,4 kg','−2,1 kg'),('Mensualidad','Al día','vence 17 dic')),
   h('Hoy en el gym'),cl([('🔥','Funcional','6:00 pm · Coach Dani','4 cupos','Quedan pocos','wa','Reservar','Reservado'),('🚴','Spinning','7:00 pm · Coach Luis','10 cupos',N,N,'Reservar','Reservado')]),
   note('🕐 Ahora mismo hay <b>poca gente</b> en el gym (12 personas). Buen momento para venir.')]),
 T('📅','Clases','Reservar clase',[book(['5:30','6:00','7:00','8:00','12:00','5:00','6:00','7:00'],(1,6),['Funcional','Spinning','Zumba','Crossfit','Yoga'],'Clase',cta='Reservar mi cupo',ok='Cupo reservado. Si no puede venir, cancele y se lo damos a otro')]),
 T('📋','Rutina','Mi rutina de hoy',[note('Día 3 · <b>Pierna y glúteo</b> · armada por Coach Dani'),check('Ejercicios',['Sentadilla 4×12 (60 kg)','Prensa 4×15 (120 kg)','Zancadas 3×12 por pierna','Peso muerto rumano 4×10','Elevación de talones 4×20'],2),
   bars('Mi progreso de peso (kg)',[['Jul',84],['Ago',82.6],['Sep',81.5],['Oct',80.2],['Nov',79.6],['Dic',78.4]]),btn('Terminé mi rutina','¡Bien hecho! +20 puntos por entrenar hoy')]),
 T('💳','Pagos','Mensualidad',[stats(('Plan','Mensual','₡22.000'),('Vence','17 dic','en 3 días')),rows(('Noviembre','✅ Pagado'),('Octubre','✅ Pagado'),('Septiembre','✅ Pagado')),
   btn('Pagar con SINPE Móvil','Le mandamos los datos de SINPE por WhatsApp. Al pagar se marca solo.'),note('💡 Pague 3 meses y le regalamos una semana extra.')]),
 T('⭐','Puntos','Club Titán',[points('NIVEL ORO','Le faltan 360 puntos para Diamante',64,[('🥤','Batido de proteína',300),('👕','Camiseta Titán',800),('🎟️','Pase gratis para un amigo',500),('📅','Una semana gratis',1200)])])]),
n=dict(notes=['Kevin R. no viene hace 15 días','4 mensualidades vencen hoy','Funcional 6 pm casi llena (16/20)'],
 live=[('🙋','Nuevo cupo: María P. reservó Funcional 6 pm'),('💳','Pago SINPE: Kevin R. ₡22.000'),('🆕','Cliente nuevo por la app: Sofía M.')],tabs=[
 T('📊','Hoy','Resumen de hoy',[stats(('Entraron hoy','87','+12 vs ayer'),('Ahora adentro','12',None),('Pagos hoy','₡176.000','8 pagos'),('Clientes activos','214','+9 este mes')),
   bars('Gente por hora',[['5am',14],['7am',22],['9am',9],['12',11],['3pm',8],['5pm',26],['6pm',31],['8pm',18]])]),
 T('👥','Clientes','Clientes',[chips('Todos','Al día','Deben','En riesgo'),cl([('🧍','Andrés Vargas','16 visitas este mes','Al día','Activo','ok'),('🧍','Kevin Rojas','Última visita: hace 15 días','₡22.000','En riesgo','no','Escribirle','Mensaje enviado'),('🧍','Laura Solís','Vence hoy','₡22.000','Debe','wa','Cobrar','Cobro enviado'),('🧍','Pablo Mora','Plan trimestral','Al día','Activo','ok'),('🧍','Sofía Méndez','Nueva · entró hoy','Prueba','Nueva','in','Dar bienvenida','Bienvenida enviada')])]),
 T('📅','Clases','Clases de hoy',[cl([('🔥','Funcional 6:00 pm','Coach Dani','16/20','Casi llena','wa'),('🚴','Spinning 7:00 pm','Coach Luis','10/20',N,N),('💃','Zumba 8:00 am','Coach Mari','20/20','Llena','no'),('🧘','Yoga 12:00','Coach Ana','6/15',N,N)]),btn('Crear clase nueva','Clase creada y avisada a todos los clientes')]),
 T('⚠️','Alertas','Quién se está yendo',[note('Estos clientes <b>dejaron de venir</b>. Un mensaje a tiempo los recupera antes de que cancelen.'),
   cl([('😴','Kevin Rojas','Hace 15 días sin venir',N,N,N,'Escribirle','Enviado'),('😴','Daniela Brenes','Hace 12 días',N,N,N,'Escribirle','Enviado'),('😴','Mario Arce','Hace 10 días',N,N,N,'Escribirle','Enviado')]),
   chat(('b','¡Hola Kevin! Lo extrañamos en Titán 💪 Esta semana tiene un pase gratis para traer a un amigo. ¿Lo esperamos?','9:14')),btn('Escribirles a todos','Mensajes listos para mandar con un toque')]),
 T('💰','Caja','Dinero del mes',[stats(('Cobrado en dic','₡3.960.000','+11%'),('Por cobrar','₡286.000','13 clientes'),('Nuevos','9','este mes'),('Se fueron','2','este mes')),
   bars('Ingresos por mes (miles ₡)',[['Jul',3100],['Ago',3250],['Sep',3400],['Oct',3520],['Nov',3570],['Dic',3960]])],True)]))

# ---------- BARBERÍA ----------
CFG['barberia']=dict(name='Barbería El Filo',sub='Barbería · Palmares',emoji='💈',a='#c8a24a',a2='#1f2937',points0=420,
side=dict(h='La app de su <span>barbería</span>',p='Los clientes eligen barbero, hora y corte sin escribir por WhatsApp. Usted ve la agenda de cada barbero, quién no ha vuelto y cuánto hizo cada uno.',
 li=['<b>Citas por barbero</b> sin choques','<b>Recordatorio automático</b> un día antes','<b>Galería de cortes</b> para elegir estilo','<b>Comisiones</b> de cada barbero','<b>Puntos</b>: el corte gratis los hace volver']),
c=dict(notes=['Mañana 10:00 am: su corte con Josué','¡Le faltan 2 cortes para uno gratis!'],tabs=[
 T('🏠','Inicio','¡Qué hubo, Diego! ✂️',[H('Su próximo corte: mañana 10:00 am','Con Josué · Fade + barba','Cambiar hora',1,'📅 Cita confirmada','💈'),
   h('Barberos'),cl([('🧔','Josué','Fades y diseños','⭐ 4,9','Libre a las 3 pm','ok'),('👨','Kendall','Clásicos y barba','⭐ 4,8','Libre a las 4 pm','ok'),('🧑','Bryan','Cortes de niño','⭐ 4,9','Ocupado hoy','no')]),
   note('📍 Estamos a 100 m del parque. Hoy hay <b>2 personas</b> esperando.')]),
 T('📅','Citas','Sacar cita',[book(['9:00','10:00','11:00','1:00','2:00','3:00','4:00','5:00'],(0,1,4),['Corte','Corte + barba','Fade','Barba','Niño'],'Servicio',['Josué','Kendall','Bryan','Cualquiera'],'Barbero')]),
 T('✂️','Estilos','Elija su estilo',[chips('Fade','Clásico','Barba','Diseños','Niños'),cards([('💇‍♂️','Fade alto','Degradado limpio','₡5.000'),('🧔','Corte + barba','Con toalla caliente','₡7.500'),('✨','Diseño','Líneas a mano','₡6.500'),('👦','Corte de niño','Hasta 12 años','₡4.000')],'Elegido: ','✓')]),
 T('⭐','Puntos','Club El Filo',[points('CLIENTE FIEL','2 cortes más y el siguiente es gratis',80,[('🧴','Cera para el pelo',250),('✂️','Corte gratis',600),('🧔','Barba gratis',350)])]),
 T('💬','Chat','Hablar con la barbería',[chat(('c','¿Tienen campo hoy en la tarde?','2:01'),('b','¡Claro! Josué está libre a las 3:00 y Kendall a las 4:00. ¿Cuál le aparto? ✂️','2:01'),('c','A las 3 con Josué','2:02'),('b','Listo, Diego: hoy 3:00 pm con Josué. Le llega recordatorio 1 hora antes 👌','2:02')),note('Este chat lo contesta el asistente de WhatsApp de la barbería, las 24 horas.')])]),
n=dict(notes=['Bryan tiene 3 huecos mañana','12 clientes no vuelven hace +30 días'],live=[('📅','Nueva cita: Luis M. · Fade · 4:00 pm con Kendall'),('❌','Canceló: Andrés P. 5:00 pm (hueco libre)'),('💵','Pago SINPE ₡7.500 · Corte + barba')],tabs=[
 T('📅','Agenda','Agenda de hoy',[chips('Josué','Kendall','Bryan'),tl([('9:00','Diego Rojas','Fade + barba','done'),('10:00','Marco Solano','Corte clásico','done'),('11:00','Esteban V.','Fade','now'),('1:00','Libre','—',''),('2:00','Luis Mora','Corte + barba',''),('3:00','José Pablo','Diseño','')],'Bloquear hora (almuerzo)','Hora bloqueada')]),
 T('👥','Clientes','Clientes',[chips('Todos','Frecuentes','No vuelven'),cl([('🧔','Diego Rojas','Cada 15 días · Josué','14 visitas','Fiel','ok'),('👨','Carlos Q.','Hace 38 días sin venir',N,'No vuelve','no','Escribirle','Enviado'),('👦','Matías (niño)','Viene con su papá','6 visitas','Fiel','ok'),('🧑','Pablo C.','Hace 45 días',N,'No vuelve','no','Escribirle','Enviado')])]),
 T('🧑‍🔧','Equipo','Barberos',[cl([('🧔','Josué','11 cortes hoy','₡68.500','Comisión 50%','in'),('👨','Kendall','8 cortes hoy','₡49.000','Comisión 50%','in'),('🧑','Bryan','6 cortes hoy','₡28.000','Comisión 50%','in')]),btn('Pagar comisiones de la semana','Comisiones calculadas y listas')]),
 T('📦','Productos','Productos e inventario',[prog([('Cera mate',3,20,'u'),('Aceite de barba',9,15,'u'),('Shampoo',12,20,'u'),('Navajas',40,100,'u')],'Pedir lo que falta','Pedido armado para el proveedor')]),
 T('💰','Caja','Caja de hoy',[stats(('Vendido hoy','₡145.500','+18%'),('Cortes','25',None),('SINPE','₡98.000',None),('Efectivo','₡47.500',None)),bars('Cortes por día',[['Lun',18],['Mar',15],['Mié',20],['Jue',22],['Vie',31],['Sáb',38]])],True)]))

# ---------- SPA / ESTÉTICA ----------
CFG['spa']=dict(name='Lumé Spa & Estética',sub='Spa · Palmares',emoji='🌸',a='#d9779b',a2='#7c3aed',points0=780,
side=dict(h='La app de su <span>spa o salón</span>',p='Las clientas reservan tratamiento y especialista, compran paquetes y regalan tarjetas. Usted ve la agenda por cabina, quién no ha vuelto y qué se vende más.',
 li=['<b>Reservas por tratamiento</b> y especialista','<b>Paquetes de sesiones</b> con contador','<b>Tarjetas de regalo</b> digitales','<b>Fichas de clienta</b> (alergias, notas)','<b>Club de puntos</b> y promos del mes']),
c=dict(notes=['Le quedan 3 sesiones de su paquete facial','Promo de diciembre: masaje + facial'],tabs=[
 T('🏠','Inicio','Hola, Carolina 🌸',[H('Diciembre: masaje relajante + facial','Regálese un día para usted.','Reservar',1,'✨ Promo del mes','💆‍♀️'),
   stats(('Mi paquete facial','3 de 6','sesiones'),('Próxima cita','Vie 18','2:00 pm')),h('Más pedidos'),
   cl([('💆‍♀️','Masaje relajante','60 min','₡25.000',N,N,'Reservar','Elegido'),('✨','Limpieza facial profunda','75 min','₡22.000',N,N,'Reservar','Elegido'),('💅','Manicura en gel','45 min','₡12.000',N,N,'Reservar','Elegido')])]),
 T('📅','Reservar','Reservar',[book(['9:00','10:30','12:00','1:30','3:00','4:30','6:00'],(1,4),['Masaje','Facial','Uñas','Depilación','Pestañas'],'Tratamiento',['Ana','Karla','Cualquiera'],'Especialista')]),
 T('🎁','Regalos','Tarjetas de regalo',[H('Regale un día de spa','La persona la recibe por WhatsApp con su nombre.',None,None,'🎁 Ideal para Navidad','🎁'),cards([('💆‍♀️','Masaje','60 min','₡25.000'),('🌿','Día de spa','3 tratamientos','₡55.000'),('💅','Uñas','Mani + pedi','₡20.000'),('💳','Monto libre','Usted elige','₡10.000+')],'Tarjeta lista: ','🎁')]),
 T('⭐','Puntos','Club Lumé',[points('NIVEL ROSA','Le faltan 220 puntos para Nivel Oro',78,[('💅','Esmaltado gratis',300),('✨','Mascarilla de regalo',450),('💆‍♀️','Masaje de 30 min',900)])]),
 T('👤','Perfil','Mi ficha',[rows(('Piel','Mixta'),('Alergias','Ninguna'),('Especialista favorita','Ana'),('Última visita','28 nov · Facial')),note('📝 Nota de Ana: “Usar crema sin perfume. Le gusta la música suave.”'),btn('Actualizar mis datos','Datos guardados')])]),
n=dict(notes=['Cabina 2 libre de 1:30 a 3:00','Carolina V. compró paquete de 6 faciales'],live=[('📅','Nueva reserva: Masaje 60 min · vie 4:30 pm'),('🎁','Tarjeta de regalo vendida: ₡25.000'),('⭐','Reseña nueva: 5 estrellas')],tabs=[
 T('📅','Agenda','Agenda de hoy',[chips('Cabina 1','Cabina 2','Uñas'),tl([('9:00','Carolina V.','Facial · Ana','done'),('10:30','María José','Masaje · Karla','now'),('12:00','Libre','—',''),('1:30','Fernanda','Pestañas · Ana',''),('3:00','Daniela','Depilación · Karla','')],'Bloquear horario','Horario bloqueado')]),
 T('👩','Clientas','Clientas',[chips('Todas','Con paquete','No vuelven'),cl([('👩','Carolina V.','Paquete facial 3/6','Fiel',N,N),('👩','Sofía A.','Hace 60 días sin venir',N,'No vuelve','no','Escribirle','Enviado'),('👩','Natalia R.','Cumple años el 20 dic',N,'Cumpleaños','in','Mandar regalo','Cupón enviado')])]),
 T('📦','Inventario','Productos',[prog([('Aceite de masaje',2,10,'l'),('Gel de uñas',14,30,'u'),('Mascarillas',22,40,'u'),('Cera',1,8,'kg')],'Pedir lo que falta','Lista enviada al proveedor')]),
 T('✅','Cierre','Tareas de cierre',[check('Antes de irse',['Lavar y secar toallas','Desinfectar camillas','Cerrar cabinas','Apagar calentadores','Dejar la agenda de mañana revisada'],1)]),
 T('💰','Caja','Ventas',[stats(('Vendido hoy','₡213.000','+9%'),('Paquetes','2 vendidos',None),('Regalos','₡75.000','3 tarjetas'),('Ocupación','82%',None)),bars('Lo que más se vende',[['Facial',34],['Masaje',29],['Uñas',41],['Pestañ.',12],['Depil.',18]])],True)]))

# ---------- DENTAL ----------
CFG['dental']=dict(name='Sonrisa 506 Dental',sub='Clínica dental · Palmares',emoji='🦷',a='#0ea5e9',a2='#0f766e',points0=300,
side=dict(h='La app de su <span>clínica dental</span>',p='Los pacientes sacan cita, ven su tratamiento y sus pagos, y reciben recordatorios de limpieza. Usted ve la agenda por doctora, los saldos y a quién toca llamar.',
 li=['<b>Citas en línea</b> por doctora y tratamiento','<b>Plan de tratamiento</b> paso a paso','<b>Pagos y saldos</b> de cada paciente','<b>Recordatorio de limpieza</b> cada 6 meses','<b>Menos ausencias</b>: confirmación por WhatsApp']),
c=dict(notes=['Confirme su cita del jueves','Le toca limpieza en enero'],tabs=[
 T('🏠','Inicio','Hola, Gabriel 😁',[H('Cita: jueves 17, 9:30 am','Dra. Mora · Resina (paso 2 de 3)','Confirmar asistencia',N,'📅 Próxima cita','🦷','¡Gracias! Su cita quedó confirmada'),
   cl([('🪥','Limpieza','Cada 6 meses','₡25.000',N,N,'Agendar','Elegido'),('✨','Blanqueamiento','1 sesión','₡120.000',N,N,'Agendar','Elegido'),('🦷','Valoración','Revisión completa','₡15.000',N,N,'Agendar','Elegido')]),
   note('🚨 ¿Dolor fuerte o emergencia? Escríbanos al WhatsApp y le damos espacio hoy mismo.')]),
 T('📅','Citas','Sacar cita',[book(['8:00','9:30','11:00','1:00','2:30','4:00'],(0,3),['Valoración','Limpieza','Resina','Ortodoncia','Blanqueamiento'],'Motivo',['Dra. Mora','Dr. Ulate'],'Doctor(a)')]),
 T('🩺','Tratamiento','Mi tratamiento',[tl([('28 nov','Valoración y rayos X','Listo','done'),('5 dic','Resina pieza 26','Listo','done'),('17 dic','Resina pieza 15','Jueves 9:30 am','now'),('Ene','Limpieza profunda','Por agendar','')]),note('📄 Sus rayos X y recetas quedan guardados aquí.')]),
 T('💳','Pagos','Mis pagos',[stats(('Total del plan','₡95.000',None),('Pagado','₡60.000','63%'),('Saldo','₡35.000',None),('Próximo pago','17 dic',None)),btn('Pagar saldo con SINPE','Le mandamos los datos por WhatsApp')]),
 T('⭐','Puntos','Club Sonrisa',[points('PACIENTE FRECUENTE','Traiga a un familiar y gane puntos extra',40,[('🪥','Kit de cepillo',200),('🧒','Limpieza de niño',600),('✨','Descuento en blanqueamiento',900)])])]),
n=dict(notes=['3 pacientes sin confirmar mañana','14 pacientes deben limpieza'],live=[('📅','Nueva cita: Valoración · mié 2:30 pm'),('✅','Confirmó: Gabriel S. jueves 9:30'),('💳','Abono SINPE ₡20.000')],tabs=[
 T('📅','Agenda','Agenda de hoy',[chips('Dra. Mora','Dr. Ulate'),tl([('8:00','Gabriel S.','Resina · Confirmó','done'),('9:30','Laura P.','Limpieza · Confirmó','now'),('11:00','Mario V.','Ortodoncia · Sin confirmar',''),('1:00','Libre','—',''),('2:30','Ana R.','Valoración · Nueva','')],'Recordar a los que no confirman','Recordatorio enviado por WhatsApp')]),
 T('🧑‍⚕️','Pacientes','Pacientes',[chips('Todos','Con saldo','Toca limpieza'),cl([('🧑','Gabriel Salas','Resina 2/3','₡35.000','Saldo','wa'),('👩','Laura Pérez','Limpieza hace 7 meses',N,'Toca limpieza','in','Recordarle','Enviado'),('🧓','Mario Vega','Ortodoncia mes 8','Al día','OK','ok')])]),
 T('📞','Llamar','A quién contactar',[note('Pacientes que <b>ya les toca limpieza</b>. Un recordatorio llena la agenda de enero.'),cl([('🪥','Laura Pérez','Última: mayo',N,N,N,'Avisar','Enviado'),('🪥','Kevin Arias','Última: abril',N,N,N,'Avisar','Enviado'),('🪥','Familia Rojas (4)','Última: junio',N,N,N,'Avisar','Enviado')]),btn('Avisar a los 14','Recordatorios listos para mandar')]),
 T('📦','Insumos','Insumos',[prog([('Resina A2',2,10,'u'),('Guantes',8,20,'cajas'),('Anestesia',30,50,'u'),('Brackets',12,40,'kits')],'Pedir al depósito','Pedido armado')]),
 T('💰','Caja','Finanzas',[stats(('Cobrado en dic','₡2.480.000','+14%'),('Por cobrar','₡640.000','11 pacientes'),('Citas este mes','96',None),('Ausencias','3','−70%')),bars('Ingresos por tratamiento (miles)',[['Limp.',520],['Resina',680],['Orto.',820],['Blanq.',360],['Otros',100]])],True)]))
