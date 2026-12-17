import sys
h=open('app.html').read()
for k,f in [('THREE_JS','/tmp/three/node_modules/three/build/three.min.js'),('BOARD3D_JS','board3d.js'),('PIECES_JS','pieces.js'),('ENGINE_JS','engine.js'),('APP_JS','app.js')]:
    h=h.replace('/*%s*/'%k,open(f).read())
h=h.replace('<!--PIECE_DEFS-->','')
open(sys.argv[1],'w').write(h)
