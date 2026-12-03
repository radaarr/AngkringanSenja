import { useEffect, useMemo, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '@/components/ProductCard'
import { ErrorState } from '@/components/QueryState'
import { publicApi } from '@/services/publicApi'
import { useInView } from '@/hooks/useInView'
import type { Product } from '@/types/menu'
import type { ScrollCraftApi } from '@/scrollcraft-types'
import '@/scrollcraft-landing.css'

function FeaturedCard({ product, index }: { product: Product; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`h-full transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
      style={{ transitionDelay: inView ? `${index * 70}ms` : '0ms' }}
    >
      <ProductCard product={product} />
    </div>
  )
}

const CHAPTERS = [
  { id: 'hero', label: 'Beranda' },
  { id: 'senja', label: 'Senja' },
  { id: 'cerita', label: 'Cerita' },
  { id: 'menu', label: 'Menu' },
  { id: 'mengapa', label: 'Mengapa kami' },
  { id: 'cara-pesan', label: 'Cara memesan' },
  { id: 'pesan', label: 'Pesan' },
]

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<ScrollCraftApi | null>(null)
  const [activeChapter, setActiveChapter] = useState<string>('hero')

  const { data: featured = [], isLoading, isError: featuredError, refetch: refetchFeatured } = useQuery({
    queryKey: ['products', { featured: true }],
    queryFn: () => publicApi.products({ featured: true }),
  })
  const { data: all = [], isLoading: allLoading, isError: allError, refetch: refetchAll } = useQuery({
    queryKey: ['products', 'all-home'],
    queryFn: () => publicApi.products(),
  })
  const menuError = !featured.length && featuredError && allError

  const showcase = useMemo(() => (featured.length ? featured : all).slice(0, 6), [featured, all])

  // Mount scroll-craft engine on the landing root; tear down on unmount (StrictMode-safe).
  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof window === 'undefined' || !window.ScrollCraft) return
    const api = window.ScrollCraft.mount(root)
    apiRef.current = api
    const relayout = () => api.layout()
    if (document.fonts?.ready) void document.fonts.ready.then(() => { if (apiRef.current) api.layout() })
    window.addEventListener('load', relayout, { once: true })
    return () => {
      window.removeEventListener('load', relayout)
      api.destroy()
      apiRef.current = null
    }
  }, [])

  // Re-measure after async menu data changes.
  useEffect(() => {
    apiRef.current?.layout()
  }, [showcase.length, isLoading, allLoading])

  // Senja Lamp signature move: scroll-as-playhead over a persistent trace rail.
  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof window === 'undefined') return
    const rail = root.querySelector<HTMLElement>('.as-rail')
    if (!rail) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-sc-chapter]'))

    const setRailHeight = () => { rail.style.setProperty('--rail-h', `${rail.clientHeight}px`) }

    const update = () => {
      const doc = document.documentElement
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1)
      const p = Math.min(Math.max(window.scrollY / max, 0), 1)
      if (!reduce) rail.style.setProperty('--lamp-p', p.toFixed(4))
      // active chapter = last one whose top is above the mid-viewport line
      const mid = window.scrollY + window.innerHeight * 0.4
      let active = chapters[0]?.dataset.scChapter ?? 'hero'
      for (const c of chapters) {
        if (c.offsetTop <= mid) active = c.dataset.scChapter ?? active
      }
      setActiveChapter(active)
    }

    const onResize = () => { setRailHeight(); update() }
    setRailHeight()
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div ref={rootRef} className="as-landing">
      {/* persistent signature rail */}
      <nav className="as-rail" aria-hidden="true" data-sc-chapter-rail>
        <span className="as-rail__fill" />
        <span className="as-lamp" />
      </nav>

      {/* ===== Hero: title page + dimensional layered media (recognition) ===== */}
      <section
        id="hero"
        className="as-chapter"
        data-sc-act="flow"
        data-sc-chapter="hero"
        aria-label="Beranda"
      >
        <div className="as-chapter__inner as-hero">
          <div>
            <p className="as-eyebrow" data-sc-in>Angkringan Tradisional</p>
            <h1 className="sc-display sc-display--xl as-hero__title" data-sc-in>
              Hangatnya Malam, Nikmatnya Kebersamaan.
            </h1>
            <p className="sc-lede as-hero__lede" data-sc-in>
              Temukan nasi kucing, sate-satean, dan minuman hangat favoritmu. Kini pesan langsung dari meja lewat QR. Rasa tradisi, kemudahan masa kini.
            </p>
            <div className="as-meta" data-sc-in>
              <span><strong>{isLoading ? '...' : all.length}</strong> menu tersedia</span>
              <span><strong>QR</strong> pesan di meja</span>
              <span><strong>Lacak</strong> status pesanan</span>
            </div>
            <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }} data-sc-in>
              <Link className="as-btn as-btn--primary" to="/menu">Lihat Menu <ArrowRight size={16} aria-hidden="true" /></Link>
              <a className="as-btn as-btn--ghost" href="#cerita">Cerita Kami</a>
            </div>
          </div>

          {/* dimensional hero: independently moving planes */}
          <div className="as-stack" data-sc-reveal="up" data-sc-reveal-at="0 0.5">
            <div className="as-plane as-plane--bg" data-sc-parallax="-0.45" aria-hidden="true"><span className="as-grain" /></div>
            <div className="as-plane as-plane--mid" data-sc-parallax="-0.18">
              <img src="/hero/nasi-bakar.jpg" alt="Nasi bakar daun pisang hangat khas angkringan" width="800" height="600" loading="eager" />
            </div>
            <div className="as-plane as-plane--subject" data-sc-parallax="0.32">
              <img src="/hero/nasi-kucing.jpeg" alt="Nasi kucing porsi pas dengan sambal" width="800" height="600" loading="eager" />
            </div>
            <div className="as-plane as-plane--fg" data-sc-parallax="0.5" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ===== hard-cut intertitle (silence / longing) ===== */}
      <section id="senja" className="as-chapter as-intertitle" data-sc-act="flow" data-sc-chapter="senja" aria-label="Senja">
        <div className="as-chapter__inner">
          <p className="as-eyebrow" style={{ color: 'color-mix(in oklab, var(--sc-accent-ink) 70%, transparent)' }} data-sc-in>Senja</p>
          <h2 className="sc-display sc-display--lg" data-sc-in>Hangatnya malam, nikmatnya kebersamaan.</h2>
          <p className="sc-body" style={{ marginTop: '1rem', maxWidth: '52ch' }} data-sc-in>
            Angkringan Senja menjaga cita rasa khas angkringan, sambil membuat pengalaman itu lebih mudah dengan pemesanan digital langsung dari meja.
          </p>
        </div>
      </section>

      {/* ===== Cerita: dense asymmetric spread (curiosity -> trust) ===== */}
      <section id="cerita" className="as-chapter" data-sc-act="flow" data-sc-chapter="cerita" aria-label="Cerita Kami">
        <div className="as-chapter__inner as-spread">
          <div>
            <p className="as-eyebrow" data-sc-in>Cerita Kami</p>
            <h2 className="sc-display sc-display--md" style={{ marginTop: 0 }} data-sc-in>Rasa Tradisi, Kehangatan Setiap Malam</h2>
            <p className="sc-body" style={{ marginTop: '1rem' }} data-sc-in>
              Nasi kucing hangat, sate-satean, dan wedang yang menemani obrolan panjang. Kami menjaga rasa tradisional yang diracik setiap hari, kini mudah dipesan dari meja.
            </p>
            <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }} data-sc-in>
              <Link className="as-btn as-btn--primary" to="/menu">Jelajahi Menu <ArrowRight size={16} aria-hidden="true" /></Link>
              <a className="as-btn as-btn--ghost" href="#cara-pesan">Cara Memesan</a>
            </div>
            <dl className="as-trust" data-sc-in>
              <div className="as-trust__item"><dt className="as-eyebrow">Hangat & Autentik</dt><dd style={{ margin: 0 }}>Rasa tradisional yang diracik setiap hari.</dd></div>
              <div className="as-trust__item"><dt className="as-eyebrow">Pesan via QR</dt><dd style={{ margin: 0 }}>Scan QR di meja, pesan tanpa antre.</dd></div>
            </dl>
          </div>
          <div>
            <div className="as-spread__media" data-sc-parallax="-0.2"><img src="/hero/wedang-jahe.jpg" alt="Wedang jahe minuman hangat" width="800" height="600" loading="lazy" /></div>
            <div className="as-spread__media" data-sc-parallax="0.22"><img src="/hero/sate-telur-puyuh.jpg" alt="Sate telur puyuh" width="800" height="600" loading="lazy" /></div>
          </div>
        </div>
      </section>

      {/* ===== Menu (PEAK: appetite; real dishes; most scroll room) ===== */}
      <section id="menu" className="as-chapter" data-sc-act="flow" data-sc-chapter="menu" aria-label="Menu Unggulan" style={{ paddingBlock: 'clamp(5rem, 11vw, 10rem)' }}>
        <div className="as-chapter__inner">
          <p className="as-eyebrow" data-sc-in>Favorit</p>
          <h2 className="sc-display sc-display--lg" data-sc-cue="0 1 0 0" data-sc-kinetic="lines" style={{ marginTop: 0 }}>Menu Unggulan</h2>
          <p className="sc-body" style={{ marginTop: '1rem', maxWidth: '52ch' }} data-sc-in>
            Favorit pelanggan yang selalu menemani hangatnya malam. Siap dipesan dari meja atau dibawa pulang.
          </p>
          <div style={{ marginTop: '1.25rem' }} data-sc-in>
            <Link className="as-btn as-btn--ghost" to="/menu">Lihat semua menu <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>

          {menuError ? (
            <div className="as-menu-grid"><ErrorState message="Menu unggulan gagal dimuat." onRetry={() => { void refetchFeatured(); void refetchAll() }} /></div>
          ) : isLoading || allLoading ? (
            <div className="as-menu-grid" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="aspect-[4/3] animate-pulse rounded-card bg-cream-200" />)}
            </div>
          ) : showcase.length ? (
            <div className="as-menu-grid">
              {showcase.map((p, i) => <FeaturedCard key={p.id} product={p} index={i} />)}
            </div>
          ) : (
            <div className="as-menu-grid"><p>Menu unggulan segera hadir. <Link to="/menu" className="font-semibold underline">Lihat semua menu</Link>.</p></div>
          )}
        </div>
      </section>

      {/* ===== Mengapa kami (confidence; not identical icon cards) ===== */}
      <section id="mengapa" className="as-chapter" data-sc-act="flow" data-sc-chapter="mengapa" aria-label="Mengapa Kami">
        <div className="as-chapter__inner as-spread">
          <div>
            <p className="as-eyebrow" data-sc-in>Mengapa Kami</p>
            <h2 className="sc-display sc-display--md" style={{ marginTop: 0 }} data-sc-in>Cepat & Mudah, Tetap Hangat</h2>
            <p className="sc-body" style={{ marginTop: '1rem' }} data-sc-in>Tanpa ribet, pesananmu sampai ke dapur dan kamu bisa pantau statusnya.</p>
          </div>
          <div className="as-trust" data-sc-in>
            <div className="as-trust__item"><h3>Hangat & Autentik</h3><p className="sc-body">Rasa tradisional yang diracik setiap hari.</p></div>
            <div className="as-trust__item"><h3>Menu Variatif</h3><p className="sc-body">Nasi, sate-satean, hingga minuman hangat.</p></div>
            <div className="as-trust__item"><h3>Pesan via QR</h3><p className="sc-body">Scan QR di meja, pesan tanpa antre.</p></div>
            <div className="as-trust__item"><h3>Cepat & Mudah</h3><p className="sc-body">Pantau status pesanan dari halaman pelacakan.</p></div>
          </div>
        </div>
      </section>

      {/* ===== Cara memesan (clarity; three real steps; asymmetric) ===== */}
      <section id="cara-pesan" className="as-chapter" data-sc-act="flow" data-sc-chapter="cara-pesan" aria-label="Cara Memesan">
        <div className="as-chapter__inner">
          <p className="as-eyebrow" data-sc-in>Mudah & Cepat</p>
          <h2 className="sc-display sc-display--md" style={{ marginTop: 0 }} data-sc-in>Cara Memesan</h2>
          <p className="sc-body" style={{ marginTop: '1rem', maxWidth: '52ch' }} data-sc-in>Tiga langkah sederhana untuk menikmati sajian hangatmu.</p>
          <div className="as-steps">
            <div className="as-step" data-sc-in><div className="as-step__n">1</div><h3>Pilih Menu</h3><p className="sc-body">Jelajahi menu dan tambahkan favoritmu ke keranjang.</p></div>
            <div className="as-step" data-sc-in><div className="as-step__n">2</div><h3>Scan & Checkout</h3><p className="sc-body">Scan QR di meja (dine-in) atau pilih bawa pulang, lalu konfirmasi pesanan.</p></div>
            <div className="as-step" data-sc-in><div className="as-step__n">3</div><h3>Nikmati</h3><p className="sc-body">Pantau status pesanan dan nikmati sajian hangatmu.</p></div>
          </div>
        </div>
      </section>

      {/* ===== Close: resolve + hold; lamp settles on the CTA ===== */}
      <section id="pesan" className="as-chapter as-close" data-sc-act="flow" data-sc-chapter="pesan" aria-label="Pesan Sekarang">
        <div className="as-chapter__inner" style={{ textAlign: 'left' }}>
          <p className="as-eyebrow" style={{ color: 'color-mix(in oklab, var(--sc-accent-ink) 70%, transparent)' }} data-sc-in>Angkringan Senja</p>
          <h2 className="sc-display sc-display--lg" style={{ marginTop: 0 }} data-sc-in>Siap Menemani Malam Ini?</h2>
          <p className="sc-body" style={{ marginTop: '1rem', maxWidth: '52ch' }} data-sc-in>Pesan sekarang dan rasakan hangatnya kebersamaan di Angkringan Senja.</p>
          <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }} data-sc-in>
            <Link className="as-btn as-btn--primary" to="/menu">Pesan Sekarang <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="as-btn as-btn--ghost" to="/menu">Lihat Menu</Link>
          </div>
        </div>
      </section>

      {/* visually-hidden live region for active chapter (signature move a11y) */}
      <p className="sr-only" aria-live="polite">Bagian: {CHAPTERS.find(c => c.id === activeChapter)?.label ?? 'Beranda'}</p>
    </div>
  )
}
