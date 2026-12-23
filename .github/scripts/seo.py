from pathlib import Path
import re,xml.etree.ElementTree as ET,json,sys,urllib.request,concurrent.futures,hashlib
base='https://entresabios.com/'
live='live' in sys.argv
def get(path):
 f=Path(path if path.endswith('.xml') or path.endswith('.txt') else path+'index.html')
 local=f.read_bytes().replace(b'\r\n',b'\n')
 if live:
  with urllib.request.urlopen(base+path,timeout=20) as r:
   assert r.status==200 and r.url==base+path,path
   assert r.read().replace(b'\r\n',b'\n')==local,path
 return local.decode()
urls=[x.text for x in ET.fromstring(get('sitemap.xml')).findall('{*}url/{*}loc')]
assert len(set(urls))==len(urls)>=160
assert 'Sitemap: '+base+'sitemap.xml' in get('robots.txt')
assert '/sobre/#contato' in get('contato/')
def check(url):
 path=url[len(base):];s=get(path)
 assert '<link rel="canonical" href="'+url+'">' in s and 'noindex' not in s.lower(),path
 assert re.search('<meta name="description" content="[^"]+"',s),path
 for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s,re.S):json.loads(j)
 if path.startswith('sentimentos/') and path!='sentimentos/':
  trail=next(json.loads(j) for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s,re.S) if json.loads(j).get('@type')=='BreadcrumbList')
  assert trail['itemListElement'][1]['item']==base+'sentimentos/',path
  assert re.search(r'<nav class="seo-breadcrumb"[^>]*>(?:(?!</nav>).)*href="\.\./">Sentimentos</a>',s),path
 if not path:
  assert 'href="sentimentos/"' in s and 'href="encontro/index.html#' not in s
 if path=='sobre/':assert 'id="contato"' in s
 assert s.count('static.cloudflareinsights.com/beacon.min.js')==int(not path.startswith(('encontro/','sentimentos/'))),path
 return [url,re.search('<title>(.*?)</title>',s)[1],hashlib.sha256(s.encode()).hexdigest()]
with concurrent.futures.ThreadPoolExecutor(6) as e:rows=list(e.map(check,urls))
assert len(set(r[1] for r in rows))==len(rows)
print('PASS',len(rows),'live' if live else 'local')