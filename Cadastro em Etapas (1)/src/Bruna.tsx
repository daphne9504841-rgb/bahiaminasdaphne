import { useState } from 'react';

type Media = {
  title: string;
  description: string;
  url: string;
  cover?: string;
  credit: string;
};

// Preencha apenas com arquivos autorizados e endereços das publicações originais.
const retratoBruna = '/archive/bruna-nogueira.webp';
const videoCaminhada: Media | null = null;
const registros: Media[] = [];

const biografia = [
  'Bruna Nogueira é documentarista e estudante de Jornalismo, formada em Administração, com pós-graduação em Filosofia e em Cinema e Audiovisual.',
  'Desde 2019, trabalha com fotografia. Ao longo de sua trajetória, seu olhar foi se ampliando: passou a pesquisar, entrevistar, documentar e construir narrativas por meio do audiovisual.',
  'Seu trabalho nasce principalmente do interesse pela memória, pela cultura e pelas histórias do Vale do Mucuri e de Minas Gerais. Registra pessoas, lugares, acontecimentos e modos de vida, buscando não apenas mostrar o que existe, mas compreender o que essas histórias dizem sobre o território e sobre quem o construiu.',
  'Natural de Carlos Chagas–MG, Bruna vem conquistando espaço ao compartilhar conteúdos que valorizam a história, a cultura e as tradições da região.',
  'Por meio de fotografias, registros documentais e relatos sobre personagens e acontecimentos locais, seu trabalho desperta o interesse do público pelo patrimônio histórico e cultural do nordeste mineiro.',
  'Com um olhar sensível e comprometido com suas raízes, utiliza a fotografia e o audiovisual para resgatar histórias que muitas vezes permanecem desconhecidas, fortalecer a identidade cultural da região e aproximar as novas gerações de suas origens.',
];

const temas = [
  ['O antigo caminho', 'O percurso segue o antigo caminho por onde passava a Bahia–Minas.'],
  ['Vestígios da ferrovia', 'O que ainda se pode reconhecer na paisagem ao longo da caminhada.'],
  ['Serraria Cobrais', 'A antiga serraria e sua relação com o transporte de mercadorias, tema abordado no percurso.'],
  ['Caixa-d’água', 'O abastecimento de água das locomotivas a vapor.'],
  ['Pontes e estruturas', 'As antigas travessias e outras construções ligadas à linha.'],
  ['Estação de Presidente Pena', 'A importância da estação para a história do distrito.'],
  ['Comércio e circulação', 'Construções antigas e a movimentação de pessoas e mercadorias.'],
  ['Chegada dos trens', 'O que os moradores antigos lembram sobre a passagem das composições.'],
  ['Memória do trabalho', 'As experiências de ferroviários e de quem dependia do transporte por trem.'],
];

const linhasDoAcervo = ['Estrada de Ferro Bahia–Minas', 'História de Carlos Chagas', 'Distrito de Presidente Pena', 'História do Vale do Mucuri', 'Personagens e moradores antigos', 'Cultura e tradições regionais', 'Lugares e construções históricas'];

function ArchiveIcon({ film = false }: { film?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 48 48" className="size-12" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="5" y="9" width="38" height="30" rx="3" />
    {film ? <path d="m20 17 12 7-12 7V17ZM11 9v30m26-30v30" /> : <><circle cx="31" cy="18" r="3" /><path d="m5 33 12-12 10 10 5-5 11 10" /></>}
  </svg>;
}

function MediaImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return src && !failed
    ? <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="h-auto w-full object-contain" />
    : <div className="grid min-h-44 place-content-center justify-items-center gap-3 bg-[#e8decb] p-6 text-center text-[#634930]"><ArchiveIcon /><p className="text-sm">{failed ? 'Imagem indisponível' : 'Imagem ainda não fornecida'}</p></div>;
}

function MediaCard({ item }: { item: Media }) {
  const [playing, setPlaying] = useState(false);
  const instagram = /^https:\/\/(?:www\.)?instagram\.com\/(p|reel|tv)\/([\w-]+)\/?(?:[?#].*)?$/.exec(item.url);
  const embed = instagram ? `https://www.instagram.com/${instagram[1]}/${instagram[2]}/embed/` : null;
  return <article className="overflow-hidden rounded-lg border border-[#a59478]/60 bg-[#fbf6ec]">
    {playing && embed ? <iframe title={item.title} src={embed} className="h-[520px] w-full" loading="lazy" allowFullScreen /> : <MediaImage src={item.cover} alt={`Capa: ${item.title}`} />}
    <div className="p-6">
      <h3 className="font-display text-3xl">{item.title}</h3>
      <p className="mt-3 leading-7 text-[#5b4e40]">{item.description}</p>
      <p className="mt-3 text-sm text-[#5b4e40]">Crédito: {item.credit}</p>
      <div className="mt-3 flex flex-wrap gap-x-5">
        {embed && <button type="button" aria-expanded={playing} onClick={() => setPlaying(!playing)} className="min-h-11 text-sm underline underline-offset-4">{playing ? 'Ocultar incorporação' : 'Carregar incorporação do Instagram'}</button>}
        <a href={item.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">Publicação original <span aria-hidden="true">↗</span><span className="sr-only">(nova aba)</span></a>
      </div>
    </div>
  </article>;
}

export default function Bruna() {
  return <>
    <section className="relative overflow-hidden bg-[#22291f] text-[#f5ebdb]">
      <img src="/archive/paper-route.webp" alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-screen" />
      <div className="museum-container relative grid gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-end">
        <div className="max-w-4xl">
          <p className="font-mono text-sm uppercase tracking-widest text-[#e1bb88]">Exposição documental · Vale do Mucuri</p>
          <h1 className="mt-6 font-display text-5xl leading-[.98] tracking-tight sm:text-7xl lg:text-8xl">Bruna Nogueira <span className="block text-[.67em] italic leading-[1.08] text-[#e1bb88]">— Registrando histórias, preservando memórias</span></h1>
          <p className="mt-7 max-w-2xl text-lg leading-8">Uma documentarista que transforma fotografias, caminhadas, entrevistas e registros audiovisuais em memória para as próximas gerações.</p>
        </div>
        <aside className="border-y border-[#d6ae79]/60 py-5">
          <p className="font-mono text-sm uppercase tracking-wider text-[#e1bb88]">Carlos Chagas, MG</p>
          <p className="mt-3 font-display text-2xl">Fotografia, pesquisa e memória do território</p>
        </aside>
      </div>
    </section>

    <section className="paper-section py-16 sm:py-24">
      <div className="museum-container grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="font-mono text-sm uppercase tracking-widest text-[#785735]">01 · Biografia</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Um olhar para o Vale do Mucuri</h2>
          <div className="mt-6 space-y-5 leading-8 text-[#5b4e40]">{biografia.map((texto) => <p key={texto}>{texto}</p>)}</div>
        </div>
        <figure className="self-start overflow-hidden rounded-lg border border-[#a59478] bg-[#faf4e8]">
          <div className="border-b border-[#a59478]/60 px-5 py-4 font-mono text-sm uppercase tracking-wider text-[#785735]">Retrato · Bruna Nogueira</div>
          <MediaImage src={retratoBruna} alt="Bruna Nogueira" />
          <figcaption className="space-y-3 p-5 text-sm leading-7 text-[#5b4e40]">
            <p>Bruna Nogueira — fotógrafa e documentarista, natural de Carlos Chagas, que utiliza a comunicação digital para valorizar a história e a memória do Vale do Mucuri.</p>
            <p>Retrato fornecido ao projeto.</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <section className="bg-[#e9dfcc] py-16 sm:py-24">
      <div className="museum-container">
        <p className="font-mono text-sm uppercase tracking-widest text-[#785735]">02 · Documentário em percurso</p>
        <h2 className="mt-4 max-w-4xl font-display text-4xl sm:text-6xl">Pelos caminhos da Bahia-Minas: uma caminhada pela história</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="font-display text-4xl">Cerca de 16 km</p>
            <p className="mt-2 font-semibold">Carlos Chagas → distrito de Presidente Pena</p>
            <p className="mt-4 leading-8 text-[#5b4e40]">Ao seguir o antigo caminho da ferrovia a pé, Bruna propõe observar vestígios que passam despercebidos e entender como o trem fazia parte da vida das comunidades. Os tópicos abaixo vêm da descrição fornecida para esta exposição; não são transcrições nem uma verificação independente do vídeo.</p>
          </div>
          {videoCaminhada ? <MediaCard item={videoCaminhada} /> : <div className="grid min-h-48 place-content-center justify-items-center gap-3 rounded-lg border border-[#a59478] bg-[#2b3228] p-6 text-center text-[#f5ebdb]"><ArchiveIcon film /><p className="font-display text-2xl">Vídeo original da caminhada</p><p className="text-sm">O link da publicação ainda não foi fornecido.</p></div>}
        </div>
        <ol className="mt-10 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">{temas.map(([title, text], index) => <li key={title} className="border-t border-[#a59478] py-5"><span className="font-mono text-sm text-[#785735]">{String(index + 1).padStart(2, '0')}</span><h3 className="mt-2 font-display text-2xl">{title}</h3><p className="mt-2 text-sm leading-6 text-[#5b4e40]">{text}</p></li>)}</ol>
      </div>
    </section>

    <section className="paper-section py-16 sm:py-24">
      <div className="museum-container">
        <p className="font-mono text-sm uppercase tracking-widest text-[#785735]">03 · História oral</p>
        <h2 className="mt-4 max-w-4xl font-display text-4xl sm:text-6xl">Histórias que vivem na memória de quem esteve lá</h2>
        <p className="mt-6 max-w-3xl leading-8 text-[#5b4e40]">Entrevistar moradores de Presidente Pena e de outras localidades ajuda a preservar lembranças sobre o transporte, o comércio, os trabalhadores, as viagens e as mudanças na região. O trabalho de Bruna abre espaço para essas perspectivas. Esta exposição não atribui falas sem acesso ao registro original.</p>
        <blockquote className="mt-8 max-w-4xl border-l-2 border-[#986741] pl-6 font-display text-3xl italic leading-snug text-[#503b2b]">Uma ferrovia não é lembrada apenas pelos trilhos e pelas estações. Ela também permanece nas histórias de quem trabalhou, viajou, comercializou e viveu ao redor dela.</blockquote>
      </div>
    </section>

    <section className="bg-[#e9dfcc] py-16 sm:py-24">
      <div className="museum-container">
        <p className="font-mono text-sm uppercase tracking-widest text-[#785735]">04 · Acervo documental</p>
        <h2 className="mt-4 font-display text-4xl sm:text-6xl">Registros que preservam nossa história</h2>
        {registros.length > 0 ? <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{registros.map((item) => <MediaCard key={item.url} item={item} />)}</div> : <div className="mt-8 rounded-lg border border-[#a59478] bg-[#f5eddf] p-6 sm:p-8"><p className="font-semibold">Publicações a incluir</p><p className="mt-2 text-sm leading-7">As capas, os créditos e os links para vídeos, fotografias e publicações serão exibidos quando os materiais originais estiverem disponíveis.</p><ul className="mt-5 flex flex-wrap gap-2">{linhasDoAcervo.map((tema) => <li key={tema} className="rounded-full border border-[#a59478] px-3 py-1.5 text-sm">{tema}</li>)}</ul></div>}
      </div>
    </section>

    <section className="bg-[#283026] py-16 text-[#f5ebdb] sm:py-24">
      <div className="museum-container grid gap-8 lg:grid-cols-2">
        <div><p className="font-mono text-sm uppercase tracking-widest text-[#e1bb88]">05 · Reflexão</p><h2 className="mt-4 font-display text-4xl sm:text-6xl">Preservar a memória é manter viva a história</h2></div>
        <div className="space-y-5 leading-8">
          <p>O trabalho de Bruna Nogueira demonstra como a fotografia, o audiovisual e a comunicação podem contribuir para preservar a identidade de uma região.</p>
          <p>Ao registrar lugares, ouvir moradores e percorrer antigos caminhos, ela ajuda a manter vivas histórias que poderiam permanecer esquecidas.</p>
          <p>A antiga Estrada de Ferro Bahia-Minas não representa apenas uma parte da história do transporte. Ela também representa vidas, trabalho, encontros, desenvolvimento e lembranças de muitas comunidades.</p>
          <p>Conhecer esses registros é uma oportunidade de compreender melhor o passado e valorizar a história do Vale do Mucuri.</p>
          <nav aria-label="Exposições relacionadas" className="flex flex-wrap gap-x-5"><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#carlos-chagas">Bahia–Minas e Carlos Chagas</a><a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#comunidade">Bahia–Minas e a comunidade</a></nav>
          <a href="https://www.instagram.com/brunanogueiran/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded border border-[#e1bb88] px-4 py-2 text-sm font-semibold text-[#f5ebdb] hover:bg-[#e1bb88] hover:text-[#283026]">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
            Bruna Nogueira no Instagram <span aria-hidden="true">↗</span><span className="sr-only">(nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  </>;
}
