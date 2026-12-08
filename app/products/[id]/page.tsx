import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Footer, SiteHeader } from "../../components/experience/ApexExperience";
import { PRODUCT_CATEGORIES } from "../../data/apexData";
import { PRODUCT_VISUALS } from "../../data/visualAssets";


export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map(product => ({ id: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCT_CATEGORIES.find(item => item.id === id);
  return { title: product?.title ?? "Product range", description: product?.description };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = PRODUCT_CATEGORIES.findIndex(item => item.id === id);
  if (index < 0) notFound();
  const product = PRODUCT_CATEGORIES[index];
  const visual = PRODUCT_VISUALS[index];
  const related = PRODUCT_CATEGORIES.filter(item => item.id !== id).slice(0, 3);
  return <><SiteHeader/><main><section className="product-detail-hero section-shell"><div className="product-detail-intro"><Link className="back-link" href="/products"><ArrowLeft size={16}/> All product ranges</Link><p className="eyebrow"><span className="eyebrow-mark"/> APEX RANGE / {product.index}</p><h1>{product.title}</h1><p>{product.description}</p><div className="detail-cta-row"><Link className="action" href={`/contact?product=${encodeURIComponent(product.title)}`}>Enquire about this range <ArrowUpRight size={18}/></Link></div></div><div className="product-detail-image"><Image src={visual.src} alt={visual.alt} fill priority sizes="(max-width: 800px) 100vw, 50vw"/></div></section><section className="product-facts section-shell"><div><p className="eyebrow"><span className="eyebrow-mark"/> PRODUCT INFORMATION</p><h2>Purpose built<br/><em>for application.</em></h2></div><div className="fact-groups"><div><h3>Available grades / types</h3><ul>{product.viscosityGrades.map(grade=><li key={grade}>{grade}</li>)}</ul></div><div><h3>Applications</h3><ul>{product.applications.map(application=><li key={application}>{application}</li>)}</ul></div><div><h3>Range information</h3><ul>{product.specifications.map(spec=><li key={spec}>{spec}</li>)}</ul></div><p className="fact-note">Range information is a category overview. Confirm the precise product grade, approvals, packaging and technical data with the Apex team before purchase or use.</p></div></section><section className="related section-shell"><p className="eyebrow"><span className="eyebrow-mark"/> KEEP EXPLORING</p><h2>Related ranges.</h2>{related.map(item=><Link href={`/products/${item.id}`} key={item.id}><span>{item.index}</span><strong>{item.title}</strong><ArrowUpRight size={22}/></Link>)}</section></main><Footer/></>;
}
