#include <math.h>
#include <stdint.h>
#include <stdlib.h>
// triangles in picture space -> which one covers each dot, and where on it
void raster(const float*uv,int n,int W,int H,int32_t*id,float*ba){
 for(int t=0;t<n;t++){const float*p=uv+t*6;float x0=p[0],y0=p[1],x1=p[2],y1=p[3],x2=p[4],y2=p[5];float d=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(fabsf(d)<1e-9)continue;
  int a=(int)floorf(fminf(x0,fminf(x1,x2))-.5f),b=(int)ceilf(fmaxf(x0,fmaxf(x1,x2))-.5f),c=(int)floorf(fminf(y0,fminf(y1,y2))-.5f),e=(int)ceilf(fmaxf(y0,fmaxf(y1,y2))-.5f);if(a<0)a=0;if(c<0)c=0;if(b>=W)b=W-1;if(e>=H)e=H-1;
  for(int y=c;y<=e;y++)for(int x=a;x<=b;x++){float px=x+.5f,py=y+.5f;float w1=((px-x0)*(y2-y0)-(x2-x0)*(py-y0))/d,w2=((x1-x0)*(py-y0)-(px-x0)*(y1-y0))/d,w0=1-w1-w2;const float E=-1e-4f;if(w0<E||w1<E||w2<E)continue;int i=y*W+x;if(id[i]>=0&&id[i]!=t){/*keep the first*/continue;}id[i]=t;ba[i*2]=w1;ba[i*2+1]=w2;}}}
static inline uint32_t h3(int x,int y,int z,uint32_t s){uint32_t h=s*374761393u+(uint32_t)x*668265263u+(uint32_t)y*2246822519u+(uint32_t)z*3266489917u;h=(h^(h>>13))*1274126177u;h^=h>>16;h*=2654435761u;return h^(h>>15);}
static inline float r3(int x,int y,int z,uint32_t s){return h3(x,y,z,s)*(1.f/4294967295.f);}
static float vn(float x,float y,float z,uint32_t s){int i=(int)floorf(x),j=(int)floorf(y),k=(int)floorf(z);x-=i;y-=j;z-=k;x=x*x*x*(x*(x*6-15)+10);y=y*y*y*(y*(y*6-15)+10);z=z*z*z*(z*(z*6-15)+10);
 #define L(a,b,t) ((a)+((b)-(a))*(t))
 return L(L(L(r3(i,j,k,s),r3(i+1,j,k,s),x),L(r3(i,j+1,k,s),r3(i+1,j+1,k,s),x),y),L(L(r3(i,j,k+1,s),r3(i+1,j,k+1,s),x),L(r3(i,j+1,k+1,s),r3(i+1,j+1,k+1,s),x),y),z);}
// soft noise, 0..1
void fbm(const float*p,int n,float f,int oct,float g,uint32_t s,float*o){for(int i=0;i<n;i++){float a=1,t=0,v=0,q=f;for(int k=0;k<oct;k++){v+=a*vn(p[i*3]*q,p[i*3+1]*q,p[i*3+2]*q,s+k*17);t+=a;a*=g;q*=2.03f;}o[i]=v/t;}}
// cells: distance to the nearest and second nearest middle, and the nearest one's number
void cells(const float*p,int n,float f,uint32_t s,float*o){for(int i=0;i<n;i++){float x=p[i*3]*f,y=p[i*3+1]*f,z=p[i*3+2]*f;int a=(int)floorf(x),b=(int)floorf(y),c=(int)floorf(z);float d1=9,d2=9,id=0;for(int k=-1;k<2;k++)for(int j=-1;j<2;j++)for(int l=-1;l<2;l++){int X=a+l,Y=b+j,Z=c+k;float dx=X+r3(X,Y,Z,s)-x,dy=Y+r3(X,Y,Z,s+1)-y,dz=Z+r3(X,Y,Z,s+2)-z;float d=dx*dx+dy*dy+dz*dz;if(d<d1){d2=d1;d1=d;id=r3(X,Y,Z,s+3);}else if(d<d2)d2=d;}o[i*3]=sqrtf(d1);o[i*3+1]=sqrtf(d2);o[i*3+2]=id;}}
