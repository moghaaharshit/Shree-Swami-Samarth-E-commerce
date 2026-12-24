import Link from "next/link";
import { PRODUCTS } from "@/data/site";

/**
 * Server-rendered, keyword-rich information section for the home page.
 * It helps Google understand the gaushala, its location and every product.
 */
export default function SeoContent() {
  return (
    <section className="seo-section" id="gaushala-info" aria-labelledby="seo-title">
      <div className="container seo-container">
        <h2 id="seo-title" className="seo-title">
          श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा – शुद्ध गोमय व गौउत्पादने ऑनलाइन
        </h2>

        <p className="seo-lead">
          श्री स्वामी समर्थ गौशाळा, लावणगेरे (ता. सातारा, जि. सातारा, महाराष्ट्र) ही गोमाता सेवेत
          समर्पित गौशाळा आहे. येथे शुद्ध गोमयापासून गोवऱ्या, गावठी शेणी, श्मशानभूमी शेणी,
          औषधी गोमय चप्पल, तसेच गौशाळेतील देशी गाईंच्या दुधापासून शुद्ध देशी गायीचे तूप,
          भीमसेनी कपूर, अखंड तांदूळ व हवन कुंड समिधा तयार केली जातात. सर्व उत्पादने
          ऑनलाइन ऑर्डर करता येतात आणि संपूर्ण भारतात डिलिव्हरी मिळते.
        </p>

        <div className="seo-grid">
          <article className="seo-card">
            <h3>गोवऱ्या व शेणी – हवन, पूजा व अग्निहोत्रासाठी</h3>
            <p>
              शुद्ध गोमयापासून तयार चौकोनी व आयताकृती गोवऱ्या (बिस्किट), ८ इंच, ६ इंच,
              ४ इंच, ३ इंच व २.५ इंच गोल गोवऱ्या पॅक व गोणीत उपलब्ध आहेत. गावठी शेणी
              (भाकरी शेणी) पारंपरिक चूल व होळीसाठी, तर श्मशानभूमी शेणी श्मशानविधीसाठी
              वापरली जाते. हवन गोवऱ्या, यज्ञ व अग्निहोत्रासाठी ही उत्तम निवड आहे.
            </p>
            <p className="seo-links">
              <Link href="/products/gowcha-square">चौकोनी गोवऱ्या</Link>
              <Link href="/products/gowcha-rect">आयताकृती गोवऱ्या</Link>
              <Link href="/products/gol-8inch">८ इंच गोल गोवऱ्या</Link>
              <Link href="/products/sheni">गावठी शेणी</Link>
              <Link href="/products/smashan-sheni">श्मशानभूमी शेणी</Link>
            </p>
          </article>

          <article className="seo-card">
            <h3>तूप, कपूर, तांदूळ व हवन सामग्री</h3>
            <p>
              गौशाळेतील देशी गाईंच्या दुधापासून पारंपरिक पद्धतीने तयार शुद्ध देशी गायीचे तूप
              (₹३,००० प्रति किलो), शुद्ध भीमसेनी कपूर (₹२,५०० प्रति किलो), अखंड तांदूळ
              (₹३०० प्रति किलो) आणि हवन कुंड समिधा (₹२० प्रति पॅकेट) एकाच ठिकाणी मिळतात.
              पूजा सामग्री, आरती, गृहशांती व सत्यनारायण पूजेसाठी ही सर्व धार्मिक साहित्य
              ऑनलाइन ऑर्डर करता येते.
            </p>
            <p className="seo-links">
              <Link href="/products/ghee">शुद्ध देशी गायीचे तूप</Link>
              <Link href="/products/camphor">भीमसेनी कपूर</Link>
              <Link href="/products/rice">अखंड तांदूळ</Link>
              <Link href="/products/havan-samidhi">हवन कुंड समिधा</Link>
              <Link href="/products/gomay-chappal">औषधी गोमय चप्पल</Link>
            </p>
          </article>

          <article className="seo-card">
            <h3>सर्व उत्पादने एका नजरेत</h3>
            <ul className="seo-product-list">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link href={`/products/${product.slug}`}>
                    {product.name.mr}
                    {product.line2 ? ` ${product.line2.mr}` : ""}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="seo-card seo-card-en" lang="en">
            <h3>Shree Swami Samarth Gaushala, Lavangaon, Satara – Online Gau Products</h3>
            <p>
              Shree Swami Samarth Gaushala in Lavangaon, Satara, Maharashtra makes pure and
              natural cow dung and gau products. Buy cow dung cakes (gowri), gavthi sheni,
              shmashanbhoomi sheni, herbal gomay chappal, pure desi cow ghee, Bhimseni camphor,
              akhand rice and havan kund samidhi online. We deliver across India with Cash on
              Delivery and Online Payment (UPI).
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
