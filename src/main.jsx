import React, {useEffect, useLayoutEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {filler, photos, profile, testimonials} from './content';
import './style.css';
import ContactBlock from './components/ContactBlock';
import ReactionsBlock from './components/ReactionsBlock';
import firstStory from './articles/architectuur-voor-selfservice-portalen.json';
import smallStartStory from './articles/klein-beginnen.json';
import twoFactorHowStory from './articles/2fa-hoe-dan.json';
import ciamAttacksStory from './articles/veel-voorkomende-ciam-attacks.json';

const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
const isHome = page === 'index';
const homeLink = id => `${isHome ? '' : './index.html'}#${id}`;
const Arrow = () => <span aria-hidden="true">↗</span>;

function Photo({name, eager = false, className = ''}) {
    const [id, alt] = photos[name];
    const src = id.startsWith('photo-') ? `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=85` : id;
    return <img className={className} src={src}
                alt={alt} loading={eager ? 'eager' : 'lazy'} width="1600" height="1100"/>;
}

function Header() {
    const [open, setOpen] = useState(false);
    return <header className="header"><a className="brand" href="./index.html">
        <img className="brand-logo" src="./images/WorldofCiam_Icoon_BlauwGroen%20.png" alt="" width="48" height="42"/>
        <span>{profile.name}<span className="brand-dot">.</span></span>
    </a>
        <button className="menu-toggle" aria-expanded={open} aria-controls="navigation"
                onClick={() => setOpen(!open)}>{open ? 'Sluiten ×' : 'Menu ☰'}</button>
        <nav id="navigation" className={open ? 'open' : ''} aria-label="Hoofdnavigatie" onClick={() => setOpen(false)}>
            <a href={homeLink('ciam')}>Over CIAM</a><a
            aria-current={page === '2fa-hoe-dan' ? 'page' : undefined} href="./2fa-hoe-dan.html">{twoFactorHowStory.title}</a><a
            aria-current={page === 'blog' ? 'page' : undefined} href="./blog.html">Blogjes</a><a
            aria-current={page === 'mijn-verhaal' ? 'page' : undefined} href="./mijn-verhaal.html">Mijn verhaal</a><a
            className="button nav-contact" href={homeLink('kennismaken')}>Kennismaken</a></nav>
    </header>
}

function Label({number, children}) {
    return <p className="eyebrow"><span>{number} /</span> {children}</p>
}

function TextLink({href, children}) {
    return <a className="text-link" href={href}>{children}<Arrow/></a>
}

function BookingEmbed() {
    useEffect(() => {
        if (!document.getElementById('meetergo-integration')) {
            const script = document.createElement('script');
            script.id = 'meetergo-integration';
            script.src = 'https://cdn.meetergo.com/v4/integration.js';
            script.async = true;
            document.body.appendChild(script);
        }
    }, []);
    return <div className="booking-embed" aria-label="Plan een kennismaking via Meetergo">
        <div className="meetergo-iframe" link="https://cal.meetergo.com/marc/kennismaken?lang=nl" data-align="center"
             data-resize="true"/>
        <p>Laadt de agenda niet? <a className="text-link" href="https://cal.meetergo.com/marc/kennismaken?lang=nl">Open
            de boekingspagina <Arrow/></a></p>
    </div>;
}

const bannerLogos = [
    ['logo-KPN-.png', 'KPN'],
    ['medux-logo.326ae0ik4pu2v.svg', 'Medux'],
    ['ANWB-logo-B4BA884D61-seeklogo.com.png', 'ANWB'],
    ['kadaster-logo-1.png', 'Kadaster'],
    ['logo group 2000.png', 'Group 2000'],
    ['2560px-Tele2_logo.svg.png', 'Tele2'],
    ['unisys.png', 'Unisys'],
    ['Vodafone Ziggo.png', 'VodafoneZiggo'],
    ['alliander.png', 'Alliander'],
    ['Logo_Schouten-Zekerheid-opgedikt.svg', 'Schouten Zekerheid']
];

function LogoBanner() {
    return <aside className="logo-banner" aria-label="Organisatielogo’s">
        <div className="logo-banner-track">
            {[false, true].map(duplicate => <ul className="logo-banner-list" key={String(duplicate)} aria-hidden={duplicate ? true : undefined}>
                {bannerLogos.map(([file, name]) => <li key={file}>
                    <img src={`./images/banner/${encodeURIComponent(file)}`} alt={duplicate ? '' : name}/>
                </li>)}
            </ul>)}
        </div>
    </aside>;
}

function Home() {
    return <>
        <section className="hero" id="welkom">
            <div className="hero-copy"><h1>JOUW KLANTEN VEILIGER, MAKKELIJKER EN GOEDKOPER LATEN INLOGGEN</h1><p>CIAM gaat over hoe je de business ondersteunt met digitale identiteit van de klant</p><a className="button"
                                                                                                 href="./mijn-verhaal.html">Ontdek
                mijn verhaal <span>↓</span></a></div>
            <div className="hero-image"><Photo name="hero" eager/>
                <div className="image-note">Een frisse blik begint met even stilstaan.</div>
            </div>
        </section>
        <LogoBanner/>
        <section className="split section" id="ciam">
            <div className="photo-frame"><Photo name="about"/></div>
            <div className="section-copy">

                <h2>JE BUSINESS WIL MAXIMAAL LEVEREN. HOE HELPT CIAM DAARBIJ?</h2>
                <p>Je wilt nieuwe klanten verwelkomen, bestaande klanten beter bedienen en nieuwe digitale diensten snel naar de markt brengen. Dan moet toegang goed geregeld zijn. Eenvoudig een account aanmaken, veilig inloggen en doorgaan met waarvoor je kwam. CIAM legt daarvoor de basis.</p>
                <p>Als product owner wil je minder afhakers bij registratie, minder telefoontjes over inlogproblemen en meer klanten die je diensten gebruiken. Maar waar begin je? En hoe vertaal je die ambities naar een roadmap waarmee je team aan de slag kan?</p>
                <p>Als architect wil je een gezamenlijke basis voor klantidentiteit en toegang. Zodat teams nieuwe diensten sneller kunnen aansluiten en niet telkens hetzelfde hoeven op te lossen. Passend bij het bestaande landschap én de plannen van de business.</p>
                <p>Daar zit de waarde van CIAM: een betere klantreis, sneller nieuwe diensten aanbieden en minder kosten voor beheer en ondersteuning. Dat vraagt om keuzes. Wat moet nu, wat kan later en hoe houd je de toegang veilig?</p>
                <p>In mijn projecten kwamen steeds dezelfde vragen terug. We tekenden vaak dezelfde plaatjes. Iedere organisatie is anders, maar veel vraagstukken hebben we ergens anders al eens opgelost. Waarom zou je telkens opnieuw beginnen?</p>
                <p>Daaruit ontstond mijn aanpak ‘CIAM in 4 stappen’. Vragen die anders pas onderweg opduiken, stellen we vooraf. We inventariseren wat er is, bepalen de richting en maken een blauwdruk en migratieplan. Daarna volgen realisatie en overdracht, in beheersbare stappen.</p>
                <p>Zo krijgt de business een uitvoerbaar plan, weet je team wat het moet bouwen en waarom, en krijg jij overzicht en vertrouwen in de keuzes.</p>
            </div>
        </section>
        <section className="vision section" id="visie">
            <div>

                <h2>CIAM in 4 stappen</h2>
                <p>Bij platformen denken we al snel aan techniek. Als je meteen die kant op gaat, loop je snel vast.</p>
                <p>Een goed CIAM-project begint met begrijpen welke proposities je ondersteunt en hoe je
                    klantgroepen eruitzien. Daarna kijk je hoe de processen door je organisatie lopen en
                    tot welke data welke klant toegang moet hebben. Dat is wat jouw organisatie uniek maakt.</p>
                <p>Pas daarna komt de techniek. Die architectuurpatronen zijn uitgebreid beschreven.
                    De uitdaging zit in begrijpen wat jouw organisatie nodig heeft en hoe je daar komt.</p>
                <ol className="approach-steps">
                    <li><h3>Overzicht</h3>
                        <p>We brengen de huidige situatie in kaart: proposities, klantgroepen, processen,
                            data en systemen. Wat werkt goed, waar lopen klanten en teams tegenaan en
                            wat betekent dat voor de business?</p></li>
                    <li><h3>Richting</h3>
                        <p>We bepalen wat CIAM moet opleveren voor je klanten en organisatie. Welke ambities
                            willen we ondersteunen, welke verbeteringen hebben prioriteit en waaraan zien
                            we dat we ons doel bereiken?</p></li>
                    <li><h3>Plan</h3>
                        <p>Vanuit die gewenste situatie werken we de inrichting van het nieuwe systeem uit.
                            We maken keuzes over architectuur, koppelingen, toegang en beheer die passen
                            bij je organisatie en de doelen die we willen bereiken.</p></li>
                    <li><h3>Doen</h3>
                        <p>We maken een uitvoerbaar migratieplan. In welke volgorde gaan applicaties en
                            klantgroepen over? Hoe houden we bestaande diensten beschikbaar? En hoe zorgen
                            we dat klanten en teams de overstap goed kunnen maken?</p></li>
                </ol>
            </div>
            <div className="approach-photo"><Photo name="approach"/></div>
        </section>
        <section className="section testimonials" id="testimonials" aria-labelledby="testimonials-title">
            <div className="section-heading">

                <h2 id="testimonials-title">WAT KLANTEN WAARDEREN</h2>
                <p>World Of CIAM helpt organisaties om complexe identity-vraagstukken praktisch, begrijpelijk en uitvoerbaar te maken.</p>
            </div>
            <div className="testimonials-grid">
                {testimonials.map(({name, quote, role, organization, photo}) => <figure className="testimonial" key={name}>
                    {photo && <img className="testimonial-photo" src={photo} alt={`Portret van ${name}`} width="96" height="96" loading="lazy"/>}
                    {quote ? <blockquote>{quote.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</blockquote> : <p className="testimonial-placeholder">Testimonial volgt binnenkort.</p>}
                    <figcaption>{name}{role && <span className="testimonial-role">{role}</span>}{organization && <span className="testimonial-organization">{organization}</span>}</figcaption>
                </figure>)}
            </div>
        </section>
        <section className="stories section" id="verhalen">
            <div className="section-heading">
                <div><h2>Even de tijd om <em>te lezen.</em></h2></div>
                <TextLink href="./blog.html">Naar het blog</TextLink></div>
            <StoryCard story={ciamAttacksStory} href="./veel-voorkomende-ciam-attacks.html" category="Beveiliging" photo="ciamAttacks"/>
            <StoryCard story={twoFactorHowStory} href="./2fa-hoe-dan.html" category="Praktische gids" photo="twoFactorHow"/>
        <StoryCard/>
        <StoryCard story={smallStartStory} href="./klein-beginnen.html" category="Aanpak" photo="smallStart"/></section>
        <section className="section collaboration" id="samenwerken" aria-labelledby="collaboration-title">
            <h2 id="collaboration-title">Hoe kunnen we samenwerken?</h2>
            <div className="collaboration-grid">
                <article>
                    <h3>Kort en krachtig</h3>
                    <p>Wil je snel inzicht in je CIAM-vraagstuk? In een workshop brengen we samen met je team de uitdagingen en mogelijke oplossingen in kaart. Of kies voor een quickscan van je huidige inrichting: wat werkt goed, waar zitten risico’s en wat kan beter? Je krijgt concrete aanbevelingen en heldere vervolgstappen waarmee je verder kunt.</p>
                    <TextLink href="#kennismaken">Bespreek een workshop of quickscan</TextLink>
                </article>
                <article>
                    <h3>Fixed price</h3>
                    <p>Wil je van een CIAM-vraagstuk naar een uitvoerbaar plan? Ik analyseer de huidige situatie en bepaal samen met jou en je team de gewenste situatie: wat moet CIAM opleveren en hoe richten we dat in? Dat vertalen we naar een concreet plan met keuzes, prioriteiten en stappen. We spreken vooraf af wat ik oplever, tegen een vaste prijs.</p>
                    <TextLink href="#kennismaken">Bespreek jouw analyse en plan</TextLink>
                </article>
                <article>
                    <h3>Interim of urenbundel</h3>
                    <p>Heeft je team tijdelijk een ervaren CIAM-expert nodig? Als architect of inhoudelijke sparringspartner werk ik mee aan de keuzes én de uitvoering, op interimbasis of met een urenbundel. Ik verbind de doelen van de business met wat er technisch nodig is en draag mijn kennis over, zodat je team daarna zelfstandig verder kan.</p>
                    <TextLink href="#kennismaken">Meer over interim of een urenbundel</TextLink>
                </article>
            </div>
        </section>
        <section className="split section background" id="kennismaken">
            <div className="photo-frame"><Photo name="background"/></div>
            <div className="section-copy"><h2>Laten we<br/><em>kennismaken.</em>
            </h2><p>Heb je een vraag, een idee of wil je ontdekken wat we voor elkaar kunnen betekenen? Ik maak graag
                tijd voor een persoonlijk gesprek.</p><p>Kies hieronder een moment dat jou uitkomt.</p><a
                className="button" href="#boekingsagenda">Kies een moment <span aria-hidden="true">↓</span></a></div>
            <div id="boekingsagenda" className="booking-container"><BookingEmbed/></div>
        </section>
        <ContactBlock/>

    </>
}

function StoryCard({story = firstStory, href = './eerste-verhaal.html', category = 'Whitepaper', photo = 'vision'}) {
    return <a className="story-feature" href={href}>
        <Photo name={photo}/>
        <div><span className="eyebrow">{category} · {story.readingMinutes} min leestijd</span>
            <h2>{story.title}</h2>
            <p>{story.intro}</p>
            <span className="button">Lees dit artikel</span>
        </div>
    </a>;
}

function Blog() {
    return <div className="subpage">
        <Label number="Blog">Blogjes & gedachten</Label>
        <h1>Een moment om te lezen.</h1>
        <p className="intro">Ideeën, observaties en blogjes over CIAM, architectuur en de waarde voor je organisatie.</p>
        <StoryCard story={ciamAttacksStory} href="./veel-voorkomende-ciam-attacks.html" category="Beveiliging" photo="ciamAttacks"/>
        <StoryCard story={twoFactorHowStory} href="./2fa-hoe-dan.html" category="Praktische gids" photo="twoFactorHow"/>
        <StoryCard/>
        <StoryCard story={smallStartStory} href="./klein-beginnen.html" category="Aanpak" photo="smallStart"/>
    </div>;
}

function ArticleText({text}) {
    if (typeof text === 'string') return text;
    return text.map((part, index) => {
        if (typeof part === 'string') return part;
        if (part.type === 'strong') return <strong key={index}>{part.text}</strong>;
        if (part.type === 'em') return <em key={index}>{part.text}</em>;
        if (part.type === 'link') return <a className="text-link" href={part.href} key={index}>{part.text}</a>;
        if (part.type === 'break') return <br key={index}/>;
        return null;
    });
}

function ArticleImage({image}) {
    return <figure className="whitepaper-figure">
        <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`${image.caption} op volledige grootte bekijken (nieuw tabblad)`}>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy"/>
        </a>
        <figcaption>{image.caption} · Klik om te vergroten</figcaption>
    </figure>;
}

function ArticleListItem({item}) {
    if (typeof item === 'string') return item;
    return <>
        {item.paragraphs.map((text, index) => <p key={index}><ArticleText text={text}/></p>)}
        {item.image && <ArticleImage image={item.image}/>}
    </>;
}

function ArticleTable({block}) {
    return <div className="whitepaper-table-scroll" role="region" aria-label={block.caption} tabIndex={0}>
        <table className="whitepaper-table">
            <caption>{block.caption}</caption>
            <thead><tr>{block.headers.map((header, index) => <th scope="col" key={index}><ArticleText text={header}/></th>)}</tr></thead>
            <tbody>{block.rows.map((row, index) => <tr key={index}>
                <th scope="row"><ArticleText text={row[0]}/></th>
                {row.slice(1).map((cell, cellIndex) => <td key={cellIndex}><ArticleText text={cell}/></td>)}
            </tr>)}</tbody>
        </table>
    </div>;
}

function ArticlePage({story, category = 'Whitepaper', linkHeadings = false}) {
    return <><article className="subpage whitepaper">
        <a className="text-link" href="./blog.html">← Alle blogjes</a>
        <p className="eyebrow">{category} · Marc Enschede · {story.readingMinutes} min leestijd</p>
        <h1>{story.title}</h1>
        {story.subtitle && <p className="whitepaper-subtitle">{story.subtitle}</p>}
        <p className="intro">{story.intro}</p>
        <div className="whitepaper-layout">
            <aside className="whitepaper-toc" aria-label="Inhoudsopgave">
                <details open><summary>In dit blogje</summary>
                    <ol>{story.toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>)}</ol>
                </details>
            </aside>
            <div className="whitepaper-body">
                {story.blocks.map((block, index) => {
                    if (block.type === 'h2') return <h2 id={block.id} key={index}>
                        {linkHeadings ? <a className="heading-permalink" href={`#${block.id}`} title="Link naar dit onderdeel">
                            {block.text}
                        </a> : block.text}
                    </h2>;
                    if (block.type === 'h3') return <h3 key={index}>{block.text}</h3>;
                    if (block.type === 'image') return <ArticleImage image={block} key={index}/>;
                    if (block.type === 'table') return <ArticleTable block={block} key={index}/>;
                    if (block.type === 'code') return <pre key={index} tabIndex={0} aria-label="Codevoorbeeld"><code>{block.text}</code></pre>;
                    if (block.type === 'references') return <ul className="whitepaper-references" key={index}>{block.items.map(item => <li key={item.href}><a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.text} (opent in een nieuw tabblad)`}>{item.text}</a></li>)}</ul>;
                    if (block.type === 'ordered-list') return <ol key={index}>{block.items.map((item, i) => <li key={i}><ArticleListItem item={item}/></li>)}</ol>;
                    if (block.type === 'list') return <ul key={index}>{block.items.map((item, i) => <li key={i}><ArticleListItem item={item}/></li>)}</ul>;
                    return <p className={block.type === 'callout' ? 'whitepaper-callout' : undefined} key={index}><ArticleText text={block.text}/></p>;
                })}
                <div className="whitepaper-end"><h2>Sparren over jouw architectuur?</h2>
                    <a className="button" href={homeLink('kennismaken')}>Plan een kennismaking <Arrow/></a>
                    <TextLink href="./blog.html">Terug naar alle blogjes</TextLink>
                </div>
            </div>
        </div>
    </article>
        <ReactionsBlock/>
        <ContactBlock/>
    </>;
}

function MyStory() {
    return <article className="subpage about-section">
        <Label number="Persoonlijk">Mijn verhaal</Label>
        <h1>Zelf iets maken blijft leuk. Ook na bijna 40 jaar in de ICT.</h1>
        <div className="about-layout">
            <div className="photo-frame">
                <Photo name="portrait" eager/>
            </div>
            <div className="about-copy">
                <p>Ooit begon ik als programmeur. Rond het jaar 2000 kreeg ik de kans om architect te worden. Daarmee werd
                    mijn blik een stuk breder. Business value leveren interesseerde me veel meer dan alleen bits en
                    bytes.</p>
                <p>Na een jaar of tien begon het programmeren toch weer te kriebelen. Zelf dingen maken, uitproberen en
                    werkend krijgen. Dus ging ik weer bouwen, met de ervaring als architect in mijn achterzak. Die
                    combinatie past bij mij: het geheel overzien én weten wat er nodig is om het aan de praat te
                    krijgen.</p>
                <p>In de afgelopen twintig jaar zat in bijna ieder project wel een klantportaal. En bij zo’n portaal hoorde
                    meestal een inlogscherm met een gebruikersnaam en wachtwoord. Het lijkt een klein onderdeel, totdat een
                    klant niet binnenkomt. Dan staat alles wat je achter dat inlogscherm hebt gebouwd ineens buiten
                    bereik.</p>
                <p>Inmiddels ligt daar mijn specialisme: klanten soepel en veilig laten registreren en inloggen. Customer
                    Identity &amp; Access Management, oftewel CIAM. Daarin komen voor mij techniek, bedrijfsprocessen en de
                    ervaring van de klant samen.</p>
                <p>Als onafhankelijk CIAM-consultant help ik product owners en architecten om rust en overzicht te krijgen.
                    Je hoeft niet zelf alle antwoorden te hebben. Ik denk met je mee, maak keuzes en risico’s inzichtelijk
                    en geef advies vanuit mijn ervaring. Soms met een compleet ontwerp, soms met een second opinion of
                    gewoon een middag sparren. En waar nodig bouw ik mee.</p>
                <p>Mijn aanpak is nuchter: eerst draaien, dan verfraaien. Kleine, beheersbare stappen, met oog voor wat er
                    al staat. En altijd met ruimte voor humor, omdat samenwerken beter gaat als er ook gelachen mag
                    worden.</p>
                <TextLink href={homeLink('kennismaken')}>Laten we kennismaken</TextLink>
            </div>
        </div>
    </article>
}

function Longread() {
    return <article className="subpage article"><Label number="Longread">Voorbeeldverhaal · 3 min leestijd</Label><h1>De
        waarde van<br/><em>even stilstaan.</em></h1><p className="intro">Soms ontstaat een nieuw idee juist wanneer je
        even niets hoeft. Over aandacht, ruimte en kijken met een frisse blik.</p><Photo name="landscape" eager/>
        <div className="article-body"><p className="example-note">Dit is een voorbeeldtekst voor de indeling van een
            longread.</p>{[['Ruimte in je dag', 'Een agenda vult zich vaak vanzelf. Een afspraak hier, een bericht daar. Voor je het weet is de dag voorbij. Even stilstaan kan helpen om opnieuw te zien wat je aandacht verdient. Het hoeft niet groot te zijn: een wandeling, een kop koffie zonder scherm of een paar gedachten op papier.'], ['Kijken met aandacht', 'Wie wat langzamer kijkt, ziet andere dingen. Het licht op een muur, een onverwachte vraag in een gesprek, een idee dat nog geen vorm heeft. Aandacht geeft ruimte aan wat je anders misschien voorbij zou lopen.'], ['Een klein begin', 'Je hoeft niet meteen alles anders te doen. Begin met een klein moment dat je voor jezelf vrijhoudt. Wat valt je op? Wat wil je bewaren? En wat mag nog even wachten? Misschien begint daar wel een nieuw verhaal.']].map(([title, body]) =>
            <section key={title}><h2>{title}</h2><p>{body}</p><p>{filler}</p></section>)}<TextLink href="./blog.html">Terug
            naar alle blogjes</TextLink></div>
    </article>
}

function App() {
    useLayoutEffect(() => {
        // The anchor target only exists after React has rendered the page.
        const targetId = window.location.hash.slice(1);
        if (targetId) {
            document.getElementById(targetId)?.scrollIntoView({behavior: 'instant', block: 'start'});
        }
    }, []);

    return <><a className="skip-link" href="#inhoud">Direct naar inhoud</a><Header/>
        <main id="inhoud">{page === 'veel-voorkomende-ciam-attacks' ? <ArticlePage story={ciamAttacksStory} category="Beveiliging" linkHeadings/> : page === '2fa-hoe-dan' ? <ArticlePage story={twoFactorHowStory} category="Praktische gids"/> : page === 'klein-beginnen' ? <ArticlePage story={smallStartStory} category="Aanpak"/> : page === 'eerste-verhaal' ? <ArticlePage story={firstStory}/> : page === 'blog' ? <Blog/> : page === 'mijn-verhaal' ? <MyStory/> : page === 'longread' ?
            <Longread/> : <Home/>}</main>
        {!isHome && !['veel-voorkomende-ciam-attacks', '2fa-hoe-dan', 'eerste-verhaal', 'klein-beginnen'].includes(page) && <footer><a className="brand" href="./index.html">{profile.name}.</a><p>Met aandacht gemaakt.
            © {new Date().getFullYear()}</p><a href="#inhoud">Terug naar boven ↑</a></footer>}</>
}

document.title = `${({
    'veel-voorkomende-ciam-attacks': ciamAttacksStory.title,
    '2fa-hoe-dan': twoFactorHowStory.title,
    'eerste-verhaal': firstStory.title,
    'klein-beginnen': smallStartStory.title,
    blog: 'Blogjes',
    'mijn-verhaal': 'Mijn verhaal',
    longread: 'De waarde van even stilstaan'
})[page] || 'CIAM in 4 stappen'} — ${profile.name}`;
createRoot(document.getElementById('root')).render(<App/>);
