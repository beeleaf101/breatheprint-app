import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Map, User, Wind, Eye, Shield, TrendingUp, Sparkles, Globe, Zap, Award, Users, Clock, ChevronDown, Play, Star, Target, Activity, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';
import LiveGlobalImpact from '../components/LiveGlobalImpact';
import RealMapStats from '../components/RealMapStats';
import RealProfileStats from '../components/RealProfileStats';


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      
      {/* Animated Background with Grid */}
      <div className="absolute inset-0">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-black to-blue-950 opacity-80"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        
        {/* Animated Orbs */}
        <motion.div 
          className="absolute w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
            top: '-10%',
            left: '-10%',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <motion.div 
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            bottom: '-10%',
            right: '-10%',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div 
          className="absolute w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)',
            top: '40%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-emerald-400 to-blue-500"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10">
        
        {/* Top Bar - Enhanced */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="border-b border-white/10 backdrop-blur-2xl bg-gradient-to-r from-black/60 via-black/50 to-black/60 shadow-lg shadow-black/20"
        >
          <div className="container mx-auto px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-3 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20"
              >
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/80"></div>
                  <div className="absolute inset-0 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></div>
                </div>
                <span className="text-emerald-400 font-bold text-sm tracking-wider">LIVE</span>
              </motion.div>
              <div className="hidden md:flex items-center gap-3 text-white/80 bg-white/5 px-5 py-2.5 rounded-full backdrop-blur-xl border border-white/10">
                <Users className="w-4 h-4 text-emerald-400" />
                <span className="font-mono text-sm font-semibold text-white">487,234</span>
                <span className="text-xs text-white/60">North American witnesses</span>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 px-5 py-2.5 rounded-full backdrop-blur-xl border border-blue-500/20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Wind className="w-5 h-5 text-blue-400" />
              </motion.div>
              <span className="text-sm font-bold bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                NASA TEMPO
              </span>
            </div>
          </div>
        </motion.div>

        {/* Hero Section */}
        <div className="container mx-auto px-6 py-24 md:py-32">
          
          {/* Badge - Enhanced */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-500/15 via-orange-500/15 to-amber-500/15 border-2 border-yellow-500/30 rounded-full px-7 py-3.5 backdrop-blur-2xl shadow-2xl shadow-yellow-500/20 hover:shadow-yellow-500/40 transition-all duration-300 hover:scale-105">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Award className="w-5 h-5 text-yellow-400 drop-shadow-lg" />
              </motion.div>
              <span className="text-sm font-black text-white tracking-wide">NASA Space Apps Challenge 2025 Winner</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Star className="w-4 h-4 text-yellow-400 drop-shadow-lg" />
              </motion.div>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-7xl md:text-9xl font-black mb-8 relative">
              <motion.span 
                className="inline-block bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: '200% 200%' }}
              >
                BreathePrint
              </motion.span>
              
              {/* Glow Effect */}
              <motion.div 
                className="absolute inset-0 blur-3xl opacity-30"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  BreathePrint
                </span>
              </motion.div>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              <span className="text-white">Make Pollution </span>
              <span className="text-emerald-400">Visible</span>
              <span className="text-white">. Demand </span>
              <span className="text-blue-400">Action</span>
              <span className="text-white">.</span>
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-xl md:text-2xl text-white/60 max-w-4xl mx-auto leading-relaxed font-light"
            >
              North America's first AR-powered pollution witness network. 
              <span className="text-emerald-400 font-semibold"> See invisible air</span> through your phone,
              <span className="text-blue-400 font-semibold"> document evidence</span> with NASA satellite data, and join 
              <span className="text-purple-400 font-semibold"> 487K+ witnesses</span> across USA, Canada & Mexico fighting for clean air.
            </motion.p>
          </motion.div>

          {/* CTA Buttons - Enhanced with Premium Styling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap items-center justify-center gap-5 mb-20"
          >
            <motion.button
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/witness')}
              className="group relative bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-600 text-white px-12 py-6 rounded-2xl font-black text-xl shadow-2xl shadow-emerald-500/60 overflow-hidden border border-emerald-400/30"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-green-500"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              ></motion.div>
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%', skewX: -20 }}
                whileHover={{ x: '200%' }}
                transition={{ duration: 0.6 }}
              ></motion.div>
              <span className="relative flex items-center gap-3">
                <Camera className="w-7 h-7 drop-shadow-lg" />
                <span className="drop-shadow-md">Open AR Camera</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-2xl"
                >
                  →
                </motion.span>
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/map')}
              className="group bg-white/5 backdrop-blur-2xl border-2 border-white/20 text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-white/10 hover:border-white/30 transition-all flex items-center gap-3 shadow-xl hover:shadow-2xl hover:shadow-white/10"
            >
              <Play className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span>Watch Demo</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/weather')}
              className="group relative bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-600 text-white px-12 py-6 rounded-2xl font-black text-xl shadow-2xl shadow-blue-500/60 flex items-center gap-3 overflow-hidden border border-blue-400/30"
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%', skewX: -20 }}
                whileHover={{ x: '200%' }}
                transition={{ duration: 0.6 }}
              ></motion.div>
              <span className="relative flex items-center gap-3">
                <Cloud className="w-7 h-7 drop-shadow-lg" />
                <span className="drop-shadow-md">Weather Data</span>
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/nasa-earth')}
              className="group relative bg-gradient-to-br from-orange-500 via-amber-600 to-yellow-600 text-white px-12 py-6 rounded-2xl font-black text-xl shadow-2xl shadow-orange-500/60 flex items-center gap-3 overflow-hidden border border-orange-400/30"
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%', skewX: -20 }}
                whileHover={{ x: '200%' }}
                transition={{ duration: 0.6 }}
              ></motion.div>
              <span className="relative flex items-center gap-3">
                <Globe className="w-7 h-7 drop-shadow-lg" />
                <span className="drop-shadow-md">NASA Satellites</span>
              </span>
            </motion.button>
          </motion.div>

          {/* Scroll Indicator - Enhanced */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex flex-col items-center gap-3 text-white/50 cursor-pointer hover:text-white/80 transition-colors group"
            >
              <span className="text-sm font-semibold tracking-wider uppercase group-hover:text-emerald-400 transition-colors">Discover More</span>
              <div className="relative">
                <ChevronDown className="w-7 h-7" />
                <motion.div
                  animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 1.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0"
                >
                  <ChevronDown className="w-7 h-7 text-emerald-400" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Live Stats Bar - North America Data */}
        <div className="container mx-auto px-6 py-12">
          <LiveGlobalImpact />
        </div>

        {/* Main Feature Cards */}
        <div className="container mx-auto px-6 py-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-black text-center mb-16"
          >
            <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Revolutionary Features
            </span>
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            
            {/* AR Witness Card - Premium Hero Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:row-span-2"
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -8 }}
                onClick={() => navigate('/witness')}
                className="group relative cursor-pointer h-full"
              >
                {/* Animated Glow Border */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-500 rounded-[2rem] blur-2xl opacity-60 group-hover:opacity-100 transition-all duration-500"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ backgroundSize: '200% 200%' }}
                ></motion.div>

                <div className="relative bg-gradient-to-br from-emerald-950/95 via-green-950/90 to-emerald-900/95 backdrop-blur-3xl rounded-[2rem] p-12 border-2 border-emerald-500/40 overflow-hidden h-full flex flex-col shadow-2xl shadow-emerald-900/50">
                  
                  {/* Animated Shimmer */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent"
                    animate={{ x: ['-200%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  ></motion.div>

                  <div className="relative z-10 flex-1 flex flex-col">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-10">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.15 }}
                        transition={{ duration: 0.7, type: "spring" }}
                        className="relative"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute -inset-4 bg-emerald-400/40 rounded-3xl blur-2xl"
                        ></motion.div>
                        <div className="relative bg-gradient-to-br from-emerald-500/40 to-green-500/40 p-7 rounded-3xl border-2 border-emerald-400/60 backdrop-blur-2xl shadow-2xl shadow-emerald-500/30">
                          <Camera className="w-16 h-16 text-emerald-300 drop-shadow-lg" />
                        </div>
                      </motion.div>

                      <motion.div
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="flex items-center gap-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-black px-6 py-3 rounded-full shadow-2xl shadow-red-500/60 border border-red-400/50"
                      >
                        <motion.div
                          animate={{ opacity: [1, 0.4, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="relative"
                        >
                          <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                          <div className="absolute inset-0 w-2.5 h-2.5 bg-white rounded-full animate-ping"></div>
                        </motion.div>
                        <span className="tracking-wide drop-shadow">LIVE NASA DATA</span>
                      </motion.div>
                    </div>
                    
                    <h2 className="text-6xl font-black text-white mb-6 group-hover:text-emerald-400 transition-colors">
                      AR Pollution Witness
                    </h2>
                    
                    <p className="text-white/90 text-2xl mb-8 leading-relaxed font-light">
                      Point your camera and <span className="text-emerald-400 font-bold">SEE</span> invisible pollution in real-time using NASA TEMPO satellite data. 
                      Document toxic clouds across North America, identify sources, and share evidence with 487K+ witnesses.
                    </p>

                    {/* Feature Pills - Enhanced */}
                    <div className="grid grid-cols-3 gap-5 mb-10">
                      {[
                        { icon: Eye, label: 'See', sublabel: 'Real-time AR', color: 'emerald', gradient: 'from-emerald-500/20 to-green-500/20', border: 'border-emerald-500/40' },
                        { icon: Camera, label: 'Capture', sublabel: 'NASA Data', color: 'green', gradient: 'from-green-500/20 to-teal-500/20', border: 'border-green-500/40' },
                        { icon: Target, label: 'Track', sublabel: 'Polluters', color: 'teal', gradient: 'from-teal-500/20 to-cyan-500/20', border: 'border-teal-500/40' },
                      ].map((feature, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0.8, y: 20 }}
                          whileInView={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.15, type: "spring" }}
                          whileHover={{ scale: 1.12, rotate: 3, y: -5 }}
                          className={`bg-gradient-to-br ${feature.gradient} backdrop-blur-2xl rounded-2xl p-6 text-center border-2 ${feature.border} hover:border-${feature.color}-400/70 transition-all shadow-lg hover:shadow-2xl hover:shadow-${feature.color}-500/30`}
                        >
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                            className="inline-block mb-3"
                          >
                            <feature.icon className={`w-8 h-8 text-${feature.color}-400 drop-shadow-lg`} />
                          </motion.div>
                          <div className="text-base font-black text-white mb-1">{feature.label}</div>
                          <div className="text-xs text-white/70 font-semibold">{feature.sublabel}</div>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* CTA - Enhanced */}
                    <motion.div
                      className="flex items-center gap-5 text-emerald-300 font-black text-2xl mt-auto group/cta cursor-pointer"
                      whileHover={{ gap: '2.5rem', x: 5 }}
                    >
                      <span className="drop-shadow-lg group-hover/cta:text-white transition-colors">Launch NASA AR Camera</span>
                      <motion.span
                        animate={{ x: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="text-4xl drop-shadow-lg"
                      >→</motion.span>
                    </motion.div>

                    {/* Stats Row - Enhanced */}
                    <div className="grid grid-cols-3 gap-5 mt-10 pt-8 border-t-2 border-white/20">
                      {[
                        { value: '94%', label: 'Accuracy', icon: TrendingUp },
                        { value: '487K', label: 'Users', icon: Users },
                        { value: '24/7', label: 'Active', icon: Activity }
                      ].map((stat, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          whileHover={{ scale: 1.1, y: -3 }}
                          className="text-center bg-emerald-500/10 rounded-2xl py-4 px-3 backdrop-blur-xl border border-emerald-500/30 hover:border-emerald-400/50 transition-all"
                        >
                          <stat.icon className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                          <div className="text-3xl font-black text-emerald-300 drop-shadow-lg mb-1">{stat.value}</div>
                          <div className="text-xs text-white/70 font-semibold uppercase tracking-wider">{stat.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Community Map Card - North America */}
            <RealMapStats onClick={() => navigate('/map')} />

            {/* Personal Dashboard Card - North America */}
            <RealProfileStats onClick={() => navigate('/profile')} />
          </div>
        </div>

        {/* How It Works Section - Enhanced */}
        <div className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 rounded-[2.5rem] blur-3xl opacity-30"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.3, 0.4, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative bg-gradient-to-br from-white/10 via-white/5 to-white/[0.02] backdrop-blur-3xl rounded-[2.5rem] p-16 md:p-20 border-2 border-white/20 shadow-2xl">
              
              <div className="text-center mb-16">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-6xl font-black mb-6"
                >
                  <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    How It Works
                  </span>
                </motion.h2>
                <p className="text-white/60 text-xl font-light">Three steps to environmental justice in North America</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-12 relative">
                {[
                  { 
                    num: "01", 
                    title: "See Pollution", 
                    desc: "Open the AR camera to visualize invisible air pollution using real NASA TEMPO satellite data covering USA, Canada & Mexico",
                    gradient: "from-emerald-500 to-green-500",
                    icon: Eye,
                    color: "emerald"
                  },
                  { 
                    num: "02", 
                    title: "Document Evidence", 
                    desc: "Capture photos with pollution overlays, NASA data, geolocation, and timestamps - saved to your profile for legal documentation",
                    gradient: "from-blue-500 to-cyan-500",
                    icon: Camera,
                    color: "blue"
                  },
                  { 
                    num: "03", 
                    title: "Create Impact", 
                    desc: "Share with 487K+ North American witnesses, track polluters across the continent, organize action, and demand accountability",
                    gradient: "from-purple-500 to-pink-500",
                    icon: Shield,
                    color: "purple"
                  }
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2, type: "spring" }}
                    className="relative group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.06, rotate: 2, y: -8 }}
                      className="text-center"
                    >
                      <div className="relative inline-block mb-10">
                        <motion.div
                          className={`absolute -inset-5 bg-gradient-to-r ${step.gradient} rounded-[2rem] blur-3xl opacity-40 group-hover:opacity-80 transition-all duration-500`}
                          animate={{ scale: [1, 1.15, 1], rotate: [0, 5, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.7, type: "spring" }}
                          className={`relative bg-gradient-to-br ${step.gradient} w-28 h-28 rounded-[2rem] flex items-center justify-center shadow-2xl border-2 border-white/20`}
                        >
                          <step.icon className="w-14 h-14 text-white drop-shadow-2xl" />
                        </motion.div>
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          className={`absolute -top-4 -right-4 bg-gradient-to-br ${step.gradient} text-white w-12 h-12 rounded-full flex items-center justify-center font-black text-base shadow-2xl border-2 border-white/30`}
                        >
                          {step.num}
                        </motion.div>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-black text-white mb-5 drop-shadow-lg">{step.title}</h3>
                      <p className="text-white/80 leading-relaxed text-lg font-medium">{step.desc}</p>
                    </motion.div>
                    
                    {/* Connector - Enhanced */}
                    {idx < 2 && (
                      <motion.div
                        className="hidden md:block absolute top-14 left-full w-full h-1.5"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 + 0.5, duration: 0.8, type: "spring" }}
                      >
                        <div className={`w-full h-full bg-gradient-to-r ${step.gradient} opacity-50 rounded-full shadow-lg`} />
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-r ${step.gradient} rounded-full blur-sm`}
                          animate={{ opacity: [0.3, 0.7, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer - Enhanced */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 py-20 text-center border-t-2 border-white/10"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <motion.div
              className="w-32 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-6 h-6 text-emerald-400 drop-shadow-lg" />
            </motion.div>
            <motion.div
              className="w-32 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-xl md:text-2xl mb-4 font-medium"
          >
            Built with <span className="text-emerald-400 font-bold">NASA Earth Data</span> for cleaner air across North America
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-white/50 text-sm md:text-base font-semibold tracking-wider"
          >
            NASA Space Apps Challenge 2025 • <span className="text-emerald-400">BreathePrint</span> • USA • Canada • Mexico
          </motion.p>

          {/* Additional footer decoration */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex items-center justify-center gap-6"
          >
            {[Globe, Wind, Shield].map((Icon, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:border-emerald-400/50 transition-all"
              >
                <Icon className="w-5 h-5 text-white/40 hover:text-emerald-400 transition-colors" />
              </motion.div>
            ))}
          </motion.div>
        </motion.footer>

      </div>
    </div>
  );
};

export default Home;