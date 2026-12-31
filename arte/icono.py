# Icono de la app: un edificio con orejas, ventanas por ojos y bigotes. python3 arte/icono.py
from PIL import Image,ImageDraw
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../android/app/src/main/res')
im=Image.new('RGBA',(72,72));d=ImageDraw.Draw(im)
r=lambda x,y,w,h,c:d.rectangle([x,y,x+w-1,y+h-1],fill=c)
O,L,M,S,G,W='#120a30','#ff7a5c','#e8503c','#b0302e','#ffd23f','#fff2b8'
# orejas (tejado)
for s in(0,1):
    p=[(20,28),(20,14),(32,26)] if not s else [(51,28),(51,14),(39,26)]
    d.polygon(p,fill=O);q=[(22,28),(22,18),(29,26)] if not s else [(49,28),(49,18),(42,26)];d.polygon(q,fill=L);q=[(23,28),(23,22),(27,26)] if not s else [(48,28),(48,22),(44,26)];d.polygon(q,fill='#ff9ec4')
r(18,25,36,33,O);r(20,27,32,29,M);r(20,27,32,3,L);r(48,30,4,26,S)
for y in range(33,55,5):
    for x in range(21+(y//5%2)*3,47,8):r(x,y,4,1,S)
# ojos: ventanas encendidas
for x in(24,39):r(x-1,33,10,12,O);r(x,34,8,10,G);r(x,34,8,2,W);r(x+3,35,2,8,O)
# nariz: el toldo de la puerta. Y la puerta
r(32,46,8,3,'#ff9ec4');r(34,49,4,1,'#ff9ec4');r(32,50,8,6,O);r(33,51,6,5,'#7a4a2a');r(37,53,1,1,G)
# bigotes
for a in(-1,1):
    for k,(y,e) in enumerate([(45,-1),(48,0),(51,1)]):
        for i in range(9):
            x=17-i if a<0 else 54+i;r(x,y+(e if i>4 else 0),1,1,'#ffffff')
        for i in range(5):r((18+i) if a<0 else 49+i,y,1,1,'#ffffff')
big=im.resize((432,432),0)
for n,f in[('mdpi',1),('hdpi',1.5),('xhdpi',2),('xxhdpi',3),('xxxhdpi',4)]:
    p=f'{R}/mipmap-{n}/';k=int(108*f);big.resize((k,k),1).save(p+'ic_launcher_foreground.png')
    b=Image.new('RGBA',(432,432),'#2a1a66');b.alpha_composite(big);b=b.crop((72,72,360,360));s=int(48*f)
    for nombre,red in(('ic_launcher',56),('ic_launcher_round',144)):
        m=Image.new('L',(288,288));ImageDraw.Draw(m).rounded_rectangle([0,0,287,287],red,fill=255);c=b.copy();c.putalpha(m);c.resize((s,s),1).save(p+nombre+'.png')
        if n=='xxxhdpi':c.save(f'/tmp/m/{nombre}.png')
