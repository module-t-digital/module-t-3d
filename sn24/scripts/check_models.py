"""Check dimensional and visibility invariants of all shipped SN-24 variants."""
import json
from pathlib import Path
import struct
import numpy as np

ASSETS=Path(__file__).resolve().parents[2]/'docs/sn24/assets'

def read_glb(path):
    data=path.read_bytes()
    assert struct.unpack_from('<4sII',data)==(b'glTF',2,len(data)),path
    length,kind=struct.unpack_from('<II',data,12)
    assert kind==0x4e4f534a
    gltf=json.loads(data[20:20+length])
    start=20+length
    size,kind=struct.unpack_from('<II',data,start)
    assert kind==0x004e4942 and start+8+size==len(data)
    return gltf,data[start+8:]

def positions(gltf,binary,primitive,key='POSITION'):
    accessor=gltf['accessors'][primitive['attributes'][key]]
    view=gltf['bufferViews'][accessor['bufferView']]
    assert accessor['componentType']==5126 and accessor['type']=='VEC3'
    offset=view.get('byteOffset',0)+accessor.get('byteOffset',0)
    array=np.frombuffer(binary,dtype='<f4',count=accessor['count']*3,offset=offset).reshape(-1,3)
    assert np.isfinite(array).all()
    return array

files=list(ASSETS.glob('sn24-w*.glb'))
assert len(files)==8
for path in files:
    gltf,binary=read_glb(path)
    mats=gltf['materials'];metadata=gltf['nodes'][3]['extras']
    used={p['material'] for mesh in gltf['meshes'] for p in mesh['primitives']}
    assert used==set(range(len(mats))),'Unused materials would be lazy-loaded in model-viewer'
    assert metadata['height_status']=='user_confirmed'
    assert gltf['animations'][0]['name']=='Kapi'
    for mat in mats:
        rgba=mat['pbrMetallicRoughness']['baseColorFactor']
        assert len(rgba)==4 and all(0<=v<=1 for v in rgba),(path,mat['name'])
        name=mat['name']
        if name.startswith('opt:'):
            expected=1 if name.startswith(('opt:accessories:','opt:fan100:','opt:wcclassic:')) else 0
            assert rgba[3]==expected and mat['alphaMode']=='MASK',(path,name)
    bounds=[];base=[];door=[]
    for node in gltf['nodes']:
        if 'mesh' not in node:continue
        for primitive in gltf['meshes'][node['mesh']]['primitives']:
            p=positions(gltf,binary,primitive);n=positions(gltf,binary,primitive,'NORMAL')
            assert len(p)%3==0 and np.allclose(np.linalg.norm(n,axis=1),1,atol=1e-5)
            name=mats[primitive['material']]['name']
            if name=='Beyaz celik cerceve':base.append(p)
            if name=='cut:door:Kapi kanadi':door.append(p)
            if name!='Olcek figuru':bounds.append(p+np.array(node.get('translation',[0,0,0])))
            if name=='panel:right:core':assert np.isclose(np.ptp(p[:,0]),metadata['visual_options']['wall_mm']/1000-.001,atol=1e-6)
    p=np.concatenate(bounds);b=np.concatenate(base);d=np.concatenate(door)
    assert np.allclose(np.ptp(b,axis=0)[[0,2]],[1.43,1.43],atol=1e-6)
    assert np.isclose(p[:,1].min(),0,atol=1e-6) and np.isclose(p[:,1].max(),2.3,atol=1e-6)
    assert np.allclose(np.ptp(d,axis=0)[:2],[.70,1.85],atol=1e-6)
    assert np.max(np.abs(p[:,0]))<.75 and np.max(np.abs(p[:,2]))<.80
print('PASS: 8 GLBs (4 walls, with/without scale figure; 3 WC forms each); valid materials/normals, mutually exclusive default equipment, 143 × 143 cm chassis, 230 cm confirmed height, 70 × 185 cm door, correct wall thicknesses.')
