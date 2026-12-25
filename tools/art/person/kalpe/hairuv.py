import numpy as np
def hairuv(D,h):
    """the lock's place on its painted cell, on the sheet"""
    x,y,_,_,ro=D['hairc'][h['strip']]; u,v=h['uv'][...,0]*166+1,h['uv'][...,1]*757+1.5
    return np.stack([x+5+v,y+5+u] if ro else [x+5+u,y+5+v],-1)/2048
