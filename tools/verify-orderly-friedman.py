#!/usr/bin/env python3
"""Verify every stored orderly Friedman witness exactly, and optionally a modular audit.
Usage: python tools/verify-orderly-friedman.py [flat-modular.tsv]
The published full list is the completeness authority for the general variant.
For the literal insertion subset, C++ exhaustive modular filtering is an upper
bound, and exact arithmetic verification of its survivors is a lower bound.
"""
import ast
import csv
import json
import re
import sys
from collections import Counter
from fractions import Fraction
from pathlib import Path
from math import isqrt
ROOT = Path(__file__).resolve().parent.parent
OP={ast.Add:'+',ast.Sub:'-',ast.Mult:'*',ast.Div:'/',ast.Pow:'^'}

def root(n,q):
    if n in (0,1) or q==1:return n
    if q>=n.bit_length():return None
    if q==2:
        r=isqrt(n);return r if r*r==n else None
    low,high=1,1<<((n.bit_length()+q-1)//q)
    while low<=high:
        r=(low+high)//2;v=r**q
        if v==n:return r
        if v<n:low=r+1
        else:high=r-1
    return None

def power(a,b):
    p,q=b.numerator,b.denominator
    if not a:
        assert p>0,'undefined zero power'
        return Fraction(0)
    if not p:return Fraction(1)
    neg=a<0
    assert not(neg and q%2==0),'non-real power'
    an,ad=root(abs(a.numerator),q),root(a.denominator,q)
    assert an is not None and ad is not None,'nonrational power'
    if p<0:an,ad=ad,an
    p=abs(p)
    # Witness safety guard, not a mathematical badge/search restriction.
    assert (max(an,ad)<=1 or p*max(an.bit_length(),ad.bit_length())<=4096),'oversized stored witness'
    return Fraction((-1 if neg and p%2 else 1)*an**p,ad**p)

def verify(n,w,flat=False):
    assert re.fullmatch(r'[0-9+*/^()\-]+',w),(n,w)
    assert not re.search(r'(?<!\d)0\d+',w),(n,'leading-zero block',w)
    assert ''.join(re.findall(r'\d',w))==str(n),(n,'digit order',w)
    assert any(c in w for c in '+-*/^'),(n,'trivial expression')
    tree=ast.parse(w.replace('^','**'),mode='eval').body
    if flat:assert '(' not in w and ')' not in w and not any(isinstance(t,ast.UnaryOp) for t in ast.walk(tree)),(n,'not flat',w)
    def ev(t):
        if isinstance(t,ast.Constant):
            assert type(t.value) is int
            return Fraction(t.value)
        if isinstance(t,ast.UnaryOp):
            assert isinstance(t.op,ast.USub);return -ev(t.operand)
        assert isinstance(t,ast.BinOp)
        a,b=ev(t.left),ev(t.right);op=OP[type(t.op)]
        if op=='^':return power(a,b)
        if op=='+':return a+b
        if op=='-':return a-b
        if op=='*':return a*b
        if op=='/':return a/b
        raise AssertionError(t)
    assert ev(tree)==n,(n,w,ev(tree))

def dominant_power(w):
    """Largest actual nontrivial integer power for a verified flat expression."""
    tree=ast.parse(w.replace('^','**'),mode='eval');values=[]
    def tower(t):
        if isinstance(t,ast.Constant):return t.value
        assert isinstance(t,ast.BinOp) and isinstance(t.op,ast.Pow)
        a,b=tower(t.left),tower(t.right)
        z=power(Fraction(a),Fraction(b))
        assert z.denominator==1
        if a>1 and b>1:values.append(z.numerator)
        return z.numerator
    for t in ast.walk(tree):
        if isinstance(t,ast.BinOp) and isinstance(t.op,ast.Pow):tower(t)
    return max(values,default=0)

def main():
    meta=json.loads((ROOT/'docs/orderly-friedman-numbers.json').read_text())
    nums=meta['numbers'];assert nums==sorted(set(nums)) and len(nums)==648
    assert Counter(map(lambda n:len(str(n)),nums))=={3:3,4:11,5:93,6:541}
    rows=list(csv.DictReader((ROOT/'docs/orderly-friedman-witnesses.tsv').open(),delimiter='\t'))
    assert [int(r['number']) for r in rows]==nums
    flat=set()
    for r in rows:
        n=int(r['number']);verify(n,r['witness'])
        if r['flat_witness']:verify(n,r['flat_witness'],True);flat.add(n)
    assert len(flat)==91 and Counter(map(lambda n:len(str(n)),flat))=={3:1,4:2,5:33,6:55}
    print('All 648 orderly witnesses and 91 pure-insertion witnesses verified exactly.')
    if len(sys.argv)>1:
        matches=set();count=0;readings={}
        for line in Path(sys.argv[1]).read_text().splitlines():
            n,w=line.split('\t');n=int(n);verify(n,w,True);matches.add(n);count+=1;readings.setdefault(n,[]).append((dominant_power(w),w))
        assert count==177 and matches==flat,(count,len(matches))
        print('All 177 modular survivor expressions verified; 91-roll upper/lower bounds agree.')
        unique={n:ws for n,ws in readings.items() if len({p for p,_ in ws})>1}
        assert len(unique)==1
        html=(ROOT/'index.html').read_text()
        table_match=re.search(r"const ALTER_EGO_EXPRESSION_WITNESSES=\{'(\d+)':\[(.*?)\]\};",html)
        if table_match:
            n=int(table_match.group(1));published=ast.literal_eval('['+table_match.group(2)+']')
            assert set(unique)=={n} and {w for _,w in unique[n]}==set(published)
        print('Exactly one flat roll has two different largest nontrivial integer power values.')
if __name__=='__main__':main()
