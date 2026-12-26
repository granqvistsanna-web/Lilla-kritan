import json,os,glob,time,sys
os.chdir(os.path.expanduser('~/.claude/projects/-Users-sannagranqvist-Documents-Lilla-kritan'))
fran=float(sys.argv[1])*60
for f in glob.glob('*.jsonl'):
  a=time.time()-os.path.getmtime(f)
  if a>fran or f.startswith('42966d89'):continue
  with open(f,'rb') as h:
    h.seek(max(0,os.path.getsize(f)-150000));L=h.read().decode('utf8','ignore').split('\n')[1:]
  last='';ts=''
  for l in L:
    try:d=json.loads(l)
    except:continue
    if d.get('type')=='assistant':
      for b in d['message']['content']:
        if b.get('type')=='text':last=b['text'];ts=d['timestamp'][11:16]
  print('==',f[:8],'tyst',int(a/60),'min',ts,last[:600].replace('\n',' '))
