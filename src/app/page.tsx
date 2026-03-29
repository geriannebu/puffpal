import Link from 'next/link'
import AvatarDisplay from '@/components/avatar/AvatarDisplay'

const DEMO_AVATARS = [
  { animalType: 'cat' as const, bodyColor: '#F5E6D3', expression: 'happy' as const, accessory: 'bow' as const, name: 'Biscuit' },
  { animalType: 'rabbit' as const, bodyColor: '#F5F5F5', expression: 'cozy' as const, accessory: 'flower_crown' as const, name: 'Snowdrop' },
  { animalType: 'capybara' as const, bodyColor: '#C8A87E', expression: 'happy' as const, accessory: 'scarf' as const, name: 'Pudding' },
  { animalType: 'dog' as const, bodyColor: '#FFCBA4', expression: 'excited' as const, accessory: null, name: 'Mochi' },
  { animalType: 'giraffe' as const, bodyColor: '#E8D4B4', expression: 'focused' as const, accessory: 'glasses' as const, name: 'Spot' },
]

const FEATURES = [
  {
    emoji: '🐾',
    title: 'Cute Companions',
    desc: 'Design your own adorable companion from 5 animals with dozens of customization options.',
  },
  {
    emoji: '✅',
    title: 'Daily Tasks',
    desc: 'Add and complete tasks with gentle encouragement from your companion along the way.',
  },
  {
    emoji: '📖',
    title: 'Journal of Wins',
    desc: 'Look back on your progress — every completed task is a small victory worth celebrating.',
  },
  {
    emoji: '🌿',
    title: 'Friends Support',
    desc: 'Connect with friends, see their progress, and send encouragements to cheer each other on.',
  },
]

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-puff-cream via-white to-puff-lavender/30">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-puff-purple-400 to-puff-blush flex items-center justify-center shadow-puff">
            <span className="text-white">🐾</span>
          </div>
          <span className="text-xl font-display font-black text-gray-800">PuffPal</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-display font-semibold text-gray-500 hover:text-gray-800 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="text-sm font-display font-semibold bg-puff-purple-400 text-white px-4 py-2 rounded-full hover:bg-puff-purple-500 transition-colors shadow-puff"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-puff-lavender/50 rounded-full px-4 py-1.5 text-sm font-display font-semibold text-puff-purple-600 mb-6">
          <span>🌸</span>
          <span>Gentle productivity for gentle humans</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-display font-black text-gray-900 leading-tight mb-6">
          Meet your tiny companion
          <br />
          <span className="gradient-text">for gentle progress.</span>
        </h1>

        <p className="text-lg font-body text-gray-500 max-w-xl mx-auto mb-8 leading-relaxed">
          PuffPal pairs productivity with warmth. Design an adorable companion, track your tasks,
          celebrate small wins, and share the journey with friends who understand.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/signup"
            className="px-7 py-3 bg-puff-purple-400 text-white font-display font-bold rounded-full text-base hover:bg-puff-purple-500 transition-all shadow-puff hover:shadow-puff-lg hover:-translate-y-0.5"
          >
            Create Your Companion ✨
          </Link>
          <Link
            href="/login"
            className="px-7 py-3 bg-white text-puff-purple-600 font-display font-bold rounded-full text-base border-2 border-puff-lavender hover:border-puff-purple-400 transition-all hover:-translate-y-0.5"
          >
            Sign In
          </Link>
        </div>

        {/* Avatar preview */}
        <div className="mt-16 flex items-end justify-center gap-4 flex-wrap">
          {DEMO_AVATARS.map((avatar, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1 transition-transform hover:-translate-y-2 duration-300"
              style={{
                transform: `translateY(${[0, -8, -4, -12, -2][i]}px)`,
              }}
            >
              <div className="rounded-full overflow-hidden bg-white shadow-soft p-1">
                <AvatarDisplay avatar={avatar} size={80} />
              </div>
              <span className="text-xs font-display font-semibold text-gray-500">{avatar.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-black text-gray-800 mb-2">
            Everything you need to make gentle progress
          </h2>
          <p className="text-gray-500 font-body">Without the pressure. With a lot of warmth.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-5 shadow-soft border border-puff-lavender/20 hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="text-3xl mb-3">{f.emoji}</div>
              <h3 className="text-base font-display font-bold text-gray-800 mb-1.5">{f.title}</h3>
              <p className="text-sm font-body text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="bg-gradient-to-br from-puff-lavender/40 to-puff-cream rounded-3xl p-10">
          <div className="text-4xl mb-4">🌱</div>
          <h2 className="text-3xl font-display font-black text-gray-800 mb-3">
            Start small. Show up softly.
          </h2>
          <p className="text-gray-500 font-body mb-6 max-w-md mx-auto">
            You don't need to do everything. You just need to do one small thing.
            Your companion will be there cheering you on.
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-3 bg-puff-purple-400 text-white font-display font-bold rounded-full text-base hover:bg-puff-purple-500 transition-all shadow-puff hover:shadow-puff-lg"
          >
            Create your free companion 🐾
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 px-6 text-sm font-body text-gray-400">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-base">🐾</span>
          <span className="font-display font-bold text-gray-600">PuffPal</span>
        </div>
        <p>Your tiny companion for gentle progress.</p>
        <p className="mt-2">Made with 🌸 and warmth.</p>
      </footer>
    </main>
  )
}
