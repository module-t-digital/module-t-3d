"""Mesh and GLB utilities for the SN-24 model.

The footprint comes from the supplied plan. The user confirmed the exterior
height as 2.30 m. Fittings, frame sections and other elevations are visual estimates
from the references, not fabrication data. No third-party model assets are used.
"""
from __future__ import annotations

import argparse
import json
import math
from pathlib import Path
import struct

import numpy as np

ROOT = Path(__file__).resolve().parents[1]


class Model:
    def __init__(self):
        self.groups = {"body": {}, "roof": {}, "door": {}}
        self.materials = []
        self.material_names = {}

    def material(self, name, color, metallic=0.0, roughness=0.5, mask=False):
        mat = {
            "name": name,
            "pbrMetallicRoughness": {
                "baseColorFactor": list(color) if len(color)==4 else [*color, 1.0],
                "metallicFactor": metallic,
                "roughnessFactor": roughness,
            },
            "doubleSided": False,
        }
        if mask:
            mat.update(alphaMode="MASK", alphaCutoff=0.5)
        self.material_names[name] = len(self.materials)
        self.materials.append(mat)
        return len(self.materials) - 1

    def triangles(self, positions, normals, material, group="body"):
        bucket = self.groups[group].setdefault(material, [[], []])
        bucket[0].extend(positions)
        bucket[1].extend(normals)

    def face(self, points, material, group="body", outward=None):
        points = np.asarray(points, dtype=float)
        normal = np.cross(points[1] - points[0], points[2] - points[0])
        length = np.linalg.norm(normal)
        if length < 1e-12:
            return
        if outward is not None and np.dot(normal, outward) < 0:
            points = points[::-1]
            normal = -normal
        normal /= length
        vertices = []
        for i in range(1, len(points) - 1):
            vertices.extend([points[0], points[i], points[i + 1]])
        self.triangles(vertices, [normal] * len(vertices), material, group)

    def box(self, size, center, material, group="body", bevel=0.0):
        h = np.asarray(size, dtype=float) * 0.5
        center = np.asarray(center, dtype=float)
        b = min(bevel, float(min(h)) * 0.45)
        # Six large faces; their chamfers meet in twelve quads and eight triangles.
        for axis in range(3):
            u, v = [i for i in range(3) if i != axis]
            for sign in [-1, 1]:
                points = []
                for su, sv in [(-1, -1), (1, -1), (1, 1), (-1, 1)]:
                    p = np.zeros(3)
                    p[axis] = sign * h[axis]
                    p[u], p[v] = su * (h[u] - b), sv * (h[v] - b)
                    points.append(p + center)
                outward = np.zeros(3)
                outward[axis] = sign
                self.face(points, material, group, outward)
        if not b:
            return
        for a, c in [(0, 1), (0, 2), (1, 2)]:
            run = next(i for i in range(3) if i not in (a, c))
            for sa in [-1, 1]:
                for sc in [-1, 1]:
                    points = []
                    for end, edge in [(-1, 0), (1, 0), (1, 1), (-1, 1)]:
                        p = np.zeros(3)
                        p[run] = end * (h[run] - b)
                        p[a] = sa * (h[a] - (b if edge else 0))
                        p[c] = sc * (h[c] - (0 if edge else b))
                        points.append(p + center)
                    normal = np.zeros(3)
                    normal[a], normal[c] = sa, sc
                    self.face(points, material, group, normal)
        for sx in [-1, 1]:
            for sy in [-1, 1]:
                for sz in [-1, 1]:
                    signs = np.asarray([sx, sy, sz])
                    points = []
                    for a in range(3):
                        p = h - b
                        p[a] = h[a]
                        points.append(p * signs + center)
                    self.face(points, material, group, signs)

    def lathe(self, profile, center, material, group="body", segments=56):
        """Revolve (height, x-radius, z-radius) rings, with smooth normals."""
        rings = np.asarray(profile, dtype=float)
        center = np.asarray(center, dtype=float)
        vertices, normals = [], []
        all_points, all_normals = [], []
        for j, (y, rx, rz) in enumerate(rings):
            before = rings[max(0, j - 1)]
            after = rings[min(len(rings) - 1, j + 1)]
            dy, dxr, dzr = after - before
            ring_points, ring_normals = [], []
            for k in range(segments):
                a = 2 * math.pi * k / segments
                ca, sa = math.cos(a), math.sin(a)
                ring_points.append(center + [rx * ca, y, rz * sa])
                tangent = np.array([-rx * sa, 0, rz * ca])
                vertical = np.array([dxr * ca, dy, dzr * sa])
                normal = np.cross(vertical, tangent)
                normal /= max(np.linalg.norm(normal), 1e-9)
                ring_normals.append(normal)
            all_points.append(ring_points)
            all_normals.append(ring_normals)
        for j in range(len(rings) - 1):
            for k in range(segments):
                n = (k + 1) % segments
                for inds in [((j, k), (j + 1, n), (j, n)),
                             ((j, k), (j + 1, k), (j + 1, n))]:
                    ps = [all_points[i][t] for i, t in inds]
                    ns = [all_normals[i][t] for i, t in inds]
                    if np.dot(np.cross(ps[1] - ps[0], ps[2] - ps[0]), np.sum(ns, axis=0)) < 0:
                        ps, ns = ps[::-1], ns[::-1]
                    vertices.extend(ps)
                    normals.extend(ns)
        self.triangles(vertices, normals, material, group)

    def cylinder(self, radius, length, center, material, group="body", axis=1, segments=24):
        center = np.asarray(center)
        coords = [i for i in range(3) if i != axis]
        positions, normals = [], []
        def point(angle, height):
            p = np.zeros(3)
            p[coords[0]], p[coords[1]], p[axis] = radius * math.cos(angle), radius * math.sin(angle), height
            return p + center
        for k in range(segments):
            a, b = 2 * math.pi * k / segments, 2 * math.pi * (k + 1) / segments
            n0, n1 = np.zeros(3), np.zeros(3)
            n0[coords[0]], n0[coords[1]] = math.cos(a), math.sin(a)
            n1[coords[0]], n1[coords[1]] = math.cos(b), math.sin(b)
            for ps, ns in [([point(a, -length/2), point(a, length/2), point(b, length/2)], [n0, n0, n1]),
                           ([point(a, -length/2), point(b, length/2), point(b, -length/2)], [n0, n1, n1])]:
                if np.dot(np.cross(ps[1]-ps[0], ps[2]-ps[0]), np.sum(ns, axis=0)) < 0:
                    ps, ns = ps[::-1], ns[::-1]
                positions.extend(ps)
                normals.extend(ns)
            for sign in [-1, 1]:
                c = center.astype(float).copy()
                c[axis] += sign * length / 2
                out = np.zeros(3)
                out[axis] = sign
                self.face([c, point(a, sign*length/2), point(b, sign*length/2)], material, group, out)
        self.triangles(positions, normals, material, group)

    def tube(self, start, end, radius, material, segments=20):
        start,end=np.asarray(start,dtype=float),np.asarray(end,dtype=float)
        direction=end-start
        direction/=np.linalg.norm(direction)
        helper=np.array([0.,1.,0.]) if abs(direction[1])<.9 else np.array([1.,0.,0.])
        u=np.cross(direction,helper);u/=np.linalg.norm(u)
        v=np.cross(direction,u)
        positions,normals=[],[]
        for k in range(segments):
            a,b=2*math.pi*k/segments,2*math.pi*(k+1)/segments
            n0=u*math.cos(a)+v*math.sin(a)
            n1=u*math.cos(b)+v*math.sin(b)
            p0,p1=start+radius*n0,start+radius*n1
            q0,q1=end+radius*n0,end+radius*n1
            for ps,ns in [([p0,q0,q1],[n0,n0,n1]),([p0,q1,p1],[n0,n1,n1])]:
                if np.dot(np.cross(ps[1]-ps[0],ps[2]-ps[0]),np.sum(ns,axis=0))<0:
                    ps,ns=ps[::-1],ns[::-1]
                positions.extend(ps);normals.extend(ns)
            self.face([start,p0,p1],material,outward=-direction)
            self.face([end,q0,q1],material,outward=direction)
        self.triangles(positions,normals,material)

    def save(self, path, height):
        # model-viewer lazily loads unused materials; omit them so the public
        # material API only exposes materials present in the loaded scene.
        used=sorted({key for buckets in self.groups.values() for key in buckets})
        remap={old:new for new,old in enumerate(used)}
        self.materials=[self.materials[index] for index in used]
        self.material_names={material['name']:index for index,material in enumerate(self.materials)}
        self.groups={group:{remap[key]:bucket for key,bucket in buckets.items()} for group,buckets in self.groups.items()}
        binary = bytearray()
        views, accessors, meshes, nodes = [], [], [], []
        def accessor(array, component=5126, kind="VEC3", target=None):
            nonlocal binary
            while len(binary) % 4:
                binary.append(0)
            array = np.asarray(array, dtype="<f4" if component == 5126 else "<u4")
            offset = len(binary)
            binary.extend(array.tobytes())
            views.append({"buffer": 0, "byteOffset": offset, "byteLength": array.nbytes})
            if target:
                views[-1]["target"] = target
            count = len(array)
            item = {"bufferView": len(views)-1, "componentType": component, "count": count, "type": kind}
            if component == 5126:
                mins, maxs = array.min(axis=0), array.max(axis=0)
                item["min"] = np.atleast_1d(mins).tolist()
                item["max"] = np.atleast_1d(maxs).tolist()
            accessors.append(item)
            return len(accessors) - 1

        for group, buckets in self.groups.items():
            primitives = []
            for material, (positions, normals) in buckets.items():
                primitive = {
                    "attributes": {"POSITION": accessor(positions, target=34962),
                                   "NORMAL": accessor(normals, target=34962)},
                    "material": material,
                }
                primitives.append(primitive)
            meshes.append({"name": group, "primitives": primitives})
            node = {"name": group, "mesh": len(meshes)-1}
            if group == "door":
                node["translation"] = [-0.35, 0.18, 0.687]
            nodes.append(node)

        time = accessor(np.array([0.0, 1.0]), kind="SCALAR")
        angle = -math.radians(100)
        rotations = accessor([[0,0,0,1], [0, math.sin(angle/2), 0, math.cos(angle/2)]], kind="VEC4")
        animation = {
            "name": "Kapi",
            "samplers": [{"input": time, "output": rotations, "interpolation": "LINEAR"}],
            "channels": [{"sampler": 0, "target": {"node": 2, "path": "rotation"}}],
        }
        nodes.append({"name": "SN-24", "children": [0,1,2], "extras": {
            "width_m": 1.43, "depth_m": 1.43, "height_m": height,
            "height_status": getattr(self,"height_status","custom_value"),
            "plan_reference": "SN-24 / 143 x 143 cm / 2.05 m2",
            "visual_detail_status": "simplified_reference_based_prototype",
            "visual_options": getattr(self,"visual_options",{}),
        }})
        document = {
            "asset": {"version": "2.0", "generator": "Module-T SN-24 parametric prototype"},
            "scene": 0, "scenes": [{"nodes": [3]}], "nodes": nodes,
            "meshes": meshes, "materials": self.materials,
            "animations": [animation], "accessors": accessors, "bufferViews": views,
            "buffers": [{"byteLength": len(binary)}],
        }
        encoded = json.dumps(document, separators=(",", ":"), ensure_ascii=True).encode()
        encoded += b" " * ((-len(encoded)) % 4)
        binary += b"\0" * ((-len(binary)) % 4)
        length = 12 + 8 + len(encoded) + 8 + len(binary)
        path.parent.mkdir(parents=True, exist_ok=True)
        with path.open("wb") as f:
            f.write(struct.pack("<4sII", b"glTF", 2, length))
            f.write(struct.pack("<I4s", len(encoded), b"JSON"))
            f.write(encoded)
            f.write(struct.pack("<I4s", len(binary), b"BIN\0"))
            f.write(binary)
        return {"file": str(path), "bytes": length,
                "triangles": sum(len(p[0])//3 for g in self.groups.values() for p in g.values()),
                "height_m": height}

