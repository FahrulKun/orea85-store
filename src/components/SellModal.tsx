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
import { Crown, Send, X, Gamepad2 } from 'lucide-react'
import { motion } from 'framer-motion'

interface SellModalProps {
  open: boolean
  onClose: () => void
}

export function SellModal({ open, onClose }: SellModalProps) {
  const [formData, setFormData] = useState({
    game: '',
    rank: '',
    level: '',
    heroes: '',
    skins: '',
    price: '',
    description: '',
    playerName: '',
    playerName2: '',
    email: '',
    whatsapp: '',
  })

  const gameOptions = [
    { value: 'Mobile Legends', label: 'Mobile Legends' },
    { value: 'Free Fire', label: 'Free Fire' },
    { value: 'PUBG Mobile', label: 'PUBG Mobile' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Send to WhatsApp
    const message = `🎮 *FORM PENJUALAN AKUN GAME*
────────────────────

📱 *Nama Pemain:* ${formData.playerName}
📱 *Nama Pemain Lain:* ${formData.playerName2 || '-'}
📧 *Email:* ${formData.email}
📱 *WhatsApp:* ${formData.whatsapp}

────────────────────

🎮 *Data Akun:*
• Game: ${formData.game}
• Rank: ${formData.rank}
• Level: ${formData.level}
• Jumlah Hero: ${formData.heroes}
• Jumlah Skin: ${formData.skins}
• Harga Jual: Rp ${formData.price}

────────────────────

📝 *Deskripsi Tambahan:*
${formData.description || '-'}

────────────────────

Mohon review dan hubungi saya kembali. Terima kasih OREA85 STORE!`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/6285891389246?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="luxury-card border-gold/30 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold luxury-text-gradient flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-gold" />
            Jual Akun Game Anda
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Isi formulir di bawah ini untuk menjual akun game Anda kepada OREA85 STORE
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Data Penjual */}
          <div className="luxury-card p-6 rounded-xl border border-gold/20">
            <h3 className="font-bold text-gold-secondary mb-4 text-lg flex items-center gap-2">
              <Crown className="w-5 h-5" />
              Data Penjual
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="playerName" className="text-foreground font-medium">
                  Nama Lengkap <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="playerName"
                  type="text"
                  required
                  value={formData.playerName}
                  onChange={(e) => setFormData({ ...formData, playerName: e.target.value })}
                  placeholder="Nama lengkap Anda"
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
                <Label htmlFor="playerName2" className="text-foreground font-medium">
                  Nama dalam Game
                </Label>
                <Input
                  id="playerName2"
                  type="text"
                  value={formData.playerName2}
                  onChange={(e) => setFormData({ ...formData, playerName2: e.target.value })}
                  placeholder="Nama karakter dalam game"
                  className="border-gold/30 focus:border-gold bg-card/50"
                />
              </div>
            </div>
          </div>

          {/* Data Akun */}
          <div className="luxury-card p-6 rounded-xl border border-gold/20">
            <h3 className="font-bold text-gold-secondary mb-4 text-lg flex items-center gap-2">
              <Gamepad2 className="w-5 h-5" />
              Data Akun Game
            </h3>

            <div className="space-y-2 mb-4">
              <Label className="text-foreground font-medium">
                Pilih Game <span className="text-red-500">*</span>
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {gameOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFormData({ ...formData, game: option.value })}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      formData.game === option.value
                        ? 'border-gold bg-gold/20'
                        : 'border-gold/20 hover:border-gold/50'
                    }`}
                  >
                    <div className="text-2xl mb-2">🎮</div>
                    <div className="text-sm font-medium text-foreground">{option.label}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rank" className="text-foreground font-medium">
                  Rank <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="rank"
                  type="text"
                  required
                  value={formData.rank}
                  onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                  placeholder="Contoh: Mythic, Legend, dll"
                  className="border-gold/30 focus:border-gold bg-card/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="level" className="text-foreground font-medium">
                  Level Akun <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="level"
                  type="number"
                  required
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  placeholder="Contoh: 50"
                  className="border-gold/30 focus:border-gold bg-card/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heroes" className="text-foreground font-medium">
                  Jumlah Hero <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="heroes"
                  type="number"
                  required
                  value={formData.heroes}
                  onChange={(e) => setFormData({ ...formData, heroes: e.target.value })}
                  placeholder="Contoh: 50"
                  className="border-gold/30 focus:border-gold bg-card/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="skins" className="text-foreground font-medium">
                  Jumlah Skin <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="skins"
                  type="number"
                  required
                  value={formData.skins}
                  onChange={(e) => setFormData({ ...formData, skins: e.target.value })}
                  placeholder="Contoh: 100"
                  className="border-gold/30 focus:border-gold bg-card/50"
                />
              </div>
            </div>

            <div className="space-y-2 mt-4">
              <Label htmlFor="price" className="text-foreground font-medium">
                Harga Jual (Rp) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="price"
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="Contoh: 5000000"
                className="border-gold/30 focus:border-gold bg-card/50 text-lg font-semibold"
              />
            </div>

            <div className="space-y-2 mt-4">
              <Label htmlFor="description" className="text-foreground font-medium">
                Deskripsi Tambahan
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Deskripsikan akun Anda lebih detail (skin langka, hero spesial, dll)"
                rows={4}
                className="border-gold/30 focus:border-gold bg-card/50"
              />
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
              <Send className="w-5 h-5 mr-2" />
              Kirim ke WhatsApp
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
