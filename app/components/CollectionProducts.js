"use client";

import { useMemo,useState } from "react";
import ProductCard from "./ProductCard";

export default function CollectionProducts({ products }) {
  const [sort,setSort]=useState("featured");
  const [query,setQuery]=useState("");
  const [filters,setFilters]=useState({caseSize:"All",material:"All",movement:"All",dial:"All",strap:"All",availability:"All",minPrice:"",maxPrice:""});
  const visible=useMemo(()=>{
    let result=products.filter((product)=>{
      const text=`${product.name} ${product.caseMaterial} ${product.dialColor} ${product.movementType} ${product.tags.join(" ")}`.toLowerCase();
      return (!query.trim()||text.includes(query.trim().toLowerCase()))
        && (filters.caseSize==="All"||product.caseSize===filters.caseSize)
        && (filters.material==="All"||product.caseMaterial===filters.material)
        && (filters.movement==="All"||product.movementType===filters.movement)
        && (filters.dial==="All"||product.dialColor===filters.dial)
        && (filters.strap==="All"||product.strapType===filters.strap)
        && (filters.availability==="All"||product.availability===filters.availability)
        && (!filters.minPrice||product.price>=Number(filters.minPrice))
        && (!filters.maxPrice||product.price<=Number(filters.maxPrice));
    });
    if(sort==="low")result=[...result].sort((a,b)=>a.price-b.price);
    if(sort==="high")result=[...result].sort((a,b)=>b.price-a.price);
    if(sort==="name")result=[...result].sort((a,b)=>a.name.localeCompare(b.name));
    if(sort==="new")result=[...result].sort((a,b)=>Number(b.isNew)-Number(a.isNew));
    if(sort==="bestselling")result=[...result].sort((a,b)=>Number(b.isBestSeller)-Number(a.isBestSeller));
    return result;
  },[products,query,sort,filters]);
  const reset=()=>{setQuery("");setFilters({caseSize:"All",material:"All",movement:"All",dial:"All",strap:"All",availability:"All",minPrice:"",maxPrice:""});};
  const select=(key,value)=>setFilters((current)=>({...current,[key]:value}));
  const unique=(field)=>[...new Set(products.map((product)=>product[field]))].filter(Boolean);
  return (
    <section className="collection-products" id="collection-pieces">
      <div className="collection-products-heading"><div><p className="eyebrow">The edit</p><h2>Timepieces to <em>consider.</em></h2></div><span>{visible.length} results</span></div>
      <div className="collection-filter-bar" aria-label="Filter timepieces">
        <label><span>Search</span><input type="search" value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Name or detail"/></label>
        <label><span>From (Rs)</span><input type="number" min="0" inputMode="numeric" value={filters.minPrice} onChange={(event)=>select("minPrice",event.target.value)} placeholder="Any"/></label>
        <label><span>To (Rs)</span><input type="number" min="0" inputMode="numeric" value={filters.maxPrice} onChange={(event)=>select("maxPrice",event.target.value)} placeholder="Any"/></label>
        <label><span>Case size</span><select value={filters.caseSize} onChange={(event)=>select("caseSize",event.target.value)}><option>All</option>{unique("caseSize").map((value)=><option key={value}>{value}</option>)}</select></label>
        <label><span>Case material</span><select value={filters.material} onChange={(event)=>select("material",event.target.value)}><option>All</option>{unique("caseMaterial").map((value)=><option key={value}>{value}</option>)}</select></label>
        <label><span>Movement</span><select value={filters.movement} onChange={(event)=>select("movement",event.target.value)}><option>All</option>{unique("movementType").map((value)=><option key={value}>{value}</option>)}</select></label>
        <label><span>Dial</span><select value={filters.dial} onChange={(event)=>select("dial",event.target.value)}><option>All</option>{unique("dialColor").map((value)=><option key={value}>{value}</option>)}</select></label>
        <label><span>Strap</span><select value={filters.strap} onChange={(event)=>select("strap",event.target.value)}><option>All</option>{unique("strapType").map((value)=><option key={value}>{value}</option>)}</select></label>
        <label><span>Availability</span><select value={filters.availability} onChange={(event)=>select("availability",event.target.value)}><option>All</option>{unique("availability").map((value)=><option key={value}>{value}</option>)}</select></label>
        <label><span>Sort</span><select value={sort} onChange={(event)=>setSort(event.target.value)}><option value="featured">Featured</option><option value="new">Newest</option><option value="low">Price low to high</option><option value="high">Price high to low</option><option value="name">Name A–Z</option><option value="bestselling">Best selling</option></select></label>
      </div>
      {visible.length?<div className="catalog-grid">{visible.map((product)=><ProductCard key={product.id} product={product}/>)}</div>:<div className="catalog-empty"><p className="eyebrow">No matches</p><h2>Refine the selection.</h2><button type="button" className="button button-gold" onClick={reset}>Reset filters</button></div>}
    </section>
  );
}
