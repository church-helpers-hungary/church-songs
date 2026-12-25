"""Build the song index and every deck from the hymnal JSON.
  build.py <json-dir> [--decks]
Writes docs/songs.json for every book and, with --decks, docs/pptx/<id>.pptx.

Deck: title slide (number, title, small author/melody), one slide per verse (two if it would drop below 44 pt)
with the refrain repeated after each verse, then a blank slide. All text is Arial, which comes with macOS and Windows; the template sets it, and
text sizes are measured in Arial Bold."""
import copy,glob,json,os,re,sys
try:
    from pptx import Presentation
    from pptx.util import Pt
except ImportError:
    Presentation = Pt = None
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import deckinfo
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A='{http://schemas.openxmlformats.org/drawingml/2006/main}'
P='{http://schemas.openxmlformats.org/presentationml/2006/main}'
SIZES=[44,40,36,32]
WIDTH,HEIGHT=685,478
# Four JSON files drop the top-level section from this category name.
CATEGORY_FIX={}
# Book name in each slide's footer.
FOOTER={'D':'Dicséretek','M':'MIKSZ','B':'Baptista','E':'Evangélikus','R':'Református','R21':'Új Református'}
OTHER_BOOKS=[('M','miksz'),('B','baptista'),('E','evangelikus'),('R','reformatus_1948'),('R21','reformatus_2021')]

def natural(p):
    """Sort R21-119A after R21-119 and before R21-120."""
    n,suffix=re.match(r'.*-(\d+)(\D*)\.json$',p).groups()
    return int(n),suffix

def fit(lines):
    for sz in SIZES:
        if sum(len(deckinfo.wrap(l,sz,WIDTH)) for l in lines)*sz*1.2<=HEIGHT: return sz

def split_point(lines):
    """The line to split after: the nearest to the middle that ends in punctuation and costs no text size."""
    n=len(lines); mid=(n+1)//2
    size=lambda m: min(fit(lines[:m]) or 0,fit(lines[m:]) or 0)
    near=[m for m in range(1,n) if abs(m-mid)<=max(1,n//4) and re.search(r'[.,;:!?…][\'"”’»)\]/]*$',lines[m-1].strip())]
    return next((m for m in sorted(near,key=lambda m:abs(m-mid)) if size(m)>=size(mid)),mid)

def split(lines,target=SIZES[0]):
    """Halve a verse that drops below the target size. A half is halved again only if it fits no size."""
    size=fit(lines)
    if size and (size>=target or len(lines)<2): return [lines]
    if len(lines)<2: lines=deckinfo.wrap(lines[0],SIZES[-1],WIDTH)  # one line too long for any slide
    m=split_point(lines)
    return split(lines[:m],0)+split(lines[m:],0)

def new_slide(prs,proto):
    s=prs.slides.add_slide(proto.slide_layout)
    for sh in list(s.shapes): sh._element.getparent().remove(sh._element)
    for el in proto.shapes._spTree:
        if el.tag.endswith('}sp'): s.shapes._spTree.append(copy.deepcopy(el))
    bg=proto._element.cSld.find(f'{P}bg')
    if bg is not None: s._element.cSld.insert(0,copy.deepcopy(bg))
    return s

def set_lines(shape,rows,algn=None):
    """Replace a shape's text with rows of (text,size); size None keeps the template's."""
    body=shape.text_frame._txBody
    ps=body.findall(f'{A}p'); rpr=ps[0].find(f'{A}r').find(f'{A}rPr')
    ppr=ps[0].find(f'{A}pPr'); keep=copy.deepcopy(rpr); pkeep=copy.deepcopy(ppr) if ppr is not None else None
    for p in ps: body.remove(p)
    para=body.makeelement(f'{A}p',{})
    if pkeep is not None: para.append(pkeep)
    if algn:
        if para.find(f'{A}pPr') is None: para.insert(0,para.makeelement(f'{A}pPr',{}))
        para.find(f'{A}pPr').set('algn',algn)
    for i,(t,sz) in enumerate(rows):
        r_=copy.deepcopy(keep)
        if sz: r_.set('sz',str(int(sz*100)))
        if i:
            br=para.makeelement(f'{A}br',{}); br.append(copy.deepcopy(r_)); para.append(br)
        r=para.makeelement(f'{A}r',{}); r.append(copy.deepcopy(r_))
        e=r.makeelement(f'{A}t',{}); e.text=t; r.append(e); para.append(r)
    body.append(para)

def shapes_of(s):
    title=next(x for x in s.shapes if x.is_placeholder)
    foot=next(x for x in s.shapes if not x.is_placeholder)
    return title,foot

def title_rows(num,title):
    size=44
    while size>28 and len(deckinfo.wrap(title,size,WIDTH))*size*1.2>230: size-=2
    return [(str(num),96),(title,size)]

def credit_rows(song):
    rows=[]
    if song['author']: rows.append(f"Szöveg: {song['author']}")
    if song['melody']: rows.append(f"Dallam: {song['melody']}")
    return rows

def build(song,template,out):
    prs=Presentation(template)
    old=list(prs.slides)
    proto=next(s for s in old if any('Dicséretek' in x.text_frame.text for x in s.shapes if x.has_text_frame))
    n=song['id'].split('-')[1].lstrip('0')  # the ID, as numbers repeat in MIKSZ
    # title slide
    s=new_slide(prs,proto); t,f=shapes_of(s)
    set_lines(t,title_rows(n,song['title']),'ctr')
    t.top,t.height=Pt(70),Pt(340)
    rows=credit_rows(song)
    if rows:
        set_lines(f,[(r,16) for r in rows],'ctr')
        f.left,f.width,f.top,f.height=Pt(20),Pt(680),Pt(540-14-24*len(rows)),Pt(24*len(rows)+8)
        for run in f._element.iter(f'{A}rPr'):
            for c in list(run):
                if c.tag==f'{A}solidFill': run.remove(c)
            fill=run.makeelement(f'{A}solidFill',{}); clr=fill.makeelement(f'{A}srgbClr',{'val':'FFFFFF'}); fill.append(clr); run.insert(0,fill)
    else:
        f._element.getparent().remove(f._element)
    # verses, refrain repeated after each numbered verse
    vs=song['verses']; ref=next((v for v in vs if v.get('refrain')),None); nums=[v for v in vs if not v.get('refrain')]
    seq=[]
    # Several refrain entries: the source spells out the order, so follow it.
    if sum(1 for v in vs if v.get('refrain'))>1:
        seq=[('R' if v.get('refrain') else str(v['verse_number']),v['lines']) for v in vs]; nums=ref=None
    for v in nums or []:
        seq.append((str(v['verse_number']),v['lines']))
        if ref: seq.append(('R',ref['lines']))
    if not nums and ref: seq.append(('R',ref['lines']))
    for label,lines in seq:
        ps=split(lines)
        for i,part in enumerate(ps):
            s=new_slide(prs,proto); t,f=shapes_of(s)
            set_lines(t,[(l,fit(part)) for l in part])
            lab=label+('abcdef'[i] if len(ps)>1 else '')
            set_lines(f,[(f"{FOOTER[song['book']]} – {n}/{lab}",None)])
    # drop template slides except its last blank, which closes the deck
    ids=prs.slides._sldIdLst; L=list(ids); last=L[len(old)-1]
    for i in L[:len(old)]:
        if i is not last: prs.part.drop_rel(i.rId); ids.remove(i)
    ids.remove(last); ids.append(last)
    prs.save(out)

def clean(t):
    """Strip the source's \\I \\i \\U \\u italic and underline marks."""
    return re.sub(r'\\[IiUu]?','',t).strip()

def other_books(src,decks):
    """Songs of the hymnals with no scans."""
    out=[]
    for book,folder in OTHER_BOOKS:
        for p in sorted(glob.glob(f'{src}/{folder}/*.json'),key=natural):
            j=json.load(open(p,encoding='utf8'))
            song=dict(id=j['id'],book=book,number=j['number'],title=clean(j['title']),author='',melody='',
                            category='' if j['category']=='Egyházak' else j['category'],pages=[],verses=[{**v,'lines':[clean(l) for l in v['lines']]} for v in j['verses']],image=False,pptx=True)
            if decks: build(song,f'{ROOT}/tools/template.pptx',f"{ROOT}/docs/pptx/{song['id']}.pptx")
            out.append(song)
    return out

def main():
    src=sys.argv[1]; decks='--decks' in sys.argv
    titles=json.load(open(f'{ROOT}/data/titles.json',encoding='utf8'))
    songs=[]
    for key,title in sorted(titles.items()):
        p=f'{src}/D-{key}.json'; j=json.load(open(p,encoding='utf8')) if os.path.exists(p) else None
        img=os.path.exists(f'{ROOT}/docs/img/D-{key}.jpg')
        melody=' · '.join(x for x in ((j or {}).get('composer'),(j or {}).get('melody')) if x)
        song=dict(id=f'D-{key}',book='D',number=int(key),title=title.strip(),author=(j or {}).get('author') or '',melody=melody,
                  category=CATEGORY_FIX.get((j or {}).get('category'),(j or {}).get('category') or ''),pages=(j or {}).get('pages') or [],
                  verses=(j or {}).get('verses') or [],image=img,pptx=bool(j))
        songs.append(song)
        if decks and j: build(song,f'{ROOT}/tools/template.pptx',f'{ROOT}/docs/pptx/D-{key}.pptx')
    songs+=other_books(src,decks)
    json.dump(songs,open(f'{ROOT}/docs/songs.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
    print(len(songs),'songs',sum(s['pptx'] for s in songs),'decks',sum(s['image'] for s in songs),'images')

main()
