import { useState, useEffect } from 'react'
import { Heart, Music, Shield, Instagram, Twitter, Mail, Play, Pause, Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import './App.css'

// Importar as imagens geradas
import robertaAvatar from './assets/roberta_avatar.png'
import robertaNauanyIllustration from './assets/roberta_nauany_illustration.png'
import urbanArtBackground from './assets/urban_art_background.png'

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentQuote, setCurrentQuote] = useState(0)

  const quotes = [
    "Ser são-paulina é mais que torcer, é sentir cada jogo no coração.",
    "O hip hop é minha trilha sonora diária, a cultura urbana me inspira.",
    "A Nauany é minha parceira de vida, meu grande amor.",
    "Tricolor de coração, hip hop na alma, amor na vida."
  ]

  const hipHopArtists = [
    "Emicida", "Racionais MC's", "Criolo", "Djonga", "Baco Exu do Blues",
    "Kendrick Lamar", "J. Cole", "Tupac", "Biggie", "Nas"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const toggleMusic = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-black text-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-red-500/30">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black text-red-500 tracking-wider">
            ROBERTA
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#sobre" className="hover:text-red-400 transition-colors">Sobre</a>
            <a href="#amores" className="hover:text-red-400 transition-colors">Meus Amores</a>
            <a href="#galeria" className="hover:text-red-400 transition-colors">Galeria</a>
            <a href="#contato" className="hover:text-red-400 transition-colors">Contato</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{ backgroundImage: `url(${urbanArtBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent"></div>
        <div className="absolute top-20 left-10 w-32 h-32 border-4 border-red-500/30 rotate-45"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border-4 border-white/20 rotate-12"></div>
        
        <div className="text-center z-10 px-6">
          <div className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-red-500 to-black border-4 border-white/20 flex items-center justify-center overflow-hidden">
            <img src={robertaAvatar} alt="Roberta Avatar" className="w-full h-full object-cover" />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-red-500 to-white bg-clip-text text-transparent">
            ROBERTA
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Tricolor de coração, hip hop na alma
          </p>
          
          <div className="flex justify-center space-x-4">
            <Button 
              onClick={toggleMusic}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full flex items-center space-x-2"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              <span>{isPlaying ? 'Pausar' : 'Tocar'} Hip Hop</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="py-16 bg-black/50">
        <div className="container mx-auto px-6 text-center">
          <div className="h-20 flex items-center justify-center">
            <p className="text-2xl md:text-3xl font-light italic text-red-300 transition-opacity duration-1000">
              "{quotes[currentQuote]}"
            </p>
          </div>
        </div>
      </section>

      {/* Sobre Mim */}
      <section id="sobre" className="py-20 bg-gradient-to-r from-black to-red-950/30">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-red-400">
            SOBRE MIM
          </h2>
          
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg md:text-xl leading-relaxed text-gray-300 mb-8">
              Sou a Roberta, uma Goiana apaixonada pelo Tricolor do Morumbi desde pequena. 
              Sou trabalhadora e a Nauany é o amor da minha vida. 
              Este é meu cantinho na web onde compartilho um pouco do que me faz feliz.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="bg-black/50 p-6 rounded-lg border border-red-500/30 hover:border-red-500 transition-colors">
                <Shield className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">São Paulina</h3>
                <p className="text-gray-400">Tricolor desde criança</p>
              </div>
              
              <div className="bg-black/50 p-6 rounded-lg border border-red-500/30 hover:border-red-500 transition-colors">
                <Music className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Hip Hop Head</h3>
                <p className="text-gray-400">Cultura urbana na veia</p>
              </div>
              
              <div className="bg-black/50 p-6 rounded-lg border border-red-500/30 hover:border-red-500 transition-colors">
                <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Apaixonada</h3>
                <p className="text-gray-400">Nauany é meu mundo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meus Amores */}
      <section id="amores" className="py-20 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-red-400">
            MEUS AMORES
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-12">
            {/* São Paulo FC */}
            <div className="bg-gradient-to-br from-red-600/20 to-black/50 p-8 rounded-xl border border-red-500/30">
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 bg-red-600 rounded-full flex items-center justify-center">
                  <Shield className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-red-400">São Paulo FC</h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                Ser são-paulina é mais que torcer, é sentir cada jogo no coração. 
                Desde criança acompanho o Tricolor e vibro com cada vitória como se fosse a primeira vez.
              </p>
              
              <div className="space-y-2 text-sm text-gray-400">
                <p>🏆 6x Campeão Brasileiro</p>
                <p>🌎 3x Campeão da Libertadores</p>
                <p>🌍 3x Campeão Mundial</p>
              </div>
            </div>

            {/* Hip Hop */}
            <div className="bg-gradient-to-br from-purple-600/20 to-black/50 p-8 rounded-xl border border-purple-500/30">
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 bg-purple-600 rounded-full flex items-center justify-center">
                  <Music className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-purple-400">Hip Hop</h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                O hip hop é minha trilha sonora diária. Desde os clássicos até os novos talentos, 
                a cultura urbana me inspira e me conecta com a realidade das ruas.
              </p>
              
              <div className="space-y-1 text-sm text-gray-400">
                <p className="font-semibold text-purple-300 mb-2">Artistas Favoritos:</p>
                {hipHopArtists.slice(0, 5).map((artist, index) => (
                  <p key={index}>🎤 {artist}</p>
                ))}
              </div>
            </div>

            {/* Nauany */}
            <div className="bg-gradient-to-br from-pink-600/20 to-black/50 p-8 rounded-xl border border-pink-500/30">
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 bg-pink-600 rounded-full flex items-center justify-center overflow-hidden">
                  <img src={robertaNauanyIllustration} alt="Roberta e Nauany" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold text-pink-400">Nauany</h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                A Nauany é minha parceira de vida, minha melhor amiga e meu grande amor. 
                Juntas construímos nossos sonhos e compartilhamos cada momento especial.
              </p>
              
              <div className="space-y-2 text-sm text-gray-400">
                <p>💕 Minha alma gêmea</p>
                <p>🌟 Minha inspiração diária</p>
                <p>🏠 Meu lar é onde ela está</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="py-20 bg-gradient-to-r from-red-950/30 to-black">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-red-400">
            MOMENTOS
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="aspect-square bg-gradient-to-br from-red-600/20 to-black/50 rounded-lg border border-red-500/30 hover:border-red-500 transition-all duration-300 hover:scale-105 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <div className="text-4xl mb-2">📸</div>
                  <p className="text-sm">Momento {item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Player de Música */}
      {isPlaying && (
        <div className="fixed bottom-6 right-6 bg-black/90 backdrop-blur-md border border-red-500/30 rounded-lg p-4 z-50">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white font-semibold">Hip Hop Mix</p>
              <p className="text-gray-400 text-sm">Tocando agora...</p>
            </div>
            <Button
              onClick={toggleMusic}
              size="sm"
              variant="ghost"
              className="text-red-400 hover:text-red-300"
            >
              <Pause size={16} />
            </Button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer id="contato" className="bg-black border-t border-red-500/30 py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-red-400 mb-6">Vamos Conversar?</h3>
            
            <div className="flex justify-center space-x-6 mb-8">
              <a href="#" className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                <Instagram className="w-6 h-6 text-white" />
              </a>
              <a href="#" className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                <Twitter className="w-6 h-6 text-white" />
              </a>
              <a href="#" className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                <Mail className="w-6 h-6 text-white" />
              </a>
            </div>
            
            <p className="text-gray-400 text-sm">
              © 2024 Roberta. Feito com ❤️ para compartilhar minha paixão pelo São Paulo, hip hop e pela Nauany.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

