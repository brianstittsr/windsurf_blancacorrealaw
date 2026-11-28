import re
import json

src = open(r'src/app/[locale]/blog/[slug]/page.tsx', encoding='utf-8').read()

start = src.index('const blogPosts')
end = src.index('\n};', start)
block = src[start:end]

entries = re.split(r"\n  ('[\w-]+':\s*\{)", block)
posts = []
for i in range(1, len(entries), 2):
    marker = entries[i]
    body = entries[i + 1]
    slug = marker.split("'")[1]

    def field(name):
        m = re.search(name + r":\s*'((?:[^'\\]|\\.)*)'", body)
        return m.group(1).replace("\\'", "'") if m else ''

    cm = re.search(r'content:\s*`(.*?)`\s*,', body, re.S)
    content = cm.group(1) if cm else ''
    posts.append({
        'slug': slug,
        'title': field('title'),
        'excerpt': field('excerpt'),
        'image': field('image'),
        'category': field('category'),
        'author': field('author'),
        'date': field('date'),
        'readTime': field('readTime'),
        'content': content,
    })

es = {
    'understanding-family-based-immigration-2024': {
        'title': 'Entendiendo la Inmigración Familiar en 2024: Una Guía Completa',
        'excerpt': 'La inmigración familiar sigue siendo uno de los caminos más comunes hacia la residencia permanente legal en Estados Unidos. Conozca el proceso, los requisitos y qué esperar.',
        'category': 'Inmigración Familiar', 'date': '15 de enero de 2024', 'readTime': '8 min de lectura'},
    'steps-to-us-citizenship-naturalization': {
        'title': 'Los 10 Pasos hacia la Ciudadanía Estadounidense por Naturalización',
        'excerpt': 'Convertirse en ciudadano estadounidense es un logro importante. Esta guía completa le acompaña en cada paso del proceso de naturalización, desde la elegibilidad hasta la ceremonia de juramento.',
        'category': 'Ciudadanía', 'date': '10 de enero de 2024', 'readTime': '12 min de lectura'},
    'ice-detention-know-your-rights': {
        'title': 'Detención por ICE: Conozca Sus Derechos y Qué Hacer',
        'excerpt': 'Si usted o un ser querido enfrenta detención migratoria, entender sus derechos es crucial. Aprenda qué esperar, cómo encontrar ayuda y los pasos a seguir durante este momento difícil.',
        'category': 'Derechos de Inmigración', 'date': '5 de enero de 2024', 'readTime': '10 min de lectura'},
    'green-card-through-marriage': {
        'title': 'Cómo Obtener la Green Card por Matrimonio: Proceso y Tiempos',
        'excerpt': 'El matrimonio con un ciudadano estadounidense o residente permanente puede brindar un camino hacia la green card. Conozca los requisitos, el proceso de entrevista y los tiempos típicos.',
        'category': 'Inmigración Familiar', 'date': '28 de diciembre de 2023', 'readTime': '9 min de lectura'},
    'work-permits-ead-explained': {
        'title': 'Permisos de Trabajo (EAD) Explicados: Quién Califica y Cómo Solicitar',
        'excerpt': 'Un Documento de Autorización de Empleo permite a ciertos inmigrantes trabajar legalmente en EE. UU. Conozca quién califica, cómo solicitarlo y los tiempos de procesamiento.',
        'category': 'Empleo', 'date': '20 de diciembre de 2023', 'readTime': '7 min de lectura'},
    'asylum-process-united-states': {
        'title': 'Solicitar Asilo en Estados Unidos: Una Guía Paso a Paso',
        'excerpt': 'El asilo brinda protección a quienes huyen de la persecución. Esta guía explica la elegibilidad, el proceso de solicitud y qué esperar en su entrevista de asilo.',
        'category': 'Humanitario', 'date': '15 de diciembre de 2023', 'readTime': '11 min de lectura'},
}


def meta_block(d, indent):
    pad = ' ' * indent
    inner = ',\n'.join(pad + '  ' + k + ': ' + json.dumps(v, ensure_ascii=False) for k, v in d.items())
    return '{\n' + inner + '\n' + pad + '}'


out = []
out.append('''export interface BlogPostMeta {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
}

export interface BlogPost {
  slug: string;
  image: string;
  author: string;
  content: string;
  en: BlogPostMeta;
  es: BlogPostMeta;
}

export const blogPosts: BlogPost[] = [''')
for p in posts:
    en_meta = meta_block({k: p[k] for k in ('title', 'excerpt', 'category', 'date', 'readTime')}, 4)
    es_meta = meta_block(es[p['slug']], 4)
    out.append('  {\n'
               + '    slug: ' + json.dumps(p['slug']) + ',\n'
               + '    image: ' + json.dumps(p['image']) + ',\n'
               + '    author: ' + json.dumps(p['author']) + ',\n'
               + '    en: ' + en_meta + ',\n'
               + '    es: ' + es_meta + ',\n'
               + '    content: `' + p['content'] + '`,\n'
               + '  },')
out.append('''];

export const blogPostsBySlug: Record<string, BlogPost> = Object.fromEntries(
  blogPosts.map((p) => [p.slug, p])
);
''')
open('src/lib/blog-posts.ts', 'w', encoding='utf-8').write('\n'.join(out))
print(str(len(posts)) + ' posts extracted')
