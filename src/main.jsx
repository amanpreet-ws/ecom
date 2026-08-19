import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const products = [
  { id: 1, name: 'Zareen Hand-Embroidered Kurta Set', price: 6450, oldPrice: 8200, badge: 'New', tone: 'wine', alt: 'forest' },
  { id: 2, name: 'Anaya Block-Printed Cotton Saree', price: 4900, badge: 'Handcrafted', tone: 'rose', alt: 'gold' },
  { id: 3, name: 'Meher Zari-Bordered Silk Drape', price: 12900, badge: 'Bestseller', tone: 'indigo', alt: 'wine' },
  { id: 4, name: 'Ishaani Tailored Bandhgala Jacket', price: 9300, badge: 'New', tone: 'sand', alt: 'rose' },
];

const collections = [
  { title: 'The Heritage Edit', eyebrow: 'Traditional craftsmanship', tone: 'wine' },
  { title: 'The Contemporary Edit', eyebrow: 'Clean, modern cuts', tone: 'forest' },
  { title: 'The Festive Edit', eyebrow: 'For celebrations', tone: 'indigo' },
  { title: 'The Wedding Edit', eyebrow: 'Bridal & guest wear', tone: 'brown' },
  { title: 'The Everyday Edit', eyebrow: 'Effortless everyday', tone: 'rose' },
];

const crafts = [
  ['Handwoven Textiles', 'Woven on traditional looms by artisan families, each length carries the subtle irregularity of the human hand.', 'wine'],
  ['Zari Work', 'Metallic thread worked into borders and motifs, adding quiet luminance without excess.', 'gold'],
  ['Hand Block Printing', 'Carved wooden blocks stamped by hand, one motif at a time, onto naturally dyed cotton and silk.', 'forest'],
  ['Embroidery', 'Fine needlework — chikankari, aari, and thread embellishment — stitched entirely by hand.', 'rose'],
];

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.45, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
    heart: <path d="M20.8 8.9c0 5-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.9C3.2 6 5.1 4 7.8 4c1.7 0 3.3.9 4.2 2.2C12.9 4.9 14.5 4 16.2 4c2.7 0 4.6 2 4.6 4.9Z"/>,
    bag: <><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></>,
    menu: <><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></>,
    close: <><path d="M5 5l14 14"/><path d="M19 5 5 19"/></>,
    arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/></>,
    user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-3.4 3-5 7-5s6.3 1.6 7 5"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const cartCount = cart.length;
  const wishlistCount = wishlist.length;
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price, 0), [cart]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen || bagOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, searchOpen, bagOpen]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__indulavyaToast);
    window.__indulavyaToast = window.setTimeout(() => setToast(''), 2200);
  };

  const toggleWish = (product) => {
    setWishlist((current) => {
      const exists = current.some((item) => item.id === product.id);
      notify(exists ? 'Removed from wishlist' : 'Added to wishlist');
      return exists ? current.filter((item) => item.id !== product.id) : [...current, product];
    });
  };

  const addToBag = (product) => {
    setCart((current) => [...current, product]);
    notify(`${product.name.split(' ').slice(0, 2).join(' ')} added to bag`);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="site-shell">
      <div className="announcement">COMPLIMENTARY SHIPPING ON ORDERS ABOVE <span>₹4,999</span><b>·</b> NEW: THE FESTIVE EDIT IS HERE</div>

      <header className="site-header">
        <nav className="nav wrap-wide" aria-label="Main navigation">
          <button className="icon-button mobile-only" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
          <div className="nav-links desktop-only">
            <button onClick={() => scrollTo('collections')}>Shop</button>
            <button onClick={() => scrollTo('collections')}>Collections</button>
            <button onClick={() => scrollTo('craft')}>Craft</button>
            <button onClick={() => scrollTo('story')}>Story</button>
          </div>

          <button className="brand-lockup" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="House of Indulavya home">
            <span>HOUSE OF</span>
            <strong>INDULAVYA</strong>
          </button>

          <div className="nav-actions">
            <button className="icon-button" onClick={() => setSearchOpen(true)} aria-label="Search"><Icon name="search" /></button>
            <button className="icon-button desktop-only" onClick={() => notify(`${wishlistCount} item${wishlistCount === 1 ? '' : 's'} in wishlist`)} aria-label="Wishlist"><Icon name="heart" /><Badge count={wishlistCount}/></button>
            <button className="icon-button" onClick={() => setBagOpen(true)} aria-label="Shopping bag"><Icon name="bag" /><Badge count={cartCount}/></button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-jaali" aria-hidden="true" />
          <div className="hero-inner wrap">
            <div className="hero-copy">
              <div className="eyebrow">Autumn — Winter Edit</div>
              <h1>The art of <em>Indian elegance.</em></h1>
              <p>Timeless craftsmanship, reimagined for the modern wardrobe. Rooted in India. Designed for today.</p>
              <div className="hero-ctas">
                <button className="button solid" onClick={() => scrollTo('collections')}>Explore the Collection <Icon name="arrow" size={16}/></button>
                <button className="button outline" onClick={() => scrollTo('new-arrivals')}>Shop New Arrivals</button>
              </div>
            </div>
            <div className="logo-art-card">
              <div className="logo-art-glow" />
              <img src="/indulavya-logo.jpg" alt="House of Indulavya logo" />
              <div className="logo-art-caption">MODERN INDIAN WEAR <span>EST. 2026</span></div>
            </div>
          </div>
          <div className="hero-scroll"><span>Scroll to explore</span><i /></div>
        </section>

        <div className="thread-divider"><span /><span /><span /></div>

        <section className="section" id="collections">
          <div className="wrap">
            <SectionHead eyebrow="Curated Edits" title="The Collections" description="Five distinct edits, each built around a different rhythm of Indian life — from the everyday to the ceremonial." />
            <div className="collections-grid">
              {collections.map((item, i) => (
                <button className={`collection-card ${item.tone} c${i + 1}`} key={item.title} onClick={() => notify(`${item.title} selected`)}>
                  <div className="collection-pattern" aria-hidden="true" />
                  <div className="collection-label"><small>{item.eyebrow}</small><h3>{item.title}</h3><span>Explore <Icon name="arrow" size={14}/></span></div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section arrivals" id="new-arrivals">
          <div className="wrap">
            <SectionHead eyebrow="Just In" title="New Arrivals" description="A considered edit of new silhouettes, hand-finished details and pieces made to be worn beyond one season." action="View All" onAction={() => notify('Showing all new arrivals')} />
            <div className="products-grid">
              {products.map((product) => <ProductCard key={product.id} product={product} liked={wishlist.some(x => x.id === product.id)} onWish={() => toggleWish(product)} onAdd={() => addToBag(product)} />)}
            </div>
          </div>
        </section>

        <section className="story" id="story">
          <div className="story-media">
            <div className="story-art" aria-hidden="true"><span /><span /><span /></div>
            <div className="story-badge">THE HOUSE<br/><strong>INDULAVYA</strong></div>
          </div>
          <div className="story-copy">
            <div className="eyebrow">Our Philosophy</div>
            <h2>Rooted in heritage.<br/><em>Reimagined for today.</em></h2>
            <p>House of Indulavya begins where India's design heritage lives — in the hands of weavers, block printers, and embroiderers who have carried their craft across generations.</p>
            <p>We take that inheritance and give it a contemporary vocabulary: cleaner silhouettes, quieter palettes, and a fit built for the way our customer actually moves through her day.</p>
            <button className="button light" onClick={() => scrollTo('craft')}>Discover Our Story <Icon name="arrow" size={16}/></button>
          </div>
        </section>

        <section className="section craft" id="craft">
          <div className="wrap">
            <SectionHead eyebrow="Artisan Techniques" title="The Art Behind the Craft" description="Every House of Indulavya piece begins with a technique passed down, not manufactured." />
            <div className="craft-grid">
              {crafts.map(([title, text, tone]) => (
                <article className="craft-card" key={title}>
                  <div className={`craft-media ${tone}`}><div className="craft-symbol" /></div>
                  <h3>{title}</h3><p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-break">
          <div className="quote-thread" />
          <blockquote>“Clothing should carry a memory of where it came from — and still feel entirely of this moment.”</blockquote>
          <cite>— The House of Indulavya Design Studio</cite>
        </section>

        <section className="newsletter">
          <div className="newsletter-inner">
            <div className="eyebrow">Private Access</div>
            <h2>Join the House</h2>
            <p>{subscribed ? 'You are on the list. Welcome to the House.' : 'New collections, artisan stories, and early access — delivered occasionally, never often.'}</p>
            {!subscribed && <form className="nl-form" onSubmit={subscribe}><input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Your email address" aria-label="Email address" required/><button>Subscribe <Icon name="arrow" size={14}/></button></form>}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand"><div className="footer-name">Indulavya</div><p>A modern Indian fashion house — heritage craftsmanship, contemporary silhouettes.</p></div>
            <FooterCol title="Shop" links={['Heritage Edit','Contemporary Edit','Festive Edit','Wedding Edit']} onClick={notify}/>
            <FooterCol title="House" links={['Our Story','Craftsmanship','Sustainability','Journal']} onClick={notify}/>
            <FooterCol title="Support" links={['Size Guide','Shipping','Returns','Contact']} onClick={notify}/>
            <FooterCol title="Stay Connected" links={['Instagram','Pinterest','WhatsApp']} onClick={notify}/>
          </div>
          <div className="footer-bottom"><span>© 2026 House of Indulavya. All rights reserved.</span><span>Privacy · Terms · Made in India</span></div>
        </div>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <button onClick={() => window.scrollTo({top:0, behavior:'smooth'})}><Icon name="home"/><span>Home</span></button>
        <button onClick={() => scrollTo('new-arrivals')}><Icon name="bag"/><span>Shop</span></button>
        <button onClick={() => setSearchOpen(true)}><Icon name="search"/><span>Search</span></button>
        <button onClick={() => notify(`${wishlistCount} saved item${wishlistCount === 1 ? '' : 's'}`)}><Icon name="heart"/><span>Wishlist</span></button>
        <button onClick={() => setBagOpen(true)}><Icon name="bag"/><span>Bag{cartCount ? ` (${cartCount})` : ''}</span></button>
      </nav>

      {menuOpen && <Overlay className="mobile-menu" onClose={() => setMenuOpen(false)}>
        <div className="menu-head"><span>MENU</span><button className="icon-button" onClick={() => setMenuOpen(false)}><Icon name="close"/></button></div>
        <div className="menu-links"><button onClick={() => scrollTo('collections')}>Shop</button><button onClick={() => scrollTo('collections')}>Collections</button><button onClick={() => scrollTo('new-arrivals')}>New Arrivals</button><button onClick={() => scrollTo('craft')}>Craft</button><button onClick={() => scrollTo('story')}>Our Story</button></div>
        <div className="menu-note">Heritage craftsmanship.<br/><em>Modern Indian expression.</em></div>
      </Overlay>}

      {searchOpen && <Overlay className="search-panel" onClose={() => setSearchOpen(false)}>
        <div className="search-top"><span>SEARCH THE HOUSE</span><button className="icon-button" onClick={() => setSearchOpen(false)}><Icon name="close"/></button></div>
        <div className="search-field"><Icon name="search" size={24}/><input autoFocus placeholder="Search sarees, kurtas, festive..." onKeyDown={e => e.key === 'Enter' && notify(`Searching for “${e.currentTarget.value}”`)}/></div>
        <div className="search-suggestions"><span>Popular</span><button onClick={() => notify('Searching Festive Edit')}>Festive Edit</button><button onClick={() => notify('Searching Handwoven')}>Handwoven</button><button onClick={() => notify('Searching Sarees')}>Sarees</button><button onClick={() => notify('Searching Embroidery')}>Embroidery</button></div>
      </Overlay>}

      {bagOpen && <div className="drawer-backdrop" onClick={() => setBagOpen(false)}><aside className="bag-drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-head"><div><span className="eyebrow">Your Selection</span><h2>Your Bag <small>{cartCount}</small></h2></div><button className="icon-button" onClick={() => setBagOpen(false)}><Icon name="close"/></button></div>
        {cart.length === 0 ? <div className="empty-bag"><div className="empty-icon"><Icon name="bag" size={28}/></div><h3>Your bag is waiting.</h3><p>Add a piece from the new arrivals and make it yours.</p><button className="button solid" onClick={() => {setBagOpen(false); scrollTo('new-arrivals')}}>Explore New Arrivals</button></div> : <>
          <div className="bag-items">{cart.map((item, i) => <div className="bag-item" key={`${item.id}-${i}`}><div className={`bag-thumb ${item.tone}`} /><div><strong>{item.name}</strong><span>₹{item.price.toLocaleString('en-IN')}</span></div></div>)}</div>
          <div className="bag-summary"><div><span>Subtotal</span><strong>₹{cartTotal.toLocaleString('en-IN')}</strong></div><small>Shipping calculated at checkout.</small><button className="button solid" onClick={() => notify('Checkout is ready to connect')}>Proceed to Checkout <Icon name="arrow" size={16}/></button></div>
        </>}
      </aside></div>}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

function Badge({ count }) { return count > 0 ? <span className="count-badge">{count}</span> : null; }
function SectionHead({ eyebrow, title, description, action, onAction }) { return <div className="section-head"><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2></div><div className="head-side"><p>{description}</p>{action && <button className="view-all" onClick={onAction}>{action} <Icon name="arrow" size={14}/></button>}</div></div>; }
function ProductCard({ product, liked, onWish, onAdd }) { const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null; return <article className="product-card"><div className="product-media"><span className="product-badge">{product.badge}</span><button className={`wish-button ${liked ? 'liked' : ''}`} onClick={onWish} aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}><Icon name="heart" size={17}/></button><div className={`product-swatch primary ${product.tone}`} /><div className={`product-swatch alternate ${product.alt}`} /><button className="quick-add" onClick={onAdd}>Quick Add <Icon name="plus" size={14}/></button></div><div className="product-name">{product.name}</div><div className="product-price"><strong>₹{product.price.toLocaleString('en-IN')}</strong>{product.oldPrice && <><del>₹{product.oldPrice.toLocaleString('en-IN')}</del><span>{discount}% off</span></>}</div></article>; }
function FooterCol({ title, links, onClick }) { return <div><h4>{title}</h4><ul>{links.map(x => <li key={x}><button onClick={() => onClick(`${x} — page ready to connect`)}>{x}</button></li>)}</ul></div>; }
function Overlay({ children, className = '', onClose }) { return <div className={`overlay ${className}`} onClick={e => e.target === e.currentTarget && onClose()}>{children}</div>; }

createRoot(document.getElementById('root')).render(<App />);
