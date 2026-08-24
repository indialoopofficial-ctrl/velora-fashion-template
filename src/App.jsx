
import React, { useMemo, useState } from "react";
import {
  ArrowRight, Check, ChevronDown, Heart, Menu, Minus, Plus,
  Search, ShoppingBag, Star, Truck, X, ShieldCheck, RotateCcw
} from "lucide-react";

const products = [
  {id:1,name:"Sculpted Linen Blazer",price:7490,old:8990,tag:"NEW",img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Silk Column Dress",price:8990,old:10990,tag:"BESTSELLER",img:"https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"Structured Leather Bag",price:6490,old:null,tag:"LIMITED",img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Tailored Wide-Leg Trousers",price:5290,old:6290,tag:"NEW",img:"https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85"},
];

const categories = [
  {name:"The New Edit",img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85"},
  {name:"Tailoring",img:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1100&q=85"},
  {name:"Accessories",img:"https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1100&q=85"},
];

function App(){
  const [menuOpen,setMenuOpen]=useState(false);
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [wish,setWish]=useState([]);
  const [faq,setFaq]=useState(0);

  const total = useMemo(()=>cart.reduce((s,i)=>s+i.price*i.qty,0),[cart]);

  const addToCart=(p)=>{
    setCart(c=>{
      const f=c.find(x=>x.id===p.id);
      return f?c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...c,{...p,qty:1}]
    });
    setCartOpen(true);
  };

  const changeQty=(id,d)=>setCart(c=>c.map(x=>x.id===id?{...x,qty:Math.max(1,x.qty+d)}:x));
  const remove=(id)=>setCart(c=>c.filter(x=>x.id!==id));
  const toggleWish=(id)=>setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);

  return <div className="app">
    <div className="announce">COMPLIMENTARY SHIPPING ON ORDERS OVER ₹5,000 <span>•</span> EASY 7-DAY RETURNS</div>

    <header>
      <button className="iconBtn mobile" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
      <a className="logo" href="#home">VELORA</a>
      <nav className={menuOpen?"open":""}>
        <a href="#new" onClick={()=>setMenuOpen(false)}>New In</a>
        <a href="#shop" onClick={()=>setMenuOpen(false)}>Shop</a>
        <a href="#story" onClick={()=>setMenuOpen(false)}>Our Story</a>
        <a href="#journal" onClick={()=>setMenuOpen(false)}>Journal</a>
      </nav>
      <div className="tools">
        <button className="iconBtn desktop"><Search/></button>
        <button className="iconBtn desktop"><Heart/></button>
        <button className="iconBtn cartBtn" onClick={()=>setCartOpen(true)}><ShoppingBag/><b>{cart.reduce((s,i)=>s+i.qty,0)}</b></button>
      </div>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="heroOverlay"/>
        <div className="heroCopy">
          <div className="kicker">AUTUMN / WINTER 2026</div>
          <h1>Quiet luxury,<br/><em>made to last.</em></h1>
          <p>Modern silhouettes, considered details and elevated essentials designed for everyday confidence.</p>
          <a href="#shop" className="btn light">Shop the collection <ArrowRight/></a>
        </div>
        <div className="heroNote"><span>01</span><b>THE NEW EDIT</b><p>Refined essentials in soft neutrals and sculpted forms.</p></div>
      </section>

      <section id="new" className="section categories">
        <div className="sectionHead">
          <div><div className="kicker dark">CURATED FOR NOW</div><h2>Discover the collection.</h2></div>
          <a href="#shop">Shop all <ArrowRight/></a>
        </div>
        <div className="catGrid">{categories.map((c,i)=><article key={c.name} className={i===0?"large":""}>
          <img src={c.img} alt={c.name}/>
          <div className="catShade"/>
          <div className="catText"><small>0{i+1}</small><h3>{c.name}</h3><span>Explore <ArrowRight/></span></div>
        </article>)}</div>
      </section>

      <section id="shop" className="section shop">
        <div className="sectionHead">
          <div><div className="kicker dark">BESTSELLERS</div><h2>Pieces you’ll reach for often.</h2></div>
          <p>Timeless staples designed to work harder in your wardrobe.</p>
        </div>
        <div className="productGrid">{products.map(p=><article className="product" key={p.id}>
          <div className="productImg">
            <img src={p.img} alt={p.name}/>
            <span className="tag">{p.tag}</span>
            <button className={wish.includes(p.id)?"wish active":"wish"} onClick={()=>toggleWish(p.id)}><Heart fill={wish.includes(p.id)?"currentColor":"none"}/></button>
            <button className="quickAdd" onClick={()=>addToCart(p)}>Quick add <Plus/></button>
          </div>
          <div className="productInfo">
            <h3>{p.name}</h3>
            <div><strong>₹{p.price.toLocaleString("en-IN")}</strong>{p.old&&<del>₹{p.old.toLocaleString("en-IN")}</del>}</div>
          </div>
        </article>)}</div>
      </section>

      <section id="story" className="story">
        <div className="storyImage"><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1300&q=85" alt="Velora fashion"/></div>
        <div className="storyCopy">
          <div className="kicker dark">THE VELORA PHILOSOPHY</div>
          <h2>Less noise.<br/>More intention.</h2>
          <p>Velora is built around a simple idea: buy fewer, better pieces. We focus on enduring shapes, thoughtful fabrics and details that feel relevant beyond a single season.</p>
          <div className="values">
            <div><Check/><span><b>Considered design</b><small>Purposeful silhouettes and practical details.</small></span></div>
            <div><Check/><span><b>Premium materials</b><small>Selected for feel, structure and longevity.</small></span></div>
            <div><Check/><span><b>Made to rewear</b><small>Versatile pieces designed for repeat styling.</small></span></div>
          </div>
          <a className="textLink" href="#journal">Read our story <ArrowRight/></a>
        </div>
      </section>

      <section id="journal" className="section editorial">
        <div className="editorialCard">
          <div><div className="kicker">THE JOURNAL</div><h2>How to build a refined capsule wardrobe.</h2><p>Five simple principles for creating a closet that feels cohesive, versatile and completely your own.</p><a className="btn darkBtn" href="#faq">Read the story <ArrowRight/></a></div>
        </div>
      </section>

      <section className="benefits">
        <div><Truck/><span><b>Complimentary shipping</b><small>On orders over ₹5,000</small></span></div>
        <div><RotateCcw/><span><b>Easy returns</b><small>7-day return window</small></span></div>
        <div><ShieldCheck/><span><b>Secure checkout</b><small>Protected payment experience</small></span></div>
        <div><Star/><span><b>Premium quality</b><small>Designed with care</small></span></div>
      </section>

      <section id="faq" className="section faq">
        <div><div className="kicker dark">FAQ</div><h2>Questions, answered.</h2><p>This template includes a polished ecommerce frontend. Connect your preferred commerce backend or payment provider for production use.</p></div>
        <div className="faqList">
          {[
            ["Is the cart functional?","Yes. The demo cart works on the frontend, including quantity changes and order totals."],
            ["Does checkout take real payments?","No. Checkout is intentionally a demo. Connect Shopify, Stripe, Razorpay or another backend for real orders."],
            ["Can I change the colors and products?","Yes. Products, text, pricing and styling are easy to customize in React and CSS."],
            ["Is it responsive?","Yes. The entire storefront is optimized for mobile, tablet and desktop layouts."]
          ].map(([q,a],i)=><div className={"faqItem "+(faq===i?"open":"")} onClick={()=>setFaq(faq===i?-1:i)} key={q}>
            <button><span>{q}</span><ChevronDown/></button>{faq===i&&<p>{a}</p>}
          </div>)}
        </div>
      </section>
    </main>

    <footer>
      <div className="footerBrand"><a className="logo">VELORA</a><p>Elevated essentials for modern wardrobes.</p></div>
      <div className="footerLinks"><span><b>Shop</b><a href="#new">New In</a><a href="#shop">Bestsellers</a><a href="#shop">Accessories</a></span><span><b>About</b><a href="#story">Our Story</a><a href="#journal">Journal</a><a href="#faq">FAQ</a></span><span><b>Customer Care</b><a href="#faq">Shipping</a><a href="#faq">Returns</a><a href="#faq">Contact</a></span></div>
      <div className="footerBottom"><span>© 2026 Velora. Template demo.</span><span>React • Vite • Responsive</span></div>
    </footer>

    {cartOpen&&<div className="drawerWrap" onMouseDown={()=>setCartOpen(false)}>
      <aside className="drawer" onMouseDown={e=>e.stopPropagation()}>
        <div className="drawerHead"><div><small>YOUR BAG</small><h3>{cart.length?"Selected pieces":"Your bag is empty"}</h3></div><button onClick={()=>setCartOpen(false)}><X/></button></div>
        <div className="cartItems">
          {cart.length===0?<div className="empty"><ShoppingBag/><p>Add something beautiful to get started.</p><button className="btn darkBtn" onClick={()=>setCartOpen(false)}>Continue shopping</button></div>:
          cart.map(i=><div className="cartItem" key={i.id}><img src={i.img}/><div><b>{i.name}</b><small>₹{i.price.toLocaleString("en-IN")}</small><div className="qty"><button onClick={()=>changeQty(i.id,-1)}><Minus/></button><span>{i.qty}</span><button onClick={()=>changeQty(i.id,1)}><Plus/></button></div><button className="remove" onClick={()=>remove(i.id)}>Remove</button></div></div>)}
        </div>
        {cart.length>0&&<div className="cartFoot"><div><span>Subtotal</span><b>₹{total.toLocaleString("en-IN")}</b></div><p>Shipping and taxes calculated at checkout.</p><button className="checkout">Checkout — Demo</button></div>}
      </aside>
    </div>}
  </div>
}
export default App;
