"""Shared helpers: read a deck's slides with inherited font size/alignment, draw them with PIL."""
import re
from pptx import Presentation
from pptx.util import Emu
from lxml import etree
from PIL import Image, ImageDraw, ImageFont
A='{http://schemas.openxmlformats.org/drawingml/2006/main}'
P='{http://schemas.openxmlformats.org/presentationml/2006/main}'
BOLD='/System/Library/Fonts/Supplemental/Arial Bold.ttf'

def inherited(shape):
    """(size_pt, align) a placeholder inherits from layout/master."""
    size=None; algn=None
    if not shape.is_placeholder: return 18,'l'
    idx=shape.placeholder_format.idx; layout=shape.part.slide.slide_layout
    for ph in layout.placeholders:
        if ph.placeholder_format.idx==idx:
            d=ph._element.find(f'.//{A}lstStyle/{A}lvl1pPr')
            if d is not None:
                algn=d.get('algn'); r=d.find(f'{A}defRPr')
                if r is not None and r.get('sz'): size=int(r.get('sz'))/100
    t=str(shape.placeholder_format.type)
    style='titleStyle' if 'TITLE' in t and 'SUB' not in t else 'bodyStyle'
    d=layout.slide_master._element.find(f'.//{P}{style}/{A}lvl1pPr')
    if d is not None:
        algn=algn or d.get('algn'); r=d.find(f'{A}defRPr')
        if size is None and r is not None and r.get('sz'): size=int(r.get('sz'))/100
    return size or 18,algn or 'l'

def shapes(slide):
    """Yield dict for each text shape: box in pt, lines [(text,size,align)], footer flag, picture count."""
    out=[]
    for sh in slide.shapes:
        if not sh.has_text_frame or not sh.text_frame.text.strip(): continue
        isz,ial=inherited(sh)
        body=sh.text_frame._txBody.find(f'{A}bodyPr')
        fs=body.find(f'{A}normAutofit') if body is not None else None
        scale=int(fs.get('fontScale'))/100000 if fs is not None and fs.get('fontScale') else 1
        anchor=(body.get('anchor') if body is not None else None)
        lines=[]
        for p in sh.text_frame.paragraphs:
            al=p._p.find(f'{A}pPr'); al=(al.get('algn') if al is not None else None) or ial
            cur='';sz=None;segs=[]
            for el in p._p:
                if el.tag==f'{A}r':
                    cur+=el.find(f'{A}t').text or ''
                    rp=el.find(f'{A}rPr')
                    if rp is not None and rp.get('sz'): sz=int(rp.get('sz'))/100
                elif el.tag==f'{A}br':
                    segs.append((cur,sz));cur='';sz=None
                elif el.tag==f'{A}fld':
                    cur+=el.findtext(f'{A}t') or ''
            segs.append((cur,sz))
            for t,s in segs: lines.append((t,(s or isz)*scale,al))
        out.append(dict(box=[x/12700 for x in (sh.left,sh.top,sh.width,sh.height)],lines=lines,text=sh.text_frame.text,anchor=anchor))
    return out

def font(sz,cache={}):
    k=round(sz*2)
    if k not in cache: cache[k]=ImageFont.truetype(BOLD,sz)
    return cache[k]

def wrap(text,sz,width):
    """Lines after word-wrapping, measured in Arial Bold (wider than Calibri, so conservative)."""
    f=font(sz);out=[];cur=''
    for w in text.split(' '):
        t=(cur+' '+w) if cur else w
        if f.getlength(t)<=width or not cur: cur=t
        else: out.append(cur);cur=w
    out.append(cur);return out

def footer(s): return re.match(r'\s*Dicséretek\W+\d',s['text']) is not None

def measure(s,inset=7.2):
    """Height of laid-out text in pt and widest line width."""
    h=0;wid=0
    for t,sz,_ in s['lines']:
        for l in wrap(t,sz,s['box'][2]-2*inset):
            h+=sz*1.2;wid=max(wid,font(sz).getlength(l))
    return h,wid

def overflow(slide,W,H):
    """Problems: text past the slide edge, or lyrics running under the footer."""
    ss=shapes(slide);bad=[];foot=[s for s in ss if footer(s)]
    for s in ss:
        x,y,w,h=s['box'];th,wid=measure(s)
        top=y+3.6
        if s['anchor']=='ctr': top=y+max(0,(h-th)/2)
        if s['anchor']=='b': top=y+h-th-3.6
        if top+th>H+1: bad.append(f'text bottom {top+th:.0f}>{H}')
        if x+wid>W+15: bad.append('too wide')
        if not footer(s) and foot and top+th>foot[0]['box'][1]+8: bad.append(f'lyrics reach footer ({top+th:.0f}>{foot[0]["box"][1]:.0f})')
    return bad

def render(slide,W,H,scale=.5):
    img=Image.new('RGB',(int(W*scale),int(H*scale)),'black');d=ImageDraw.Draw(img)
    for pic in slide.shapes:
        if pic.shape_type==13:
            import io
            im=Image.open(io.BytesIO(pic.image.blob)).convert('RGB').resize((max(1,int(pic.width/12700*scale)),max(1,int(pic.height/12700*scale))))
            img.paste(im,(int(pic.left/12700*scale),int(pic.top/12700*scale)))
    for s in shapes(slide):
        x,y,w,h=s['box'];th,_=measure(s);yy=y+3.6
        if s['anchor']=='ctr': yy=y+max(0,(h-th)/2)
        if s['anchor']=='b': yy=y+h-th-3.6
        col='#ffff00' if footer(s) else 'white'
        for t,sz,al in s['lines']:
            for l in wrap(t,sz,w-14.4):
                f=font(sz*scale);lw=f.getlength(l);px=(x+7.2)*scale
                if al=='ctr': px=(x+w/2)*scale-lw/2
                if al=='r': px=(x+w-7.2)*scale-lw
                d.text((px,yy*scale),l,font=f,fill=col);yy+=sz*1.2
    return img
