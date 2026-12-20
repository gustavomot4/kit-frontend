# Estúdio de foto de produto no Blender, sem interface. Monta fundo infinito, luz de softbox,
# câmera que enquadra sozinha e renderiza com Cycles e o removedor de ruído do próprio Blender.
# Uso (testado no Blender 5.3.1):
#   blender --background --factory-startup --python-exit-code 1 --python blender-cena.py -- --saida renders/frascos.png
#     [--largura 1600 --altura 1000 --amostras 128 --fundo f3d6d6 --cores 7d1a3a,e86a8e,f1c4b8
#      --fonte fontes/marca.ttf --texto "Marca" --blend cena.blend --angulo 9 --margem 1.3 --tamanhos 1200,800]
# Troque o bloco PRODUTO pelo objeto do produto. Receita e regras: references/recursos/graficos.md, "Nível 3".
import argparse, bpy, math, sys, os, re
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
parser = argparse.ArgumentParser(prog='blender-cena.py', allow_abbrev=False)
parser.add_argument('--saida', default='render.png')
parser.add_argument('--blend')
parser.add_argument('--largura', type=int, default=1600)
parser.add_argument('--altura', type=int, default=1000)
parser.add_argument('--amostras', type=int, default=128)
parser.add_argument('--tamanhos', default='', help='Larguras opcionais de WebP, separadas por vírgula')
parser.add_argument('--fundo', default='f3d6d6')
parser.add_argument('--cores', default='7d1a3a,e86a8e,f1c4b8,9b1d47')
parser.add_argument('--fonte')
parser.add_argument('--texto', default='')
parser.add_argument('--margem', type=float, default=1.3)
parser.add_argument('--angulo', type=float, default=9)
parser.add_argument('--luz', type=float, default=1100)
parser.add_argument('--cor', default='Khronos PBR Neutral')
op = parser.parse_args(argv)
SAIDA = os.path.abspath(op.saida)
W, H, AMOSTRAS = op.largura, op.altura, op.amostras
FUNDO, CORES, FONTE, TEXTO = op.fundo, op.cores.split(','), op.fonte, op.texto
if not SAIDA.lower().endswith('.png') or (op.blend and not op.blend.lower().endswith('.blend')):
    parser.error('Use --saida arquivo.png e, se quiser, --blend arquivo.blend.')
if min(W, H, AMOSTRAS) < 1 or op.margem <= 0:
    parser.error('Dimensões, amostras e margem precisam ser positivas.')
if op.tamanhos and not re.fullmatch(r'[1-9]\d*(,[1-9]\d*)*', op.tamanhos):
    parser.error('Use larguras inteiras positivas, como --tamanhos 1200,800.')
if len(CORES) < 3 or not all(re.fullmatch('#?[0-9a-fA-F]{6}', c) for c in [FUNDO, *CORES]):
    parser.error('Use fundo e pelo menos três cores no formato hexadecimal de seis dígitos.')
if FONTE and not os.path.isfile(FONTE):
    parser.error('Não achei a fonte ' + FONTE)

def linear(hexa):
    h = hexa.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1.0,)

bpy.ops.wm.read_factory_settings(use_empty=True)
cena = bpy.context.scene

def material(nome, cor='ffffff', rugosidade=0.5, metal=0.0, transmissao=0.0, ior=1.45, verniz=0.0):
    m = bpy.data.materials.new(nome)
    if m.node_tree is None: m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    entrada = lambda k, v: k in b.inputs and setattr(b.inputs[k], 'default_value', v)
    entrada('Base Color', linear(cor)); entrada('Roughness', rugosidade); entrada('Metallic', metal)
    entrada('Transmission Weight', transmissao); entrada('IOR', ior); entrada('Coat Weight', verniz); entrada('Coat Roughness', 0.03)
    return m

def objeto(o, mat, pai=None, suave=True):
    o.data.materials.append(mat)
    if suave:
        for p in o.data.polygons: p.use_smooth = True
    if pai: o.parent = pai
    return o

def chanfro(o, largura, segmentos=10):
    md = o.modifiers.new('chanfro', 'BEVEL'); md.width = largura; md.segments = segmentos; md.limit_method = 'NONE'; md.harden_normals = True
    return o

def ativo():
    return bpy.context.active_object

# Fundo infinito: chão que sobe em curva até virar parede
perfil, R = [], 3.2
for i in range(20): perfil.append((-9 + i * 0.5, 0.0))
for i in range(25):
    t = i / 24 * math.pi / 2; perfil.append((1 + R * math.sin(t), R - R * math.cos(t)))
for i in range(25): perfil.append((1 + R, R + 0.5 + i * 0.5))
vertices = [(x, y, z) for (y, z) in perfil for x in (-30, 30)]
faces = [(i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2) for i in range(len(perfil) - 1)]
malha = bpy.data.meshes.new('fundo'); malha.from_pydata(vertices, [], faces)
fundo = bpy.data.objects.new('fundo', malha); cena.collection.objects.link(fundo)
objeto(fundo, material('fundo', FUNDO, 0.9))

# ===== PRODUTO: troque este bloco. Exemplo: frascos de esmalte com nome da marca e pontas de unha. =====
produto = []
vidro = material('vidro', 'ffffff', 0.0, transmissao=1.0, ior=1.52)
tampa_mat = material('tampa', '120a0c', 0.3, verniz=1.0)
metal_rose = material('metal', 'd9a6ae', 0.25, metal=1.0)
rotulo_claro = material('marfim', 'fff2e5', 0.4)
rotulo_escuro = material('vinho', '410c25', 0.4)
fonte = bpy.data.fonts.load(os.path.abspath(FONTE)) if FONTE else None
if fonte and op.blend: fonte.pack()

def frasco(cor, x, y=0.0, giro=0.0, escala=1.0):
    pai = bpy.data.objects.new('frasco', None); cena.collection.objects.link(pai)
    pai.location = (x, y, 0); pai.rotation_euler = (0, 0, giro); pai.scale = (escala,) * 3
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.9), scale=(1.5, 1.5, 1.8)); bpy.ops.object.transform_apply(scale=True)
    produto.append(objeto(chanfro(ativo(), 0.32), vidro, pai))
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.81), scale=(1.2, 1.2, 1.18)); bpy.ops.object.transform_apply(scale=True)
    objeto(chanfro(ativo(), 0.2), material('esmalte', cor, 0.15, verniz=1.0), pai)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.3, depth=0.26, location=(0, 0, 1.93)); objeto(chanfro(ativo(), 0.03, 4), vidro, pai)
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=0.42, depth=1.75, location=(0, 0, 2.775)); produto.append(objeto(chanfro(ativo(), 0.05, 6), tampa_mat, pai))
    bpy.ops.mesh.primitive_torus_add(major_radius=0.43, minor_radius=0.035, location=(0, 0, 1.92)); objeto(ativo(), metal_rose, pai)
    # haste do pincel: aparece pelo vidro acima do esmalte
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.05, depth=1.3, location=(0, 0, 1.3)); objeto(ativo(), tampa_mat, pai)
    if TEXTO:
        bpy.ops.object.text_add(location=(0, -0.752, 1.0), rotation=(math.pi / 2, 0, 0))
        t = ativo(); t.data.body = TEXTO; t.data.align_x = 'CENTER'; t.data.align_y = 'CENTER'; t.data.size = 0.24; t.data.extrude = 0.004
        if fonte: t.data.font = fonte
        # A tinta fosca não projeta uma segunda inscrição sobre o líquido.
        r, g, b, _ = linear(cor)
        luminancia = 0.2126 * r + 0.7152 * g + 0.0722 * b
        t.data.materials.append(rotulo_escuro if luminancia > 0.4 else rotulo_claro)
        t.visible_shadow = False
        t.visible_glossy = False
        t.visible_transmission = False
        t.parent = pai
        bpy.context.view_layer.update()
        t.scale *= min(1.0, 0.86 / max(t.dimensions.x / escala, 0.001))
    return pai

frasco(CORES[0], -1.25, giro=math.radians(-28))
frasco(CORES[1], 1.05, y=0.6, giro=math.radians(18), escala=0.92)
frasco(CORES[2], 2.75, y=-0.9, giro=math.radians(-8), escala=0.7)
for c, x, y, giro in [(0, -0.2, -2.1, 0.6), (1, 0.45, -2.4, -0.3), (3, -0.9, -2.6, 1.2), (2, 0.05, -3.0, 0.1)]:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=1, location=(x, y, 0.05), rotation=(0, 0, giro), scale=(0.21, 0.42, 0.055))
    produto.append(objeto(ativo(), material('ponta', CORES[c % len(CORES)], 0.15, verniz=1.0)))
# ===== fim do PRODUTO =====

# Câmera que enquadra o produto
bpy.context.view_layer.update()
pontos = [o.matrix_world @ Vector(v) for o in produto for v in o.bound_box]
minimo = Vector([min(p[i] for p in pontos) for i in range(3)]); maximo = Vector([max(p[i] for p in pontos) for i in range(3)])
centro, tamanho = (minimo + maximo) / 2, maximo - minimo
cam_dados = bpy.data.cameras.new('camera'); cam_dados.lens = 70; cam_dados.sensor_width = 36
cam_dados.sensor_fit = 'HORIZONTAL'
camera = bpy.data.objects.new('camera', cam_dados); cena.collection.objects.link(camera); cena.camera = camera
meia_h = math.atan(18 / 70); meia_v = math.atan(math.tan(meia_h) * H / W)
distancia = max(tamanho.x / 2 / math.tan(meia_h), tamanho.z / 2 / math.tan(meia_v)) * op.margem + tamanho.y / 2
angulo = math.radians(op.angulo)
camera.location = centro + Vector((0, -math.cos(angulo) * distancia, math.sin(angulo) * distancia))
camera.rotation_euler = (centro - camera.location).to_track_quat('-Z', 'Y').to_euler()
# A inclinação aproxima o primeiro plano da borda. Centralize a projeção inteira.
cena.render.resolution_x, cena.render.resolution_y, cena.render.resolution_percentage = W, H, 100
bpy.context.view_layer.update()
projecao = [world_to_camera_view(cena, camera, p) for p in pontos]
cam_dados.shift_x = (min(p.x for p in projecao) + max(p.x for p in projecao) - 1) / 2
cam_dados.shift_y = (min(p.y for p in projecao) + max(p.y for p in projecao) - 1) / 2 * H / W

# Softboxes: principal grande, faixa para o reflexo comprido no vidro, contraluz
def softbox(nome, energia, largura, altura, posicao, cor=(1, 1, 1)):
    luz = bpy.data.lights.new(nome, 'AREA'); luz.shape = 'RECTANGLE'; luz.size = largura; luz.size_y = altura; luz.energy = energia; luz.color = cor
    o = bpy.data.objects.new(nome, luz); cena.collection.objects.link(o); o.location = centro + Vector(posicao)
    o.rotation_euler = (centro - o.location).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False
softbox('principal', op.luz, 7, 6, (-7, -9, 10))
softbox('faixa', 500, 0.9, 7, (5.5, -2.5, 2.5), (1, 0.95, 0.93))
softbox('contraluz', 740, 1.8, 8, (-7.5, 3.5, 3), (1, 0.89, 0.9))

mundo = bpy.data.worlds.new('mundo'); cena.world = mundo
if mundo.node_tree is None: mundo.use_nodes = True
fundo_mundo = next(n for n in mundo.node_tree.nodes if n.type == 'BACKGROUND')
fundo_mundo.inputs['Color'].default_value = linear(FUNDO); fundo_mundo.inputs['Strength'].default_value = 0.2

# Cycles com o removedor de ruído do Blender (OpenImageDenoise)
cena.render.engine = 'CYCLES'
cena.cycles.device = 'CPU'
cena.cycles.samples = AMOSTRAS; cena.cycles.use_adaptive_sampling = True
cena.cycles.use_denoising = True
try: cena.cycles.denoiser = 'OPENIMAGEDENOISE'
except TypeError: pass
cena.cycles.max_bounces = 16; cena.cycles.transmission_bounces = 12; cena.cycles.glossy_bounces = 8
cena.view_settings.view_transform = op.cor
cena.render.image_settings.file_format = 'PNG'; cena.render.image_settings.color_mode = 'RGB'
cena.render.filepath = SAIDA
os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
if op.blend:
    destino = os.path.abspath(op.blend)
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=destino)
bpy.ops.render.render(write_still=True)
print('Gravado em', SAIDA)

# Cada tamanho parte do PNG já convertido para sRGB. Não aplique a transformação de cor duas vezes.
if op.tamanhos:
    imagem = bpy.data.images.load(SAIDA, check_existing=False)
    for largura in dict.fromkeys(map(int, op.tamanhos.split(','))):
        imagem.reload()
        imagem.scale(largura, max(1, round(H * largura / W)))
        caminho = f'{os.path.splitext(SAIDA)[0]}-{largura}.webp'
        imagem.file_format = 'WEBP'
        imagem.save(filepath=caminho, quality=85, save_copy=True)
        print('Gravado em', caminho)
