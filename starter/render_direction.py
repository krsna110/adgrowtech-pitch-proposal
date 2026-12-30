"""Creates a static visual reference from real packaged assets and design tokens.
Not a screenshot of a running website: for pitch art direction only."""
from PIL import Image, ImageDraw, ImageFont, ImageOps
from pathlib import Path
import math
R=Path(__file__).resolve().parent.parent
FONT=Path('/usr/share/fonts/truetype/artifacts')
# Actual fonts in the ZIP are the WOFF2 subsets; these system TTFs are used to produce the board.
def font(f,n):
 p=FONT/('manrope' if f=='display' else 'inter')/('Manrope_700Bold.ttf' if f=='display' else 'Inter_700Bold.ttf' if f=='bold' else 'Inter_400Regular.ttf')
 return ImageFont.truetype(str(p),n)
dark='#111310'; ink='#151714'; paper='#F4F1E8'; accent='#FF7A38'; gray='#C1C4B9'; mute='#51554E';white='#F5F3ED'
def text(d,xy,v,size,color,face='body'):
 d.text(xy,v,font=font(face,size),fill=color)
def wrap(d,s,size,maxw,face='body'):
 f=font(face,size);out=['']
 for word in s.split():
  cand=(out[-1]+' '+word).strip()
  if d.textlength(cand,font=f)>maxw and out[-1]:out.append(word)
  else:out[-1]=cand
 return out
def block(d,xy,s,size,color,maxw,leading=None,face='body'):
 x,y=xy
 for t in wrap(d,s,size,maxw,face):
  text(d,(x,y),t,size,color,face)
  y+=leading or int(size*1.55)
 return y
def dotfield(im,top,w,h,mobile=False):
 lay=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(lay)
 rows,cols=(12,23) if mobile else (22,40)
 for row in range(rows):
  v=row/(rows-1);spread=(v-.5)*h*.53
  for col in range(cols):
   u=col/(cols-1);env=math.sin(math.pi*(u*.86+.10))
   x=w*(.07 if mobile else .33)+u*w*(.9 if mobile else .68)+math.sin(v*5+u*3)*w*.012
   y=top+h*.5+spread*(.45+.7*u)+math.sin(u*5.6+v*1.85)*h*.105-u*h*.18
   fade=max(0,min(1,u*2.5))*(1-.55*abs((v-.5)*2)**2)
   a=abs(v-(.53+.12*math.sin(u*3.4)))<.055
   alpha=(.18+.62*fade*env if a else .055+.26*fade*env)
   if not mobile:alpha*=max(0,min(1,(x-w*.37)/(w*.28)))
   r=(1.65 if a else 1.0)*(.66+.40*u)
   color=(255,122,56) if a else (182,185,174)
   d.ellipse((x-r,y-r,x+r,y+r),fill=(*color,int(alpha*255)))
 im.alpha_composite(lay)
def button(d,x,y,label,size=14,maxw=None):
 f=font('bold',size);w=maxw or int(d.textlength(label,font=f))+42
 d.rounded_rectangle((x,y,x+w,y+50),radius=4,fill=accent)
 text(d,(x+16,y+14),label,size,ink,'bold')
 return w
def photo(im,name,x,y,w,h):
 p=Image.open(R/'public/assets/photos'/name).convert('RGB')
 im.paste(ImageOps.fit(p,(w,h),centering=(.5,.5)),(x,y))
def desktop():
 W,H=1440,1260
 im=Image.new('RGBA',(W,H),paper);d=ImageDraw.Draw(im)
 d.rectangle((0,0,W,710),fill=dark)
 dotfield(im,82,W,628)
 d=ImageDraw.Draw(im);d.line((80,80,1360,80),fill='#3B4037',width=1)
 text(d,(80,26),'ADGROW',26,white,'display');text(d,(195,26),'/',26,accent,'display');text(d,(211,26),'TECH',26,white,'display')
 for x,label in [(630,'Work'),(719,'Services'),(825,'About'),(917,'Contact')]:text(d,(x,32),label,14,gray)
 button(d,1170,16,'Discuss a project  ↗',14,190)
 d.ellipse((80,185,89,194),fill=accent);text(d,(103,181),'DIGITAL GROWTH STUDIO  /  BHOPAL',12,gray,'bold')
 text(d,(74,234),'Growth,',113,white,'display');text(d,(74,343),'engineered.',113,accent,'display')
 block(d,(82,489),'Marketing, digital products and intelligent workflows. One team, working toward the same business goal.',19,gray,590,31)
 button(d,82,595,'Discuss your project  ↗',15,240)
 text(d,(355,612),'Explore our approach  →',15,white)
 d.line((355,638,552,638),fill=gray,width=1)
 d.line((1088,645,1140,645),fill=accent,width=1);text(d,(1150,637),'01 / SIGNAL IN MOTION',11,gray,'bold')
 d.line((0,790,W,790),fill='#D3D0C7',width=1)
 text(d,(80,744),'THREE DISCIPLINES. ONE DIRECTION.',12,mute,'bold');text(d,(790,744),'Demand generation   /   Digital products   /   AI automation',14,ink)
 text(d,(80,833),'02 / EDITORIAL DESIGN SYSTEM',12,'#A33E11','bold')
 text(d,(76,863),'Clarity is our',61,ink,'display');text(d,(76,924),'creative advantage.',61,ink,'display')
 text(d,(1070,950),'PRIVATE DESIGN STUDY',12,mute,'bold')
 photo(im,'studio-desk.webp',80,1012,770,205);photo(im,'quiet-concrete.webp',870,1012,490,205)
 text(d,(80,1225),'ILLUSTRATIVE STOCK PHOTOGRAPHY  /  NOT CLIENT WORK',11,mute,'bold')
 return im.convert('RGB')
def mobile():
 W,H=390,1050
 im=Image.new('RGBA',(W,H),paper);d=ImageDraw.Draw(im);d.rectangle((0,0,W,727),fill=dark)
 dotfield(im,430,W,280,True);d=ImageDraw.Draw(im)
 d.line((20,68,370,68),fill='#3B4037',width=1)
 text(d,(20,20),'ADGROW',20,white,'display');text(d,(108,20),'/',20,accent,'display');text(d,(122,20),'TECH',20,white,'display')
 d.line((340,27,370,27),fill=white,width=2);d.line((340,36,370,36),fill=white,width=2)
 d.ellipse((21,117,28,124),fill=accent);text(d,(38,114),'DIGITAL GROWTH STUDIO  /  BHOPAL',9,gray,'bold')
 text(d,(17,157),'Growth,',62,white,'display');text(d,(17,221),'engineered.',59,accent,'display')
 block(d,(21,310),'Marketing, digital products and intelligent workflows. One team, working toward the same business goal.',16,gray,348,25)
 button(d,21,421,'Discuss your project  ↗',13,212)
 text(d,(21,490),'Explore our approach  →',13,white)
 d.line((21,514,190,514),fill=gray,width=1)
 text(d,(20,683),'01 / SIGNAL IN MOTION',10,gray,'bold')
 text(d,(20,754),'THREE DISCIPLINES. ONE DIRECTION.',10,mute,'bold')
 text(d,(20,800),'Clarity is our',38,ink,'display');text(d,(20,843),'creative advantage.',35,ink,'display')
 photo(im,'studio-desk.webp',20,912,350,112)
 text(d,(20,1031),'ILLUSTRATIVE PHOTO • NOT CLIENT WORK',8,mute,'bold')
 return im.convert('RGB')
for name,img in [('DESKTOP',desktop()),('MOBILE',mobile())]:
 img.save(R/'docs'/f'ART_DIRECTION_{name}.png',optimize=True)
