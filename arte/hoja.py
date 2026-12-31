# Hoja de contacto para revisar piezas: python3 arte/hoja.py salida.png pieza1 pieza2 ...
import json,sys,os
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../www/')
P=json.loads(open(R+'piezas.js').read().split('window.PIEZAS=')[1].rstrip().rstrip(';'))
H=[Image.open(f'{R}img/piezas{i}.webp').convert('RGBA') for i in range(P['hojas'])]
L=[(n,H[P['p'][n]['h']].crop((lambda m:(m[0],m[1],m[0]+m[2],m[1]+m[3]))(P['p'][n]['m']))) for n in sys.argv[2:]]
n=min(6,len(L));w=max(i.width for _,i in L);h=max(i.height for _,i in L)
o=Image.new('RGB',(w*n,h*((len(L)-1)//n+1)),'#2a2160')
for i,(k,m) in enumerate(L):o.paste(m,(w*(i%n)+(w-m.width)//2,h*(i//n)+h-m.height),m)
o.thumbnail((2000,2000));o.save(sys.argv[1])
