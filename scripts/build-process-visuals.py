"""Create local, editable SVG examples for the four service workflows."""
from pathlib import Path
from html import escape

OUT = Path(__file__).resolve().parents[1] / 'public/images/process'
OUT.mkdir(parents=True, exist_ok=True)
BLUE, INK, MUTED, LINE = '#2465f5', '#102039', '#728199', '#dce3ec'

def rect(x, y, w, h, fill='white', radius=12, stroke='none'):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="{stroke}"/>'

def text(x, y, value, size=20, fill=INK, weight=500):
    return f'<text x="{x}" y="{y}" fill="{fill}" font-size="{size}" font-weight="{weight}">{escape(value)}</text>'

def path(d, color=BLUE, width=3):
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'

def bars(x, y, widths, color=LINE, gap=17, height=6):
    return ''.join(rect(x, y+i*gap, w, height, color, 3) for i,w in enumerate(widths))

def check(x, y):
    return f'<circle cx="{x}" cy="{y}" r="15" fill="#e5f4ed"/>'+path(f'M{x-6} {y} l4 4 8 -9', '#2d8667', 2.5)

def pill(x,y,w,value,fill=BLUE):
    return rect(x,y,w,34,fill,8)+text(x+14,y+23,value,16,'white',600)

def browser(x,y,w,h,label='tu-negocio.com'):
    return (rect(x,y,w,h,'#f8fafc',14, '#b8c9df')+rect(x,y,w,38,'#e8edf5',14)
        +rect(x,y+22,w,16,'#e8edf5',0)
        +''.join(f'<circle cx="{x+18+i*13}" cy="{y+19}" r="3" fill="#a0afc3"/>' for i in range(3))
        +text(x+76,y+24,label,13,MUTED))

def page(x,y,w,h,wire=False,mobile=False):
    s=w/520
    def R(a,b,c,d,f,r=5):return rect(x+a*s,y+b*s,c*s,d*s,f,r)
    body=R(0,0,520,h/s,'#fff')+R(25,20,53,11,LINE if wire else BLUE)
    body+=R(335,23,50,5,LINE)+R(400,23,35,5,LINE)
    body+=R(25,74,245,17,LINE if wire else INK)+R(25,102,208,17,LINE if wire else INK)
    body+=R(25,144,205,5,LINE)+R(25,159,170,5,LINE)+R(25,190,112,29,LINE if wire else BLUE)
    body+=R(302,70,191,171,'#e9eef5' if wire else '#d8e6fc',10)
    if not wire:
        body+=R(335,95,125,118,'#8aace7',6)+R(350,80,96,130,'#2465f5',6)
        body+=R(370,106,55,7,'#c2d5fb')+R(370,124,42,5,'#7ca7fa')+R(370,180,55,11,'#fff')
    if h/s>310:
        for i in range(3):
            body+=R(25+i*160,278,146,88,'#eef2f7',8)+R(38+i*160,293,33,7,LINE if wire else BLUE)+R(38+i*160,318,105,5,LINE)
    return body

def responsive(identity=False):
    a=browser(66,90,677,391,'marca.com' if identity else 'tu-negocio.com')
    a+=page(82,140,645,326)
    a+=rect(711,169,179,333,INK,28)+rect(721,181,159,309,'white',20)
    a+=rect(766,189,70,8,INK,4)+rect(738,220,39,7,BLUE,3)
    a+=text(738,266,'Tu negocio,',18,INK,700)+text(738,289,'más visible.',18,INK,700)
    a+=rect(738,310,124,81,'#d8e6fc',8)+rect(773,320,54,61,BLUE,5)
    a+=rect(738,409,124,29,BLUE,7)+text(752,429,'Hablemos',13,'white',600)
    a+=bars(738,455,[120,90],gap=12,height=4)
    return a

def node(x,y,w,label,accent=False):
    return rect(x,y,w,67,BLUE if accent else 'white',10)+text(x+20,y+42,label,22,'white' if accent else INK,600)

def objective(kind):
    names={'web':('Tu negocio','Tus clientes','Más consultas'),'shop':('Tu catálogo','Cómo vendes','Pedidos claros'),'brand':('Tu marca','Cómo se ve','Qué conservar')}
    a,b,c=names[kind]
    out=rect(80,89,492,407,'#f5f7fb',14)+text(112,137,'PUNTO DE PARTIDA',16,MUTED,600)
    out+=node(112,164,425,a,True)+text(136,280,b,27,INK,700)+bars(136,304,[330,245],height=8,gap=22)
    out+=rect(112,365,425,99,'#e6edfa',8)+text(136,401,'OBJETIVO',14,BLUE,600)+text(136,437,c,25,INK,700)
    out+=rect(612,137,265,146,'#d3e2ff',10)+text(636,178,'Prioridad 01',17,BLUE,600)+bars(636,204,[200,165,180],color='#9cb8ed')
    out+=rect(634,315,243,139,'#f4eee2',10)+text(657,357,'Lo que necesitas',18,INK,600)+bars(657,383,[190,150],color='#cfc4b0')
    return out

def sitemap():
    a=path('M295 175 V218 M145 218 H445 M145 218 V250 M295 218 V250 M445 218 V250','#7da6ed')
    a+=node(204,108,182,'Inicio',True)
    for x,label in [(65,'Servicios'),(215,'Nosotros'),(365,'Contacto')]:
        a+=rect(x,250,138,148,'#f7f9fc',10)+text(x+15,286,label,18,INK,600)+bars(x+15,310,[107,80,93],gap=19)
    a+=browser(554,89,337,410,'Boceto de página')+page(570,145,305,332,True)
    return a

def development():
    a=rect(65,105,395,361,'#172741',14)+text(92,147,'CONSTRUCCIÓN',16,'#9fb9e4',600)
    for i,(w,indent,col) in enumerate([(210,0,'#72a5ff'),(260,22,'#b7c6df'),(190,45,'#75bbaa'),(235,45,'#b7c6df'),(150,22,'#72a5ff'),(270,0,'#b7c6df'),(185,22,'#75bbaa'),(245,22,'#b7c6df'),(120,0,'#72a5ff')]):
        a+=rect(92+indent,179+i*25,w,7,col,3)
    a+=browser(500,105,395,307)+page(515,158,365,235)
    a+=rect(521,437,352,58,'#eaf3ec',10)+check(548,466)+text(574,473,'Formulario conectado',18,'#2d6e53',600)
    return a

def launch(shop=False):
    a=browser(65,87,550,412,'tienda.com' if shop else 'tu-negocio.com')
    if shop:
        a+=check(340,219)+text(176,277,'Pedido de prueba',32,INK,700)+text(227,315,'Confirmado',25,BLUE,600)
        a+=rect(190,356,303,78,'#edf2fa',10)+text(218,402,'#0001 · Compra revisada',18,INK,600)
    else:a+=page(80,139,520,335)
    a+=rect(651,135,244,318,'white',13)+text(677,180,'TODO REVISADO',16,BLUE,600)
    for i,label in enumerate(['Compra','Pago','Envío'] if shop else ['Dominio','Contacto','Móvil']):
        yy=233+i*72;a+=check(683,yy)+text(710,yy+7,label,22,INK,600)
    return a

def product(x,y,w=152):
    a=rect(x,y,w,134,'#edf2fa',8)
    a+=rect(x+w*.31,y+37,w*.38,64,'#9db6dd',7)+path(f'M{x+w*.39} {y+38} v-10 q0 -17 {w*.11} -17 q{w*.11} 0 {w*.11} 17 v10','#587bac',4)
    return a

def catalog():
    a=browser(63,85,496,416,'Catálogo')
    a+=pill(84,144,110,'Todos')+text(215,167,'Categorías',17,MUTED)
    for i in range(2):
        x=86+i*224;a+=product(x,201,204)+bars(x,354,[149,90],height=7)+pill(x,393,125,'Ver producto')
    a+=browser(597,126,302,344,'Ficha de producto')+product(619,180,258)
    a+=text(621,347,'Bolso de lona',23,INK,700)+text(621,378,'S/ 89',22,BLUE,600)+pill(621,403,251,'Añadir al carrito')
    return a

def checkout():
    a=''
    for i,label in enumerate(['Producto','Carrito','Confirmación']):
        x=62+i*302;a+=browser(x,118,267,357,label)
        if i<2:
            a+=product(x+20,176,227 if i==0 else 110)
            if i==1:a+=bars(x+146,202,[95,65],height=6)
            a+=bars(x+20,332,[205,143],height=7)+pill(x+20,391,227,'Añadir' if i==0 else 'Continuar')
        else:
            a+=check(x+133,237)+text(x+35,306,'¡Pedido recibido!',23,INK,700)+bars(x+35,337,[194,149],height=6)
        if i<2:a+=path(f'M{x+276} 294 h16 m-6 -6 6 6 -6 6','#75a1ec')
    return a

def orders():
    a=rect(69,97,825,391,'#f8fafc',14)+text(98,143,'PEDIDOS',16,BLUE,600)
    for i,label in enumerate(['Recibido','Pagado','Preparando','Enviado']):
        x=99+i*196;a+=rect(x,171,174,51,BLUE if i==1 else '#e9eef6',8)+text(x+15,202,label,17,'white' if i==1 else INK,600)
        if i<3:a+=path(f'M{x+177} 196 h15','#86a8e1',2)
    a+=rect(99,253,763,139,'white',10,LINE)+text(121,291,'Pedido #0001',26,INK,700)
    a+=bars(121,319,[270,200],height=7)+pill(605,286,226,'Pago confirmado')
    a+=text(111,445,'Catálogo',19,MUTED)+path('M225 438 H309 m-8 -7 8 7 -8 7')+text(331,445,'Compra',19,MUTED)+path('M445 438 H529 m-8 -7 8 7 -8 7')+text(552,445,'Gestión del pedido',19,BLUE,600)
    return a

def current_process():
    a=''
    for x,y,label,col in [(65,110,'Chat','#e7effd'),(115,280,'Archivos','#f1eee7'),(310,177,'Excel','#e3f1ec')]:
        a+=rect(x,y,210,144,col,12)+text(x+20,y+40,label,23,INK,600)+bars(x+20,y+67,[165,125,145],color='#b4c3d7')
    a+=path('M535 280 H593 m-10 -10 10 10 -10 10','#70a3fa',4)
    a+=rect(624,95,269,402,'#f8fafc',12)+text(648,141,'EL PROCESO',16,BLUE,600)
    for i,label in enumerate(['Recibir pedido','Asignar tarea','Entregar']):
        y=175+i*100;a+=node(648,y,221,label,i==0)
        if i<2:a+=path(f'M759 {y+73} v19','#8aace4')
    return a

def data_model():
    a=path('M291 220 H393 M582 220 H674 M488 253 V310','#75a2ef',3)
    for x,y,label in [(75,172,'Clientes'),(379,172,'Pedidos'),(681,172,'Tareas')]:
        a+=node(x,y,208,label,label=='Pedidos')
        a+=rect(x,y+67,208,60,'#f0f4fa',8)+bars(x+20,y+86,[147,108],height=5,gap=13)
    a+=rect(221,355,523,128,'white',12)+text(247,392,'ACCESO SEGÚN EL ROL',15,BLUE,600)
    a+=pill(247,414,213,'Administración')+pill(478,414,239,'Equipo operativo','#536888')
    return a

def dashboard(modules=False):
    a=browser(63,80,835,422,'Gestión de tu negocio')+rect(64,118,151,383,'#edf2fa',0)
    for i,label in enumerate(['Resumen','Pedidos','Clientes','Equipo']):
        a+=rect(78,144+i*65,120,42,BLUE if i==1 else '#edf2fa',7)+text(90,171+i*65,label,16,'white' if i==1 else MUTED,600)
    a+=text(244,163,'Pedidos',27,INK,700)
    for i,label in enumerate(['Pendiente','En curso','Terminado']):
        x=243+i*210;a+=rect(x,190,194,283,'#edf2f8',9)+text(x+14,224,label,17,INK,600)
        for j in range(1 if i==2 else 2):
            yy=244+j*105;a+=rect(x+12,yy,170,90,'white',8)+text(x+24,yy+28,f'Pedido #{101+i*2+j}',16,INK,600)+bars(x+24,yy+44,[130,89],height=5,gap=12)
    if modules:a+=rect(578,435,303,72,BLUE,10)+text(600,464,'Datos y permisos',18,'white',600)+text(600,489,'Conexión verificada',14,'#d7e5ff')
    return a

def handover(system=False):
    a=browser(63,99,548,389,'Sistema publicado' if system else 'Guía de marca')
    if system:
        a+=text(90,188,'Tu equipo, conectado.',29,INK,700)
        for i in range(3):
            a+=rect(90+i*164,217,146,92,'#e8effa',8)+text(107+i*164,260,['Clientes','Pedidos','Tareas'][i],20,INK,600)+bars(107+i*164,278,[103],color='#b2c7e8')
        a+=pill(90,356,490,'Accesos y responsables definidos')
    else:
        a+=rect(89,165,219,268,BLUE,5)+text(112,213,'Guía',35,'white',700)+text(112,255,'de marca.',35,'white',700)
        a+=text(338,198,'Aa',62,INK,700)
        for i,c in enumerate([BLUE,INK,'#dce4f1']):a+=rect(335+i*78,235,62,62,c,7)
        a+=bars(335,333,[222,160,195],height=7,gap=24)
    a+=rect(650,145,245,293,'white',12)+text(675,187,'ENTREGA',16,BLUE,600)
    for i,label in enumerate(['Guía de uso','Accesos','Formación'] if system else ['Logotipo','Colores','Plantillas']):
        yy=236+i*67;a+=check(682,yy)+text(709,yy+6,label,18,INK,600)
    return a

def brand_audit():
    a=rect(64,104,831,379,'#f4f6f9',14)+text(93,151,'REVISAMOS TUS PUNTOS DE CONTACTO',16,MUTED,600)
    for i,(c,label,font) in enumerate([('#3266ba','Web','sans-serif'),('#477877','Redes','serif'),('#45536d','Catálogo','sans-serif')]):
        x=94+i*269;a+=rect(x,185,239,234,'white',10,LINE)+rect(x+18,203,203,80,c,6)
        a+=f'<text x="{x+33}" y="253" font-size="30" font-family="{font}" fill="white">Marca</text>'
        a+=text(x+20,329,label,23,INK,600)+bars(x+20,352,[191,140],height=6)
    return a

def moodboard():
    a=rect(65,79,831,428,'#f5f7fa',14)+text(93,124,'DIRECCIÓN VISUAL',16,BLUE,600)
    a+=rect(93,151,355,217,INK,9)+text(121,224,'Aa',70,'#f5f5ef',700)+text(124,268,'Clara. Cercana.',28,'#f5f5ef',600)+text(124,309,'Reconocible.',28,'#8db3ff',600)
    for i,c in enumerate([BLUE,'#102039','#f2f1eb']):a+=rect(93+i*123,390,110,79,c,8,LINE)
    a+=rect(476,151,391,318,'#dce8fa',9)+rect(508,185,327,112,'white',7)+rect(529,207,64,65,BLUE,7)+bars(614,218,[192,157],height=8,gap=24)
    a+=rect(508,324,151,112,BLUE,7)+rect(684,324,151,112,INK,7)+text(531,367,'Marca',24,'white',700)+text(703,414,'→',44,'white')
    return a

def components():
    a=rect(65,79,831,428,'#f5f7fa',14)+text(94,125,'UN MISMO LENGUAJE VISUAL',16,BLUE,600)
    a+=pill(95,159,213,'Botón principal')+pill(328,159,213,'Botón secundario','#536888')
    a+=rect(95,225,446,62,'white',8,LINE)+text(114,264,'Campo de formulario',20,MUTED)
    a+=rect(95,317,446,144,'white',9,LINE)+rect(115,339,80,99,'#dce7fa',8)+text(218,367,'Tarjeta',25,INK,600)+bars(218,393,[290,200],height=7)
    a+=rect(576,159,288,302,'white',10,LINE)+text(603,205,'Aa',56,INK,700)
    for i,c in enumerate([BLUE,INK,'#dce7fa']):a+=rect(603+i*80,236,64,65,c,7)
    a+=bars(603,338,[228,185,210],height=8,gap=30)
    return a

scenes={
    'diseno-web':[lambda:objective('web'),sitemap,responsive,development,launch],
    'ecommerce':[lambda:objective('shop'),catalog,checkout,orders,lambda:launch(True)],
    'sistemas-a-medida':[current_process,data_model,dashboard,lambda:dashboard(True),lambda:handover(True)],
    'identidad-digital':[brand_audit,moodboard,lambda:responsive(True),components,handover],
}
for slug,stages in scenes.items():
    for i,draw in enumerate(stages,1):
        content=f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="580" viewBox="0 0 960 580">
<defs><radialGradient id="bg"><stop stop-color="#294878"/><stop offset="1" stop-color="#112037"/></radialGradient><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#8fb0e1" stroke-opacity=".07"/></pattern></defs>
<rect width="960" height="580" fill="url(#bg)"/><rect width="960" height="580" fill="url(#grid)"/>
<g font-family="Arial,Helvetica,sans-serif">{draw()}</g></svg>'''
        (OUT/f'{slug}-{i}.svg').write_text(content,encoding='utf-8')
print(f'Created {sum(map(len,scenes.values()))} SVG illustrations in {OUT}')
