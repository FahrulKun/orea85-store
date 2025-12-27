'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, Shield, TrendingUp, Crown, Gem } from 'lucide-react'
import { motion } from 'framer-motion'

interface GameAccountProps {
  id: string
  game: 'Mobile Legends' | 'Free Fire' | 'PUBG Mobile'
  title: string
  rank: string
  level: number
  heroes: number
  skins: number
  price: number
  originalPrice?: number
  rare?: boolean
  verified?: boolean
  onBuy: () => void
  onDetail: () => void
}

export function GameAccountCard({ account, onBuy, onDetail }: { account: GameAccountProps; onBuy: () => void; onDetail: () => void }) {
  const gameColors = {
    'Mobile Legends': 'from-blue-600 via-purple-600 to-indigo-700',
    'Free Fire': 'from-orange-500 via-red-500 to-pink-600',
    'PUBG Mobile': 'from-yellow-500 via-amber-500 to-orange-600',
  }

  const gradient = gameColors[account.game]
  const discount = account.originalPrice ? Math.round(((account.originalPrice - account.price) / account.originalPrice) * 100) : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      <Card className="luxury-card luxury-card-hover overflow-hidden border-gold/20 transition-all duration-500">
        {/* Game Banner */}
        <div className={`h-40 bg-gradient-to-br ${gradient} relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Decorative elements */}
          <div className="absolute top-4 right-4 w-20 h-20 opacity-20">
            {account.rare ? (
              <Gem className="w-full h-full text-white" />
            ) : (
              <Crown className="w-full h-full text-white" />
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary" className="bg-black/60 backdrop-blur-md text-white border-gold/40 font-semibold">
                {account.game}
              </Badge>
              {discount > 0 && (
                <Badge className="gold-gradient text-background font-bold border-0">
                  -{discount}%
                </Badge>
              )}
            </div>
            {account.rare && (
              <div className="flex items-center gap-2">
                <Badge className="bg-gold/90 text-background border-0 font-bold flex items-center gap-1 animate-glow-border">
                  <Gem className="w-3 h-3" />
                  RARE COLLECTION
                </Badge>
              </div>
            )}
          </div>
        </div>

        <CardHeader className="pb-4 pt-5">
          <CardTitle className="text-xl font-bold luxury-text-gradient">
            {account.title}
          </CardTitle>
          <CardDescription className="text-muted-foreground flex items-center gap-2">
            <Crown className="w-4 h-4 text-gold" />
            {account.rank} • Level {account.level}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="luxury-card p-3 rounded-lg text-center">
              <TrendingUp className="w-5 h-5 text-gold mx-auto mb-1" />
              <div className="text-lg font-bold text-gold-secondary">{account.heroes}</div>
              <div className="text-xs text-muted-foreground">Heroes</div>
            </div>
            <div className="luxury-card p-3 rounded-lg text-center">
              <Star className="w-5 h-5 text-gold mx-auto mb-1" />
              <div className="text-lg font-bold text-gold-secondary">{account.skins}</div>
              <div className="text-xs text-muted-foreground">Skins</div>
            </div>
          </div>

          {account.verified && (
            <div className="flex items-center gap-2 text-sm text-gold bg-gold/10 px-4 py-2 rounded-lg border border-gold/20">
              <Shield className="w-4 h-4" />
              <span className="font-semibold">Verified Premium Account</span>
            </div>
          )}

          <div className="pt-4 border-t border-gold/20">
            {account.originalPrice && (
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm text-muted-foreground line-through">
                  Rp {account.originalPrice.toLocaleString('id-ID')}
                </span>
              </div>
            )}
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold luxury-text-gradient">
                Rp {account.price.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="gap-3 pt-2">
          <Button
            onClick={onBuy}
            className="flex-1 gold-gradient text-background font-bold hover:opacity-90 transition-all duration-300 gold-glow"
          >
            Beli Sekarang
          </Button>
          <Button
            onClick={onDetail}
            variant="outline"
            className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold/50 transition-all duration-300"
          >
            Detail
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
