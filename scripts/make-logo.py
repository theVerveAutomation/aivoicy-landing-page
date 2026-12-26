# Builds the aivoicy.com logo files as outlined SVG. Run: python3 scripts/make-logo.py
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import glob
f=TTFont(glob.glob('node_modules/@fontsource-variable/red-hat-display/files/*latin-wght-normal.woff2')[0])
f=instantiateVariableFont(f,{'wght':800})
gs=f.getGlyphSet();cmap=f.getBestCmap();upm=f['head'].unitsPerEm
def text(s,x,y,size,track=0):
    k=size/upm;p=SVGPathPen(gs,ntos=lambda v:('%.2f'%v).rstrip('0').rstrip('.'))
    for c in s:
        g=cmap[ord(c)];gs[g].draw(TransformPen(p,(k,0,0,-k,x,y)));x+=gs[g].width*k+track
    return p.getCommands(),x
NAVY,RASP,COB='#0B1F4B','#D3146E','#1D4FD8'
# mark: five hanging voice bars make a V; the centre bar with its dot is the i of ai
def mark(bar,i,s=1,ox=0,oy=0):
    r=lambda x,y,h,c:f'<rect x="{ox+x*s:g}" y="{oy+y*s:g}" width="{8*s:g}" height="{h*s:g}" rx="{4*s:g}" fill="{c}"/>'
    return (r(6,12,18,bar)+r(17,12,29,bar)+r(28,24,30,i)+r(39,12,29,bar)+r(50,12,18,bar)
      +f'<circle cx="{ox+32*s:g}" cy="{oy+15*s:g}" r="{5*s:g}" fill="{i}"/>')
def lock(ink,i,bar,com):
    a,x=text('ai',76,47,46,-.4);b,x=text('voicy',x+.6,47,46,-.4);c,x=text('.com',x+.6,47,46,-.4)
    w=round(x+4)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} 66" role="img" aria-label="aivoicy.com">{mark(bar,i)}<path d="{a}" fill="{i}"/><path d="{b}" fill="{ink}"/><path d="{c}" fill="{com}"/></svg>'
open('public/logo.svg','w').write(lock(NAVY,RASP,NAVY,'#5B6B8F'))
open('public/logo-white.svg','w').write(lock('#FFFFFF','#FF5CA5','#FFFFFF','#AFC0E6'))
icon=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="{NAVY}"/>{mark("#FFFFFF","#FF5CA5",1.12,12.2,11)}</svg>'
open('app/icon.svg','w').write(icon);open('public/logo-mark.svg','w').write(icon)
