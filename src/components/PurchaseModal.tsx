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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Crown, Shield, Star, TrendingUp, Gem, X, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface PurchaseModalProps {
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
}

export function PurchaseModal({ open, onClose, account }: PurchaseModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    paymentMethod: 'bank_transfer',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Send to WhatsApp
    const message = `Halo OREA85 STORE, saya ingin membeli akun:

📱 *Akun Game:* ${account.game}
🎮 *Rank:* ${account.rank}
⭐ *Level:* ${account.level}
💎 *Skins:* ${account.skins}
💰 *Harga:* Rp ${account.price.toLocaleString('id-ID')}

👤 *Data Pembeli:*
Nama: ${formData.name}
Email: ${formData.email}
WhatsApp: ${formData.whatsapp}
Metode Pembayaran: ${formData.paymentMethod === 'bank_transfer' ? 'Transfer Bank' : formData.paymentMethod}

Mohon diproses segera. Terima kasih!`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/6285891389246?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
    onClose()
  }

  const discount = account.originalPrice
    ? Math.round(((account.originalPrice - account.price) / account.originalPrice) * 100)
    : 0

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="luxury-card border-gold/30 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold luxury-text-gradient flex items-center gap-2">
            <Crown className="w-6 h-6 text-gold" />
            Formulir Pembelian
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Lengkapi formulir di bawah ini untuk membeli akun
          </DialogDescription>
        </DialogHeader>

        {/* Account Summary */}
        <div className="luxury-card p-6 rounded-xl border-gold/20 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gold-secondary mb-2">{account.title}</h3>
              <Badge variant="secondary" className="bg-gold/20 text-gold border-gold/30 mb-2">
                {account.game}
              </Badge>
              {discount > 0 && (
                <Badge className="gold-gradient text-background ml-2">
                  -{discount}%
                </Badge>
              )}
            </div>
            {account.rare && (
              <Badge className="gold-gradient text-background">
                <Gem className="w-3 h-3 mr-1" />
                RARE
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 bg-gold/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-gold mx-auto mb-1" />
              <div className="text-lg font-bold text-foreground">{account.heroes}</div>
              <div className="text-xs text-muted-foreground">Heroes</div>
            </div>
            <div className="text-center p-3 bg-gold/10 rounded-lg">
              <Star className="w-5 h-5 text-gold mx-auto mb-1" />
              <div className="text-lg font-bold text-foreground">{account.skins}</div>
              <div className="text-xs text-muted-foreground">Skins</div>
            </div>
            <div className="text-center p-3 bg-gold/10 rounded-lg">
              <Crown className="w-5 h-5 text-gold mx-auto mb-1" />
              <div className="text-lg font-bold text-foreground">Lv {account.level}</div>
              <div className="text-xs text-muted-foreground">Level</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {account.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                Rp {account.originalPrice.toLocaleString('id-ID')}
              </span>
            )}
            <span className="text-3xl font-bold luxury-text-gradient">
              Rp {account.price.toLocaleString('id-ID')}
            </span>
          </div>

          {account.verified && (
            <div className="flex items-center gap-2 mt-3 text-sm text-gold">
              <Shield className="w-4 h-4" />
              <span className="font-medium">Verified Premium Account</span>
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground font-medium">
                Nama Lengkap <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Masukkan nama lengkap"
                className="border-gold/30 focus:border-gold bg-card/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="whatsapp" className="text-foreground font-medium">
                Nomor WhatsApp <span className="text-red-500">*</span>
              </Label>
              <Input
                id="whatsapp"
                type="tel"
                required
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                placeholder="08xxxxxxxxxx"
                className="border-gold/30 focus:border-gold bg-card/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-medium">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="email@example.com"
              className="border-gold/30 focus:border-gold bg-card/50"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-foreground font-medium">
              Metode Pembayaran <span className="text-red-500">*</span>
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { value: 'bank_transfer', label: 'Transfer Bank', icon: '🏦' },
                { value: 'ewallet', label: 'E-Wallet', icon: '💳' },
                { value: 'qris', label: 'QRIS', icon: '📱' },
              ].map((method) => (
                <motion.button
                  key={method.value}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFormData({ ...formData, paymentMethod: method.value as any })}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    formData.paymentMethod === method.value
                      ? 'border-gold bg-gold/20'
                      : 'border-gold/20 hover:border-gold/50'
                  }`}
                >
                  <div className="text-3xl mb-2">{method.icon}</div>
                  <div className="text-sm font-medium text-foreground">{method.label}</div>
                  {formData.paymentMethod === method.value && (
                    <div className="flex justify-center mt-2">
                      <Check className="w-5 h-5 text-gold" />
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-gold/30 text-foreground hover:bg-gold/10"
            >
              Batal
            </Button>
            <Button
              type="submit"
              className="flex-1 gold-gradient text-background font-bold gold-glow"
            >
              Lanjut ke Pembayaran
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
