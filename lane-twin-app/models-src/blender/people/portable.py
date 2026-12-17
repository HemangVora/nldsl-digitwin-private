"""Small mathutils subset for the CPU export on machines without a Metal device."""
import numpy as np
from math import sin, cos

class Vector(np.ndarray):
    def __new__(cls,xyz):
        return np.array(xyz,dtype=float).view(cls)
    x=property(lambda v:v[0])
    y=property(lambda v:v[1])
    z=property(lambda v:v[2])
    length=property(lambda v:np.linalg.norm(v))
    length_squared=property(lambda v:v.dot(v))
    def normalized(v):
        return v/v.length
    def rotation_difference(v,target):
        a,b=v.normalized(),target.normalized()
        return Quaternion(np.r_[np.cross(a,b),1+a.dot(b)])

class Quaternion:
    def __init__(self,v=(0,0,0,1),angle=None):
        if angle is not None: v=np.r_[np.array(v)*sin(angle/2),cos(angle/2)]
        self.v=Vector(v[:3])/np.linalg.norm(v)
        self.w=v[3]/np.linalg.norm(v)
    def inverted(self):
        return Quaternion(np.r_[-self.v,self.w])
    def __matmul__(self,q):
        v,w=self.v,self.w
        if isinstance(q,Vector):
            return Vector(q+2*np.cross(v,np.cross(v,q)+w*q))
        return Quaternion(np.r_[w*q.v+q.w*v+np.cross(v,q.v),w*q.w-v.dot(q.v)])
