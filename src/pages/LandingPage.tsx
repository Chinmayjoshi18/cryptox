import { Link } from 'react-router-dom';
import { TrendingUp, Shield, Zap, BarChart3, Users, Award, ChevronRight, Check, Star } from 'lucide-react';
import { useState } from 'react';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is CryptoX and how does it work?",
      answer: "CryptoX is a paper trading platform that lets you practice cryptocurrency trading with real-time market data without risking real money. Start with $10,000 virtual balance and trade like a pro."
    },
    {
      question: "Is my data secure?",
      answer: "Yes! We use Firebase Authentication and Firestore for enterprise-grade security. Your trading data is encrypted and synced across all your devices securely."
    },
    {
      question: "Do I need to deposit real money?",
      answer: "No! CryptoX is completely free and uses virtual money. It's designed for learning and practicing trading strategies without any financial risk."
    },
    {
      question: "What trading features are available?",
      answer: "CryptoX offers spot and futures trading, leverage up to 125x, limit and market orders, real-time charts, order books, P&L tracking, and much more."
    },
    {
      question: "Can I access my trades on multiple devices?",
      answer: "Absolutely! Your trading data syncs automatically across all devices through the cloud. Start on desktop, continue on mobile."
    }
  ];

  const testimonials = [
    {
      name: "Alex Chen",
      role: "Crypto Trader",
      content: "CryptoX helped me perfect my trading strategy before investing real money. The realistic market conditions made all the difference!",
      rating: 5
    },
    {
      name: "Sarah Johnson",
      role: "Day Trader",
      content: "The futures trading with leverage is incredibly realistic. I practiced for 2 months here before going live. Best decision ever!",
      rating: 5
    },
    {
      name: "Michael Torres",
      role: "Investment Analyst",
      content: "Perfect platform for testing strategies. The real-time data and professional tools make it feel like actual trading.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      {/* Header */}
      <header className="border-b border-dark-border bg-dark-bg/95 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-gradient-to-br from-primary via-blue-500 to-blue-600 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-all">
              C
            </div>
            <span className="font-bold text-2xl">CryptoX</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-dark-textSecondary hover:text-dark-text transition-colors">Features</a>
            <a href="#testimonials" className="text-sm font-medium text-dark-textSecondary hover:text-dark-text transition-colors">Testimonials</a>
            <a href="#faq" className="text-sm font-medium text-dark-textSecondary hover:text-dark-text transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-5 py-2.5 text-sm font-medium hover:text-primary transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="px-6 py-2.5 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
        
        <div className="container mx-auto px-6 py-24 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-primary">Paper Trading Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Master Crypto Trading
              <span className="block bg-gradient-to-r from-primary via-blue-400 to-primary bg-clip-text text-transparent">
                Risk-Free
              </span>
            </h1>
            
            <p className="text-xl text-dark-textSecondary mb-10 leading-relaxed max-w-2xl mx-auto">
              Practice with real-time market data, professional tools, and zero risk. 
              Perfect your strategy before investing real money.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/signup"
                className="group px-8 py-4 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white rounded-xl text-lg font-semibold transition-all shadow-xl shadow-primary/30 hover:shadow-primary/50 flex items-center justify-center gap-2"
              >
                Start Trading Now
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/app"
                className="px-8 py-4 bg-dark-surface border border-dark-border hover:border-primary/50 text-dark-text rounded-xl text-lg font-semibold transition-all hover:shadow-lg"
              >
                View Demo
              </Link>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center justify-center gap-2 text-dark-textSecondary text-sm">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-600 border-2 border-dark-bg flex items-center justify-center text-white text-xs font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>Join 1000+ traders practicing daily</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-surface/30 to-transparent"></div>
        
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to
              <span className="block text-primary">Become a Pro Trader</span>
            </h2>
            <p className="text-lg text-dark-textSecondary max-w-2xl mx-auto">
              Industry-leading features designed for serious traders
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: Zap,
                title: "Real-Time Market Data",
                description: "Trade with live prices and real-time order books. Experience authentic market conditions without the risk.",
                color: "from-primary to-blue-500"
              },
              {
                icon: Shield,
                title: "100% Risk-Free",
                description: "Practice with virtual money. No deposits, no losses. Perfect your strategy in a safe environment.",
                color: "from-success to-green-500"
              },
              {
                icon: TrendingUp,
                title: "Advanced Trading Tools",
                description: "Leverage up to 125x, futures, spot trading, limit orders, and professional charting tools.",
                color: "from-warning to-yellow-500"
              },
              {
                icon: BarChart3,
                title: "Performance Analytics",
                description: "Track your P&L, win rate, and trading patterns. Make data-driven decisions to improve.",
                color: "from-primary to-purple-500"
              },
              {
                icon: Users,
                title: "Cloud Sync",
                description: "Your trades sync across all devices instantly. Trade anywhere, anytime, on any device.",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: Award,
                title: "Professional Grade",
                description: "Binance-inspired interface with institutional-level features and execution speed.",
                color: "from-warning to-orange-500"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-dark-surface border border-dark-border hover:border-primary/50 rounded-2xl p-8 transition-all hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-dark-textSecondary leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-br from-dark-surface/50 to-dark-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "$10K", label: "Starting Balance" },
              { value: "8+", label: "Trading Pairs" },
              { value: "125x", label: "Max Leverage" },
              { value: "24/7", label: "Trading" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-5xl font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-dark-textSecondary font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Trusted by Traders
              <span className="block text-primary">Worldwide</span>
            </h2>
            <p className="text-lg text-dark-textSecondary">
              See what our users have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-dark-surface border border-dark-border rounded-2xl p-8 hover:border-primary/50 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-dark-text mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-dark-textSecondary">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-dark-surface/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Frequently Asked
                <span className="block text-primary">Questions</span>
              </h2>
              <p className="text-lg text-dark-textSecondary">
                Everything you need to know
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-dark-surface border border-dark-border rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-dark-surface2 transition-colors"
                  >
                    <span className="font-semibold text-lg">{faq.question}</span>
                    <ChevronRight
                      className={`w-5 h-5 text-primary transition-transform ${
                        openFaq === index ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-5 text-dark-textSecondary leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 via-blue-600/10 to-primary/10 border border-primary/20 rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
            
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Ready to Start Your
                <span className="block text-primary">Trading Journey?</span>
              </h2>
              <p className="text-xl text-dark-textSecondary mb-8 max-w-2xl mx-auto">
                Join thousands of traders practicing and perfecting their strategies risk-free
              </p>
              
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white rounded-xl text-lg font-bold transition-all shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:scale-105"
              >
                Create Free Account
                <ChevronRight className="w-5 h-5" />
              </Link>
              
              <div className="mt-6 flex items-center justify-center gap-6 text-sm text-dark-textSecondary">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>No credit card</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>$10K free balance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>Zero risk</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-border bg-dark-bg/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center font-bold text-white text-lg">
                  C
                </div>
                <span className="font-bold text-xl">CryptoX</span>
              </Link>
              <p className="text-dark-textSecondary mb-4 max-w-sm">
                The most advanced paper trading platform for cryptocurrency traders. Practice risk-free with real market data.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <a href="#features" className="block text-dark-textSecondary hover:text-primary transition-colors">Features</a>
                <a href="#testimonials" className="block text-dark-textSecondary hover:text-primary transition-colors">Testimonials</a>
                <a href="#faq" className="block text-dark-textSecondary hover:text-primary transition-colors">FAQ</a>
                <Link to="/app" className="block text-dark-textSecondary hover:text-primary transition-colors">Demo</Link>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Get Started</h3>
              <div className="space-y-2">
                <Link to="/signup" className="block text-dark-textSecondary hover:text-primary transition-colors">Sign Up</Link>
                <Link to="/login" className="block text-dark-textSecondary hover:text-primary transition-colors">Log In</Link>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-dark-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-dark-textSecondary">
              © 2025 CryptoX. Paper trading platform. No real money involved.
            </p>
            <p className="text-sm text-dark-textSecondary">
              Made with ❤️ for traders worldwide
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
