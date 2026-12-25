// Exhaustive flat-string upper-bound proof for +,-,*,/,^ with decimal blocks.
// For each published orderly Friedman candidate, all 6^g gap fillings are
// checked in exact modular arithmetic. Actual solutions must pass.
// Prime > every literal ensures a nonzero tower never vanishes modulo P.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;
using I=uint64_t;
static const I P=1000000007;
I modpow(I a,I e,I m){if(m==1)return 0;I x=1%m;a%=m;while(e){if(e&1)x=x*a%m;a=a*a%m;e>>=1;}return x;}
unordered_map<I,I> phis, inverses;
I phi(I m){auto it=phis.find(m);if(it!=phis.end())return it->second;I n=m,k=m;for(I p=2;p*p<=n;p+=(p==2?1:2)){if(n%p==0){while(n%p==0)n/=p;k=k/p*(p-1);}}if(n>1)k=k/n*(n-1);return phis[m]=k;}
I inv(I x){assert(x);auto it=inverses.find(x);if(it!=inverses.end())return it->second;return inverses[x]=modpow(x,P-2,P);}
struct T{bool good;bool zero;I v;};
unordered_map<string,T> towers;
I capPow(const vector<I>&a,int i,int j,I lim){
 if(i==j)return min(a[i],lim);
 if(lim==0)return 0;
 if(a[i]==0)return 0; // caller checks 0^0
 if(a[i]==1)return 1;
 I k=0,v=1;while(v<lim){v=(v>(lim-1)/a[i]?lim:v*a[i]);k++;}
 I exp=capPow(a,i+1,j,k);
 if(exp==k)return lim;
 v=1;for(I z=0;z<exp;z++)v*=a[i];
 return min(v,lim);
}
I towerMod(const vector<I>&a,int i,int j,I m){
 if(m==1)return 0;
 if(i==j)return a[i]%m;
 I f=phi(m),e=towerMod(a,i+1,j,f);
 if(capPow(a,i+1,j,f)==f)e+=f;
 return modpow(a[i],e,m);
}
T tower(const vector<I>&a,int i,int j){
 string key;
 for(int k=i;k<=j;k++)key+=to_string(a[k])+",";
 if(auto it=towers.find(key);it!=towers.end())return it->second;
 bool zero=a[j]==0;
 for(int k=j-1;k>=i;k--){if(a[k]==0&&zero)return towers[key]={false,false,0};zero=a[k]==0&&!zero;}
 return towers[key]={true,zero,towerMod(a,i,j,P)};
}
int main(){
 int n,rolls=0;I tested=0;int hits=0;
 const string symbols="~+-*/^";
 while(cin>>n){
  string s=to_string(n);int k=s.size(),total=1;for(int i=1;i<k;i++)total*=6;
  bool found=false;
  for(int mask=1;mask<total;mask++){
   int u=mask,start=0;vector<I>a;vector<int>op;bool good=true;string w;
   for(int i=0;i<k-1;i++){int x=u%6;u/=6;w+=s[i];if(x){if(i>start&&s[start]=='0'){good=false;break;}a.push_back(stoul(s.substr(start,i-start+1)));op.push_back(x);start=i+1;w+=symbols[x];}}
   if(!good||(k-1>start&&s[start]=='0'))continue;
   a.push_back(stoul(s.substr(start)));w+=s.back();tested++;
   I sum=0,term=0;int sign=1,prev=1;
   for(int i=0;i<(int)a.size();){
    int j=i;while(j<(int)op.size()&&op[j]==5)j++;
    T t=tower(a,i,j);
    if(!t.good||(prev==4&&t.zero)){good=false;break;}
    if(prev==1||prev==2){sum=(sum+(sign==1?term:(P-term)%P))%P;term=t.v;sign=prev==1?1:-1;}
    else if(prev==3)term=term*t.v%P;
    else if(prev==4)term=term*inv(t.v)%P;
    else assert(false);
    if(j==(int)op.size())break;
    prev=op[j];i=j+1;
   }
   if(good&&(sum+(sign==1?term:(P-term)%P))%P==I(n)){cout<<n<<"\t"<<w<<"\n";found=true;}
  }
  if(found)hits++;rolls++;
 }
 cerr<<"tested "<<tested<<" valid-literal operator fillings on "<<rolls<<" candidates; modular hit rolls "<<hits<<"\n";
}
