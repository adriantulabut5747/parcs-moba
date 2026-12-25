#include <stdint.h>
#include <string.h>
// lay cut-outs on a board of small squares, longest first, each at the first free place from the top. board W*W; piece masks one after another
static int hit(const uint8_t*B,int W,const uint8_t*m,int w,int h,int x,int y,const int*r0,const int*r1){for(int j=0;j<h;j++){const uint8_t*b=B+(y+j)*W+x,*p=m+j*w;for(int i=r0[j];i<=r1[j];i++)if(p[i]&&b[i])return 1;}return 0;}
int fit(int n,const int32_t*wh,const int64_t*off,const uint8_t*ms,int W,int32_t*out){
 static uint8_t B[1024*1024];static int r0[2][1024],r1[2][1024];memset(B,0,W*W);
 for(int k=0;k<n;k++){int best=1<<30,bx=0,by=0,br=-1;
  for(int r=0;r<2;r++){int w=wh[k*4+r*2],h=wh[k*4+r*2+1];const uint8_t*m=ms+off[k*2+r];if(w>W||h>W)continue;for(int j=0;j<h;j++){int a=0,b=w-1;while(a<w&&!m[j*w+a])a++;while(b>a&&!m[j*w+b])b--;r0[r][j]=a;r1[r][j]=a<w?b:-1;}
   int done=0;for(int y=0;y+h<=W&&!done;y++){if(y+h/2>=best)break;for(int x=0;x+w<=W;x++)if(!hit(B,W,m,w,h,x,y,r0[r],r1[r])){best=y+h/2;bx=x;by=y;br=r;done=1;break;}}}
  if(br<0)return 0;int w=wh[k*4+br*2],h=wh[k*4+br*2+1];const uint8_t*m=ms+off[k*2+br];for(int j=0;j<h;j++)for(int i=0;i<w;i++)if(m[j*w+i])B[(by+j)*W+bx+i]=1;out[k*3]=bx;out[k*3+1]=by;out[k*3+2]=br;}
 return 1;}
