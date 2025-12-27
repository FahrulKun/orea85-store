'use client'

import { useState, useRef } from 'react'
import { SnowEffect } from '@/components/SnowEffect'
import { GameAccountCard } from '@/components/GameAccountCard'
import { PurchaseModal } from '@/components/PurchaseModal'
import { DetailModal } from '@/components/DetailModal'
import { SellModal } from '@/components/SellModal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Gamepad2, Shield, Clock, Star, MessageCircle, Crown, Sparkles, Diamond, Award, Zap } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'

type GameType = 'all' | 'Mobile Legends' | 'Free Fire' | 'PUBG Mobile'

const gameAccounts = [
  {
    id: '1',
    game: 'Mobile Legends' as const,
    title: 'Mythic Glory 1000+ Points',
    rank: 'Mythic Glory',
    level: 75,
    heroes: 120,
    skins: 250,
    price: 8500000,
    originalPrice: 10000000,
    rare: true,
    verified: true,
  },
  {
    id: '2',
    game: 'Mobile Legends' as const,
    title: 'Epic Account All Skins',
    rank: 'Epic',
    level: 60,
    heroes: 100,
    skins: 400,
    price: 5500000,
    originalPrice: 7000000,
    rare: true,
    verified: true,
  },
  {
    id: '3',
    game: 'Mobile Legends' as const,
    title: 'Legend Starter Account',
    rank: 'Legend',
    level: 45,
    heroes: 80,
    skins: 150,
    price: 2500000,
    verified: true,
  },
  {
    id: '4',
    game: 'Free Fire' as const,
    title: 'Grandmaster Full Bundle',
    rank: 'Grandmaster',
    level: 85,
    heroes: 0,
    skins: 350,
    price: 3200000,
    originalPrice: 4000000,
    rare: true,
    verified: true,
  },
  {
    id: '5',
    game: 'Free Fire' as const,
    title: 'Heroic Account Elite Pass',
    rank: 'Heroic',
    level: 70,
    heroes: 0,
    skins: 200,
    price: 1800000,
    verified: true,
  },
  {
    id: '6',
    game: 'Free Fire' as const,
    title: 'Diamond Starter Pack',
    rank: 'Master',
    level: 40,
    heroes: 0,
    skins: 100,
    price: 900000,
  },
  {
    id: '7',
    game: 'PUBG Mobile' as const,
    title: 'Conqueror Full Legendary',
    rank: 'Conqueror',
    level: 100,
    heroes: 0,
    skins: 150,
    price: 7500000,
    originalPrice: 9000000,
    rare: true,
    verified: true,
  },
  {
    id: '8',
    game: 'PUBG Mobile' as const,
    title: 'Ace Elite Account',
    rank: 'Ace',
    level: 80,
    heroes: 0,
    skins: 100,
    price: 4200000,
    verified: true,
  },
  {
    id: '9',
    game: 'PUBG Mobile' as const,
    title: 'Diamond Starter Account',
    rank: 'Diamond',
    level: 50,
    heroes: 0,
    skins: 60,
    price: 2000000,
  },
]

export default function Home() {
  const [selectedGame, setSelectedGame] = useState<GameType>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false)
  const [detailModalOpen, setDetailModalOpen] = useState(false)
  const [sellModalOpen, setSellModalOpen] = useState(false)
  const [selectedAccount, setSelectedAccount] = useState<typeof gameAccounts[0] | null>(null)
  const accountsRef = useRef<HTMLDivElement>(null)

  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [0.8, 1])
  const headerBlur = useTransform(scrollY, [0, 100], [8, 20])

  const filteredAccounts = gameAccounts.filter((account) => {
    const matchesGame = selectedGame === 'all' || account.game === selectedGame
    const matchesSearch = account.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      account.rank.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesGame && matchesSearch
  })

  // Get promotional accounts (those with discount)
  const promoAccounts = gameAccounts.filter((account) => account.originalPrice && account.originalPrice > account.price)

  const handlePromoClick = () => {
    // Scroll to accounts section
    accountsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // Filter to show only promo accounts
    setSearchQuery('')
    setSelectedGame('all')
  }

  const handleBuyClick = (account: typeof gameAccounts[0]) => {
    setSelectedAccount(account)
    setPurchaseModalOpen(true)
  }

  const handleDetailClick = (account: typeof gameAccounts[0]) => {
    setSelectedAccount(account)
    setDetailModalOpen(true)
  }

  const handleSellClick = () => {
    setSellModalOpen(true)
  }

  return (
    <div className="min-h-screen luxury-bg-gradient relative overflow-hidden">
      <SnowEffect />

      {/* Navigation */}
      <motion.nav
        style={{
          backgroundColor: `rgba(8, 8, 8, ${headerOpacity.get()})`,
          backdropFilter: `blur(${headerBlur.get()}px)`,
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-gold/20"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Crown className="w-10 h-10 text-gold animate-float" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full animate-gold-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold luxury-text-gradient tracking-tight">
                  OREA85
                </h1>
                <p className="text-xs text-muted-foreground tracking-widest uppercase">STORE</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-foreground hover:text-gold transition-colors font-medium">Beranda</a>
              <a href="#games" className="text-foreground hover:text-gold transition-colors font-medium">Games</a>
              <a href="#accounts" className="text-foreground hover:text-gold transition-colors font-medium">Akun</a>
              <a href="#contact" className="text-foreground hover:text-gold transition-colors font-medium">Kontak</a>
            </div>
            <Button
              onClick={handlePromoClick}
              className="gold-gradient text-background font-bold gold-glow-strong animate-gold-pulse"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Promo
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-40 pb-24 px-4 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Badge className="mb-6 gold-gradient text-background font-bold px-4 py-2 gold-glow border-0">
              <Diamond className="w-4 h-4 mr-2" />
              Premium Game Account Store
            </Badge>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="luxury-text-gradient">OREA85</span>
              <br />
              <span className="text-foreground">STORE</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              Platform jual beli akun game terpercaya dengan jaminan keamanan 100%.
              Temukan akun game impian Anda: <span className="text-gold font-semibold">Mobile Legends, Free Fire, dan PUBG Mobile</span>
              dengan harga terbaik.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button
                onClick={handlePromoClick}
                size="lg"
                className="gold-gradient text-background font-bold px-10 py-7 text-xl gold-glow-strong hover:scale-105 transition-transform"
              >
                <Gamepad2 className="w-6 h-6 mr-3" />
                Jelajahi Akun
              </Button>
              <Button size="lg" variant="outline" className="border-gold/40 text-gold hover:bg-gold/10 hover:border-gold px-10 py-7 text-xl font-medium">
                <MessageCircle className="w-6 h-6 mr-3" />
                Hubungi Kami
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="luxury-card p-6 rounded-xl"
            >
              <div className="text-4xl md:text-5xl font-bold luxury-text-gradient mb-2">500+</div>
              <div className="text-sm text-muted-foreground font-medium">Akun Premium</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="luxury-card p-6 rounded-xl"
            >
              <div className="text-4xl md:text-5xl font-bold luxury-text-gradient mb-2">1000+</div>
              <div className="text-sm text-muted-foreground font-medium">Transaksi Sukses</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="luxury-card p-6 rounded-xl"
            >
              <div className="text-4xl md:text-5xl font-bold luxury-text-gradient mb-2">4.9</div>
              <div className="text-sm text-muted-foreground font-medium">Rating Pelanggan</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="luxury-card p-6 rounded-xl"
            >
              <div className="text-4xl md:text-5xl font-bold luxury-text-gradient mb-2">24/7</div>
              <div className="text-sm text-muted-foreground font-medium">Support VIP</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/5 to-transparent" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gold/20 text-gold border-gold/30">KENAPA KAMI?</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Layanan <span className="luxury-text-gradient">Premium</span> untuk Anda
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Kami menyediakan layanan terbaik dengan standar kualitas tertinggi
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="luxury-card p-8 rounded-2xl text-center group"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gold/20 to-gold/5 rounded-2xl flex items-center justify-center group-hover:gold-glow transition-all duration-300">
                <Shield className="w-10 h-10 text-gold" />
              </div>
              <h3 className="text-2xl font-bold mb-3 luxury-text-gradient">100% Aman</h3>
              <p className="text-muted-foreground leading-relaxed">
                Semua akun terverifikasi dan dilindungi garansi transaksi penuh
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="luxury-card p-8 rounded-2xl text-center group"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gold/20 to-gold/5 rounded-2xl flex items-center justify-center group-hover:gold-glow transition-all duration-300">
                <Zap className="w-10 h-10 text-gold" />
              </div>
              <h3 className="text-2xl font-bold mb-3 luxury-text-gradient">Proses Kilat</h3>
              <p className="text-muted-foreground leading-relaxed">
                Transaksi diproses dalam waktu kurang dari 15 menit
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="luxury-card p-8 rounded-2xl text-center group"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gold/20 to-gold/5 rounded-2xl flex items-center justify-center group-hover:gold-glow transition-all duration-300">
                <Award className="w-10 h-10 text-gold" />
              </div>
              <h3 className="text-2xl font-bold mb-3 luxury-text-gradient">Kualitas Elite</h3>
              <p className="text-muted-foreground leading-relaxed">
                Hanya akun berkualitas tinggi dengan koleksi premium
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Game Categories & Accounts */}
      <section id="games" className="py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gold/20 text-gold border-gold/30">KOLEKSI</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Pilih <span className="luxury-text-gradient">Game</span> Favorit Anda
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Jelajahi berbagai akun game premium dengan koleksi eksklusif
            </p>
          </div>

          {/* Game Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button
              variant={selectedGame === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedGame('all')}
              className={
                selectedGame === 'all'
                  ? 'gold-gradient text-background font-bold px-8 gold-glow-strong'
                  : 'border-gold/30 text-foreground hover:bg-gold/10 hover:border-gold px-8'
              }
            >
              Semua Game
            </Button>
            <Button
              variant={selectedGame === 'Mobile Legends' ? 'default' : 'outline'}
              onClick={() => setSelectedGame('Mobile Legends')}
              className={
                selectedGame === 'Mobile Legends'
                  ? 'gold-gradient text-background font-bold px-8 gold-glow-strong'
                  : 'border-gold/30 text-foreground hover:bg-gold/10 hover:border-gold px-8'
              }
            >
              Mobile Legends
            </Button>
            <Button
              variant={selectedGame === 'Free Fire' ? 'default' : 'outline'}
              onClick={() => setSelectedGame('Free Fire')}
              className={
                selectedGame === 'Free Fire'
                  ? 'gold-gradient text-background font-bold px-8 gold-glow-strong'
                  : 'border-gold/30 text-foreground hover:bg-gold/10 hover:border-gold px-8'
              }
            >
              Free Fire
            </Button>
            <Button
              variant={selectedGame === 'PUBG Mobile' ? 'default' : 'outline'}
              onClick={() => setSelectedGame('PUBG Mobile')}
              className={
                selectedGame === 'PUBG Mobile'
                  ? 'gold-gradient text-background font-bold px-8 gold-glow-strong'
                  : 'border-gold/30 text-foreground hover:bg-gold/10 hover:border-gold px-8'
              }
            >
              PUBG Mobile
            </Button>
          </div>

          {/* Search */}
          <div className="max-w-xl mx-auto mb-16">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari akun game premium..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 border-gold/30 bg-card/50 focus:border-gold focus:ring-gold/20 py-6 text-lg"
              />
            </div>
          </div>

          {/* Account Grid */}
          <div id="accounts" ref={accountsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAccounts.length > 0 ? (
              filteredAccounts.map((account, index) => (
                <motion.div
                  key={account.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <GameAccountCard
                    account={account}
                    onBuy={() => handleBuyClick(account)}
                    onDetail={() => handleDetailClick(account)}
                  />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <Gamepad2 className="w-20 h-20 mx-auto mb-6 text-gold/30" />
                <p className="text-muted-foreground text-xl">
                  Tidak ada akun yang ditemukan. Coba kata kunci lain.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="luxury-card rounded-3xl p-16 text-center border-gold/30 relative overflow-hidden"
          >
            <div className="absolute inset-0 gold-gradient opacity-5" />
            <div className="absolute top-0 left-0 w-full h-1 gold-gradient-horizontal" />
            <div className="relative z-10">
              <Crown className="w-16 h-16 mx-auto mb-6 text-gold animate-float" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ingin Menjual Akun <span className="luxury-text-gradient">Game</span> Anda?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
                Kami menerima akun game berkualitas tinggi. Dapatkan harga terbaik untuk akun game Anda
                dengan proses cepat, aman, dan pembayaran instan.
              </p>
              <Button
                onClick={handleSellClick}
                size="lg"
                className="gold-gradient text-background font-bold px-12 py-7 text-xl gold-glow-strong hover:scale-105 transition-transform"
              >
                <Sparkles className="w-6 h-6 mr-3" />
                Jual Akun Sekarang
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gold/20 text-gold border-gold/30">KONTAK</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Hubungi <span className="luxury-text-gradient">Kami</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Tim support VIP kami siap membantu Anda 24/7
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="https://wa.me/6285891389246"
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-card p-8 rounded-2xl text-center hover:gold-glow transition-all duration-300 cursor-pointer group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-green-500/20 rounded-2xl flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                <MessageCircle className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 luxury-text-gradient">WhatsApp</h3>
              <p className="text-sm text-muted-foreground">085891389246</p>
            </motion.a>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="luxury-card p-8 rounded-2xl text-center hover:gold-glow transition-all duration-300 cursor-pointer group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-500/20 rounded-2xl flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <MessageCircle className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 luxury-text-gradient">Telegram</h3>
              <p className="text-sm text-muted-foreground">@orea85store</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="luxury-card p-8 rounded-2xl text-center hover:gold-glow transition-all duration-300 cursor-pointer group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-purple-500/20 rounded-2xl flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                <MessageCircle className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 luxury-text-gradient">Instagram</h3>
              <p className="text-sm text-muted-foreground">@orea85.store</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gold/20 mt-auto pt-16 pb-8 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Crown className="w-8 h-8 text-gold" />
                <div>
                  <h3 className="text-2xl font-bold luxury-text-gradient">OREA85</h3>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase">STORE</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Platform jual beli akun game premium terpercaya di Indonesia dengan jaminan keamanan dan kualitas terbaik.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-6 luxury-text-gradient text-lg">Games</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-gold transition-colors">Mobile Legends</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Free Fire</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">PUBG Mobile</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 luxury-text-gradient text-lg">Support</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-gold transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Cara Pembelian</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Garansi</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Hubungi Kami</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 luxury-text-gradient text-lg">Legal</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-gold transition-colors">Syarat & Ketentuan</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Kebijakan Privasi</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gold/10 pt-8 text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 OREA85 STORE. All rights reserved. Crafted with luxury.
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedAccount && (
        <>
          <PurchaseModal
            open={purchaseModalOpen}
            onClose={() => setPurchaseModalOpen(false)}
            account={selectedAccount}
          />
          <DetailModal
            open={detailModalOpen}
            onClose={() => setDetailModalOpen(false)}
            account={selectedAccount}
            onPurchase={() => {
              setDetailModalOpen(false)
              setPurchaseModalOpen(true)
            }}
          />
        </>
      )}

      <SellModal
        open={sellModalOpen}
        onClose={() => setSellModalOpen(false)}
      />
    </div>
  )
}
