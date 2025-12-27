'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Crown, Shield, Star, TrendingUp, Gem, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

interface DetailModalProps {
  open: boolean
  onClose: () => void
  account: {
    id: string
    game: string
    title: string
    rank: string
    level: number
    heroes: number
    skins: number
    price: number
    originalPrice?: number
    rare?: boolean
    verified?: boolean
  }
  onPurchase?: () => void
}

export function DetailModal({ open, onClose, account, onPurchase }: DetailModalProps) {
  const [currentImage, setCurrentImage] = useState(0)

  // Generate placeholder images for the account
  const images = [
    `https://placehold.co/800x500/1a1a1a/gold?text=${encodeURIComponent(account.game)} - Main`,
    `https://placehold.co/800x500/1a1a1a/gold?text=${encodeURIComponent(account.rank)} Rank`,
    `https://placehold.co/800x500/1a1a1a/gold?text=Skins Collection`,
    `https://placehold.co/800x500/1a1a1a/gold?text=Heroes List`,
  ]

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  const discount = account.originalPrice
    ? Math.round(((account.originalPrice - account.price) / account.originalPrice) * 100)
    : 0

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="luxury-card border-gold/30 max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold luxury-text-gradient flex items-center gap-2">
            <Gem className="w-6 h-6 text-gold" />
            Detail Akun
          </DialogTitle>
        </DialogHeader>

        {/* Image Gallery */}
        <div className="relative mb-6">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-video rounded-xl overflow-hidden border border-gold/20"
          >
            <img
              src={images[currentImage]}
              alt={`${account.title} - Image ${currentImage + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <Button
            size="icon"
            variant="ghost"
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white border-0"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white border-0"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentImage === index ? 'bg-gold w-8' : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Account Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="secondary" className="bg-gold/20 text-gold border-gold/30">
                {account.game}
              </Badge>
              {discount > 0 && (
                <Badge className="gold-gradient text-background">
                  -{discount}% OFF
                </Badge>
              )}
              {account.rare && (
                <Badge className="gold-gradient text-background">
                  <Gem className="w-3 h-3 mr-1" />
                  RARE
                </Badge>
              )}
            </div>

            <h2 className="text-2xl font-bold luxury-text-gradient mb-3">
              {account.title}
            </h2>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gold/10 rounded-lg border border-gold/20">
                <Crown className="w-5 h-5 text-gold flex-shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Rank</div>
                  <div className="font-semibold text-foreground">{account.rank}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gold/10 rounded-lg border border-gold/20">
                <TrendingUp className="w-5 h-5 text-gold flex-shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Level</div>
                  <div className="font-semibold text-foreground">{account.level}</div>
                </div>
              </div>

              {account.verified && (
                <div className="flex items-center gap-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <Shield className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">Status</div>
                    <div className="font-semibold text-green-400">Verified Premium</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gold-secondary mb-4 text-lg">Koleksi</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="luxury-card p-4 rounded-xl text-center border border-gold/20">
                <TrendingUp className="w-8 h-8 text-gold mx-auto mb-2" />
                <div className="text-3xl font-bold luxury-text-gradient mb-1">{account.heroes}</div>
                <div className="text-sm text-muted-foreground">Heroes</div>
              </div>
              <div className="luxury-card p-4 rounded-xl text-center border border-gold/20">
                <Star className="w-8 h-8 text-gold mx-auto mb-2" />
                <div className="text-3xl font-bold luxury-text-gradient mb-1">{account.skins}</div>
                <div className="text-sm text-muted-foreground">Skins</div>
              </div>
            </div>

            <div className="luxury-card p-6 rounded-xl border border-gold/20">
              <div className="text-sm text-muted-foreground mb-2">Harga</div>
              {account.originalPrice && (
                <div className="text-lg text-muted-foreground line-through mb-2">
                  Rp {account.originalPrice.toLocaleString('id-ID')}
                </div>
              )}
              <div className="text-4xl font-bold luxury-text-gradient mb-4">
                Rp {account.price.toLocaleString('id-ID')}
              </div>

              <Button
                onClick={onPurchase}
                className="w-full gold-gradient text-background font-bold py-6 gold-glow hover:scale-105 transition-transform"
              >
                <Crown className="w-5 h-5 mr-2" />
                Beli Sekarang
              </Button>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="luxury-card p-6 rounded-xl border border-gold/20 mb-6">
          <h3 className="font-bold text-gold-secondary mb-4 text-lg">Fitur Akun</h3>
          <ul className="grid md:grid-cols-2 gap-3">
            <li className="flex items-center gap-2 text-foreground">
              <Shield className="w-5 h-5 text-gold flex-shrink-0" />
              <span>100% Aman & Legal</span>
            </li>
            <li className="flex items-center gap-2 text-foreground">
              <Shield className="w-5 h-5 text-gold flex-shrink-0" />
              <span>Full Akses Akun</span>
            </li>
            <li className="flex items-center gap-2 text-foreground">
              <Shield className="w-5 h-5 text-gold flex-shrink-0" />
              <span>Garansi Transaksi</span>
            </li>
            <li className="flex items-center gap-2 text-foreground">
              <Shield className="w-5 h-5 text-gold flex-shrink-0" />
              <span>Bantuan Setting Akun</span>
            </li>
            <li className="flex items-center gap-2 text-foreground">
              <Shield className="w-5 h-5 text-gold flex-shrink-0" />
              <span>Tidak Ada Ban</span>
            </li>
            <li className="flex items-center gap-2 text-foreground">
              <Shield className="w-5 h-5 text-gold flex-shrink-0" />
              <span>Proses Transfer Cepat</span>
            </li>
          </ul>
        </div>

        <Button
          onClick={onClose}
          variant="outline"
          className="w-full border-gold/30 text-foreground hover:bg-gold/10"
        >
          Tutup
        </Button>
      </DialogContent>
    </Dialog>
  )
}
