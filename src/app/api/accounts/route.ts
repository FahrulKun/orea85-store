import { NextResponse } from 'next/server'

const gameAccounts = [
  {
    id: '1',
    game: 'Mobile Legends',
    title: 'Mythic Glory 1000+ Points',
    rank: 'Mythic Glory',
    level: 75,
    heroes: 120,
    skins: 250,
    price: 8500000,
    originalPrice: 10000000,
    rare: true,
    verified: true,
    description: 'Akun Mobile Legends Mythic Glory dengan 1000+ poin. Lengkap dengan 120 hero dan 250 skin.',
  },
  {
    id: '2',
    game: 'Mobile Legends',
    title: 'Epic Account All Skins',
    rank: 'Epic',
    level: 60,
    heroes: 100,
    skins: 400,
    price: 5500000,
    originalPrice: 7000000,
    rare: true,
    verified: true,
    description: 'Akun Epic dengan koleksi skin terlengkap. Semua hero available dengan skin lengkap.',
  },
  {
    id: '3',
    game: 'Mobile Legends',
    title: 'Legend Starter Account',
    rank: 'Legend',
    level: 45,
    heroes: 80,
    skins: 150,
    price: 2500000,
    verified: true,
    description: 'Akun Legend cocok untuk pemula. Memiliki 80 hero dan 150 skin berkualitas.',
  },
  {
    id: '4',
    game: 'Free Fire',
    title: 'Grandmaster Full Bundle',
    rank: 'Grandmaster',
    level: 85,
    heroes: 0,
    skins: 350,
    price: 3200000,
    originalPrice: 4000000,
    rare: true,
    verified: true,
    description: 'Akun Free Fire Grandmaster dengan 350 skin dan bundle lengkap. Akun sangat langka.',
  },
  {
    id: '5',
    game: 'Free Fire',
    title: 'Heroic Account Elite Pass',
    rank: 'Heroic',
    level: 70,
    heroes: 0,
    skins: 200,
    price: 1800000,
    verified: true,
    description: 'Akun Heroic dengan 200 skin elite pass. Rank tinggi dengan banyak reward.',
  },
  {
    id: '6',
    game: 'Free Fire',
    title: 'Diamond Starter Pack',
    rank: 'Master',
    level: 40,
    heroes: 0,
    skins: 100,
    price: 900000,
    description: 'Paket starter akun Free Fire dengan 100 skin diamond. Cocok untuk pemula.',
  },
  {
    id: '7',
    game: 'PUBG Mobile',
    title: 'Conqueror Full Legendary',
    rank: 'Conqueror',
    level: 100,
    heroes: 0,
    skins: 150,
    price: 7500000,
    originalPrice: 9000000,
    rare: true,
    verified: true,
    description: 'Akun PUBG Mobile Conqueror dengan full legendary skins. Akun premium dengan level max.',
  },
  {
    id: '8',
    game: 'PUBG Mobile',
    title: 'Ace Elite Account',
    rank: 'Ace',
    level: 80,
    heroes: 0,
    skins: 100,
    price: 4200000,
    verified: true,
    description: 'Akun Ace PUBG Mobile dengan 100 skin elite. Rank tinggi dengan banyak achievement.',
  },
  {
    id: '9',
    game: 'PUBG Mobile',
    title: 'Diamond Starter Account',
    rank: 'Diamond',
    level: 50,
    heroes: 0,
    skins: 60,
    price: 2000000,
    description: 'Akun PUBG Mobile Diamond dengan 60 skin. Bagus untuk memulai permainan.',
  },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const game = searchParams.get('game')
  const search = searchParams.get('search')

  let filteredAccounts = [...gameAccounts]

  // Filter by game
  if (game && game !== 'all') {
    filteredAccounts = filteredAccounts.filter(
      (account) => account.game.toLowerCase() === game.toLowerCase()
    )
  }

  // Filter by search query
  if (search) {
    const searchLower = search.toLowerCase()
    filteredAccounts = filteredAccounts.filter(
      (account) =>
        account.title.toLowerCase().includes(searchLower) ||
        account.rank.toLowerCase().includes(searchLower)
    )
  }

  return NextResponse.json({
    success: true,
    data: filteredAccounts,
    count: filteredAccounts.length,
  })
}
