import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, MessageCircle, ShieldAlert } from 'lucide-react';
import { CartItem, Language, PharmacyProduct, ProductCategory } from '../types/vet';
import { DOCTORS, UI_COPY } from '../data/translations';

interface PharmacyStoreSectionProps {
  products: PharmacyProduct[];
  lang: Language;
  cart: CartItem[];
  onAddToCart: (product: PharmacyProduct) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
}

const PRODUCT_CATEGORIES: { id: ProductCategory | 'all'; label: Record<Language, string> }[] = [
  { id: 'all', label: { en: 'All Supplies', ur: 'تمام اشیاء', ps: 'ټول توکي' } },
  { id: 'supplements', label: { en: 'Nutrition & Electrolytes', ur: 'غذائی سپلیمنٹس', ps: 'تغذیه او الکترولایټونه' } },
  { id: 'vaccines', label: { en: 'Cold-Chain Vaccines', ur: 'ویکسینز', ps: 'واکسینونه' } },
  { id: 'dewormers', label: { en: 'Vet-Assessed Dewormers', ur: 'کرم کش ادویات', ps: 'چنجي ضد درمل' } },
  { id: 'wound_hygiene', label: { en: 'Antiseptics & Teat Care', ur: 'جراثیم کش اور صفائی', ps: 'ضدعفوني توکي' } },
  { id: 'diagnostics', label: { en: 'Farm Diagnostic Kits', ur: 'فارم ٹیسٹ کٹس', ps: 'معاینې کټونه' } },
];

export const PharmacyStoreSection: React.FC<PharmacyStoreSectionProps> = ({
  products,
  lang,
  cart,
  onAddToCart,
  onUpdateQty,
  onRemoveFromCart,
  onClearCart,
}) => {
  const t = UI_COPY[lang];
  const [catFilter, setCatFilter] = useState<ProductCategory | 'all'>('all');
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts = products.filter(
    (p) => p.published && (catFilter === 'all' || p.category === catFilter)
  );

  const totalPkr = cart.reduce((acc, item) => acc + item.product.pricePkr * item.quantity, 0);
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const buildStoreWhatsAppHref = (whatsappNum: string) => {
    const lines = cart.map(
      (item) =>
        `- ${item.product.name.en} (${item.product.unit}) x ${item.quantity} = PKR ${(
          item.product.pricePkr * item.quantity
        ).toLocaleString()}`
    );
    const text = `Assalam-o-Alaikum Adil Veterinary Store, I would like to inquire/order the following veterinary items (and confirm vet guidance where required):\n${lines.join(
      '\n'
    )}\nEstimated Total: PKR ${totalPkr.toLocaleString()}`;
    return `https://wa.me/${whatsappNum}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.pharmacyTitle}</h2>
          <p className="text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
            {t.pharmacySubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCartOpen((o) => !o)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>
            {t.orderListButton} ({totalCount})
          </span>
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCatFilter(cat.id)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              catFilter === cat.id
                ? 'bg-emerald-700 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat.label[lang]}
          </button>
        ))}
      </div>

      {/* Interactive Order Drawer / Summary Panel */}
      {cartOpen && (
        <div className="mb-8 bg-sky-50 border border-sky-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              {t.orderListButton} ({totalCount})
            </h3>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs text-rose-700 hover:underline"
              >
                Clear List
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <p className="text-sm text-slate-600">
              Your order list is empty. Add supportive care supplies or request a vet-assessed vaccine/dewormer below.
            </p>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {item.product.name[lang]}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.product.unit} · PKR {item.product.pricePkr.toLocaleString()}
                      {item.product.requiresVetPrescription && ` · ${t.rxRequiredBadge}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => onUpdateQty(item.product.id, -1)}
                        className="p-2 text-slate-700 hover:bg-slate-200 rounded-l-lg"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-sm font-mono-tabular font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => onUpdateQty(item.product.id, 1)}
                        className="p-2 text-slate-700 hover:bg-slate-200 rounded-r-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="font-mono-tabular text-sm font-bold text-slate-900 min-w-[90px] text-right">
                      PKR {(item.product.pricePkr * item.quantity).toLocaleString()}
                    </span>
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => onRemoveFromCart(item.product.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-sky-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-600">Estimated Total</p>
                  <p className="font-mono-tabular text-2xl font-bold text-slate-900">
                    PKR {totalPkr.toLocaleString()}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {DOCTORS.map((docItem) => (
                    <a
                      key={docItem.id}
                      href={buildStoreWhatsAppHref(docItem.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm via WhatsApp ({docItem.name.en})</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProducts.map((product) => (
          <article
            key={product.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="h-48 bg-slate-100 border-b border-slate-100 overflow-hidden">
                <img
                  src={product.imageUrl || '/src/assets/images/pharmacy_vet_supplies_1797010142685.jpg'}
                  alt={product.name[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs mb-2">
                  <span
                    className={
                      product.requiresVetPrescription
                        ? 'font-semibold text-amber-800 flex items-center gap-1'
                        : 'font-semibold text-emerald-800'
                    }
                  >
                    {product.requiresVetPrescription && <ShieldAlert className="w-3.5 h-3.5" />}
                    {product.requiresVetPrescription ? t.rxRequiredBadge : t.otcCareBadge}
                  </span>
                  <span className="text-slate-500">
                    {product.inStock ? t.inStockText : t.outOfStockText}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">{product.name[lang]}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {product.description[lang]}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {product.usageSafetyNote[lang]}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono-tabular text-base font-bold text-slate-900">
                  PKR {product.pricePkr.toLocaleString()}
                </p>
                <p className="text-xs text-slate-500">{product.unit}</p>
              </div>
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  onAddToCart(product);
                  setCartOpen(true);
                }}
                className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:bg-slate-300 transition-colors whitespace-nowrap"
              >
                {t.addToInquiryCart}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
