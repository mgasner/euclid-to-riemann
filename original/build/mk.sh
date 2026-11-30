set -e
cd /home/claude/book
pandoc meta.yaml book2.md -f markdown+raw_tex -o book.tex --standalone --top-level-division=chapter -H header.tex
sed -i 's/^\\usepackage{lmodern}//' book.tex
python3 - << 'P'
t=open('book.tex').read(); tp=open('title.tex').read()
i=t.index('\\begin{document}'); j=t.index('\\maketitle',i)
open('book.tex','w').write(t[:j]+tp+t[j+len('\\maketitle'):])
P
python3 fixwide.py
xelatex -interaction=nonstopmode book.tex > log1.txt 2>&1 || true
xelatex -interaction=nonstopmode book.tex > log2.txt 2>&1 || true
