import re, sys
GREEK={'α':r'\alpha','β':r'\beta','γ':r'\gamma','δ':r'\delta','ε':r'\varepsilon','ζ':r'\zeta','η':r'\eta','θ':r'\theta','ϑ':r'\vartheta',
'ι':r'\iota','κ':r'\kappa','λ':r'\lambda','μ':r'\mu','ν':r'\nu','ξ':r'\xi','π':r'\pi','ρ':r'\rho','σ':r'\sigma','τ':r'\tau','υ':r'\upsilon',
'φ':r'\varphi','ϕ':r'\phi','χ':r'\chi','ψ':r'\psi','ω':r'\omega','Γ':r'\Gamma','Δ':r'\Delta','Θ':r'\Theta','Λ':r'\Lambda','Ξ':r'\Xi',
'Π':r'\Pi','Σ':r'\sum','Φ':r'\Phi','Ψ':r'\Psi','Ω':r'\Omega'}
FUNCS={'log':r'\log','li':r'\operatorname{li}','Li':r'\operatorname{Li}','exp':r'\exp','sin':r'\sin','cos':r'\cos','tan':r'\tan','cot':r'\cot',
'sinh':r'\sinh','cosh':r'\cosh','arg':r'\arg','Log':r'\operatorname{Log}','Re':r'\operatorname{Re}','Im':r'\operatorname{Im}',
'Res':r'\operatorname{Res}','gcd':r'\gcd','lcm':r'\operatorname{lcm}','mod':r'\mathbin{\mathrm{mod}}','max':r'\max','min':r'\min','sup':r'\sup',
'inf':r'\inf','lim':r'\lim','limsup':r'\limsup','diam':r'\operatorname{diam}','arctan':r'\arctan'}
OPS={'=':'=','<':'<','>':'>','≤':r'\le ','≥':r'\ge ','≠':r'\ne ','≈':r'\approx ','~':r'\sim ','∼':r'\sim ','+':'+','−':'-',
'×':r'\times ','·':r'\cdot ','/':'/','|':'|','∣':r'\mid ','∈':r'\in ','∉':r'\notin ','⊆':r'\subseteq ','⊂':r'\subset ',
'⊃':r'\supset ','∪':r'\cup ','∩':r'\cap ','→':r'\to ','↦':r'\mapsto ','⇒':r'\Rightarrow ','⇔':r'\Leftrightarrow ',
'∞':r'\infty ','∏':r'\prod ','⌊':r'\lfloor ','⌋':r'\rfloor ','±':r'\pm ','≡':r'\equiv ','∘':r'\circ ','′':"'",
'(':'(',')':')','[':'[',']':']','∂':r'\partial ','#':r'\#','!':'!','%':r'\%','…':r'\ldots ','√':'SQRT','∑':r'\sum ','∫':r'\int '}
STOP=set('an in is of to be by as at if it or on no so we up do go me my us am he the and for are but not you all any can had her was one our out day get has him his how man new now old see two way who boy did its let put say she too use per via etc vs yes off end set lie log'.split())
RELS=set('=<>≤≥≠≈~∼∈⊆⊂→↦≡')|{'\\~'}
tokre=re.compile(r"""(?P<ens>\\ensuremath\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\})|(?P<cmd>\\symstar\{\})|(?P<esc>\\[\[\]\*\\|_#{}~])|(?P<num>\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)|(?P<word>[A-Za-zÀ-ÖØ-öø-ÿĀ-ſ]+)|(?P<greek>[α-ωΑ-Ωϑϕ])|(?P<sp>[ \t]+)|(?P<other>.)""",re.S)
def tokenize(s):
    return [(m.lastgroup,m.group(0)) for m in tokre.finditer(s)]
def nonsp(toks,i,step):
    j=i+step
    while 0<=j<len(toks) and toks[j][0]=='sp': j+=step
    return toks[j] if 0<=j<len(toks) else (None,'')
OPCH=(set(OPS)-{')',']'})|set('*,\\')
def classify(toks):
    cls=[]
    for i,(k,v) in enumerate(toks):
        c='text'
        if k=='ens': c='atom'
        elif k=='esc':
            c='op'
        elif k=='num': c='num'
        elif k=='greek': c='atom'
        elif k=='word':
            if v in FUNCS:
                nk,nv=nonsp(toks,i,1)
                c='func'
            elif len(v)==1 and v.isascii():
                c='atom'
                pk,pv=nonsp(toks,i,-1); nk,nv=nonsp(toks,i,1)
                nxt=toks[i+1][1] if i+1<len(toks) else ''
                prv=toks[i-1][1] if i>0 else ''
                # initials / abbreviations
                if v.isupper() and nxt=='.' and i+2<len(toks) and toks[i+2][0]=='sp' and i+3<len(toks) and toks[i+3][0]=='word' and toks[i+3][1][:1].isupper(): c='text'
                if nxt=='.' and i+2<len(toks) and toks[i+2][0]=='word' and len(toks[i+2][1])==1: c='text'
                if v.isupper() and nxt=='.' and i+2<len(toks) and toks[i+2][0]=='num': c='text'
                if nxt in ("'",'’') and i+2<len(toks) and toks[i+2][0]=='word': c='text'
                if prv in ("'",'’'): c='text'
                if v in ('a','A','I'):
                    near=(nv[:1] in OPCH) or (pv[-1:] in OPCH and pv not in (',',)) or (toks[i+1][0]=='ens' if i+1<len(toks) else False)
                    if nv=='(' and toks[i+1][1]=='(': near=True
                    if not near: c='text'
                if v=='s' and toks[i-1][0]=='num' if i>0 else False: c='text'
            elif len(v)==2 and v.islower() and v.isascii() and v not in STOP:
                pk,pv=nonsp(toks,i,-1); nk,nv=nonsp(toks,i,1)
                ctx=lambda kv: kv[0] in ('num','greek','ens') or (kv[0]=='other' and kv[1] in OPS) or kv[0]=='esc'
                c='atom' if (ctx((pk,pv)) or ctx((nk,nv))) else 'text'
            else: c='text'
        elif k=='other':
            if v in OPS and v not in ('#',) : c='op'
            elif v=='#' : c='op'
            elif v==',': c='comma'
            else: c='text'
        elif k=='sp': c='sp'
        cls.append(c)
    return cls
def render(toks):
    out=[]; i=0
    while i<len(toks):
        k,v=toks[i]
        if k=='ens': out.append(v[len('\\ensuremath{'):-1]+' ')
        elif k=='greek': out.append(GREEK[v]+' ')
        elif k=='num': out.append(v.replace(',','{,}'))
        elif k=='word': out.append(FUNCS[v]+' ' if v in FUNCS else v)
        elif k=='esc': out.append({'\\[':'[','\\]':']','\\*':r'\ast ','\\\\':r'\setminus ','\\|':'|','\\~':r'\sim ','\\{':r'\{','\\}':r'\}','\\_':'_','\\#':r'\#'}[v])
        elif k=='sp': out.append(' ')
        elif k=='other':
            if v==',': out.append(',')
            elif v=='√':
                # sqrt of next token or parenthesized group
                j=i+1
                if j<len(toks) and toks[j][1]=='(':
                    d=0; k2=j
                    while k2<len(toks):
                        if toks[k2][1]=='(': d+=1
                        if toks[k2][1]==')':
                            d-=1
                            if d==0: break
                        k2+=1
                    out.append(r'\sqrt{'+render(toks[j+1:k2])+'}'); i=k2+1; continue
                elif j<len(toks):
                    out.append(r'\sqrt{'+render([toks[j]])+'}'); i=j+1; continue
            else: out.append(OPS.get(v,v))
        i+=1
    r=''.join(out)
    r=re.sub(r'\(\\mathbin\{\\mathrm\{mod\}\}\s*([^()]+?)\)',lambda m:'\\pmod{'+m.group(1).strip()+'}',r)
    return r
def process(s):
    toks=tokenize(s); cls=classify(toks)
    res=[]; i=0; n=len(toks)
    while i<n:
        if cls[i] in ('atom','num','op','func'):
            j=i; depth=0; last=i
            while j<n:
                c=cls[j]; v=toks[j][1]
                if c in ('atom','num','op','func'):
                    if v=='(' or v=='\\[' or v=='[': depth+=1
                    if v==')' or v=='\\]' or v==']': depth-=1
                    last=j; j+=1
                elif c=='sp' and j+1<n and cls[j+1] in ('atom','num','op','func'): j+=1
                elif c=='comma' and depth>0 and j+1<n and cls[j+1] in ('atom','num','op','func','sp'): j+=1
                else: break
            span=toks[i:last+1]; scls=cls[i:last+1]
            # trim unmatched brackets at ends
            changed=True
            while changed and span:
                changed=False
                d=0; mind=0
                for k,v in span:
                    if v in ('(','[','\\['): d+=1
                    if v in (')',']','\\]'): d-=1; mind=min(mind,d)
                if span[-1][1] in (')',']','\\]') and d<0:
                    span=span[:-1]; scls=scls[:-1]; changed=True; continue
                if span[0][1] in ('(','[','\\[') and d>0:
                    res.append(span[0][1]); span=span[1:]; scls=scls[1:]; i+=1; changed=True; continue
                if span and span[-1][0]=='sp': span=span[:-1]; scls=scls[:-1]; changed=True; continue
                if span and span[-1][1] in ('(','[','\\['): span=span[:-1]; scls=scls[:-1]; changed=True; continue
            ok = any(c in ('atom','func') for c in scls) or any(v in RELS for k,v in span) or any(k=='ens' for k,v in span)
            # pure ops spans like '(' or '/' alone: leave
            if span and ok and not all(c=='op' for c in scls):
                res.append('$'+render(span).strip()+'$')
            else:
                res.append(''.join(v for k,v in span))
            consumed=sum(1 for _ in span)
            # append any trimmed tail tokens back as text
            tail=toks[i+consumed:last+1]
            res.append(''.join(v for k,v in tail))
            i=last+1
        else:
            res.append(toks[i][1]); i+=1
    return ''.join(res)
def process_line(line):
    if line.startswith('|'):
        cells=re.split(r'(?<!\\)\|',line)
        return '|'.join(process(c) if c.strip() and not re.fullmatch(r'\s*:?-+:?\s*',c) else c for c in cells)
    m=re.match(r'^(\s*(?:[-*+]|\d+\.)\s+)(.*)$',line)
    if m: return m.group(1)+process(m.group(2))
    if line.startswith('#'):
        h=re.match(r'^(#+\s+)(.*)$',line); return h.group(1)+process(h.group(2)) if h else line
    return process(line)
def mathify(text):
    out=[]; inmath=False; inraw=False
    for line in text.split('\n'):
        st=line.strip()
        if st=='$$': inmath=not inmath; out.append(line); continue
        if st.startswith('```'): inraw=not inraw; out.append(line); continue
        if inmath or inraw or not st: out.append(line); continue
        if st.startswith('!['):
            m=re.match(r'^(!\[)(.*?)(\]\(.*)$',line)
            out.append(m.group(1)+process(m.group(2))+m.group(3) if m else line); continue
        # protect links
        links=[]
        def keep(m): links.append(m.group(0)); return f'\x00{len(links)-1}\x00'
        line2=re.sub(r'\]\([^)]*\)|https?://\S+',keep,line)
        line2=process_line(line2)
        line2=re.sub(r'\x00(\d+)\x00',lambda m:links[int(m.group(1))],line2)
        out.append(line2)
    return '\n'.join(out)
if __name__=='__main__':
    t=open(sys.argv[1],encoding='utf8').read()
    open(sys.argv[2],'w',encoding='utf8').write(mathify(t))
