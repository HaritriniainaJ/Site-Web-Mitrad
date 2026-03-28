import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import testimonialsBg from "@/assets/testimonials-bg.png";
import minia1 from "@/assets/minia1.png";
import minia2 from "@/assets/minia2.png";
import minia3 from "@/assets/minia3.png";
import minia4 from "@/assets/minia4.png";

import fb1  from "@/assets/feedbacks/1.png";
import fb2  from "@/assets/feedbacks/2.png";
import fb3  from "@/assets/feedbacks/3.png";
import fb4  from "@/assets/feedbacks/4.png";
import fb5  from "@/assets/feedbacks/5.png";
import fb6  from "@/assets/feedbacks/6.png";
import fb7  from "@/assets/feedbacks/7.png";
import fb8  from "@/assets/feedbacks/8.png";
import fb9  from "@/assets/feedbacks/9.png";
import fb10 from "@/assets/feedbacks/10.png";
import fb11 from "@/assets/feedbacks/11.png";
import fb12 from "@/assets/feedbacks/12.png";
import fb13 from "@/assets/feedbacks/13.png";
import fb14 from "@/assets/feedbacks/14.png";
import fb15 from "@/assets/feedbacks/15.png";
import fb16 from "@/assets/feedbacks/16.png";
import fb17 from "@/assets/feedbacks/17.png";
import fb18 from "@/assets/feedbacks/18.png";
import fb19 from "@/assets/feedbacks/19.png";
import fb20 from "@/assets/feedbacks/20.png";

const videoTestimonials = [
  { name: "Tefy",      youtubeId: "uLAN5BblEaQ", thumbnail: minia1 },
  { name: "Yassime",   youtubeId: "50fqPWosrX0", thumbnail: minia2 },
  { name: "Bemamy",    youtubeId: "nGGoe79rYfU", thumbnail: minia3 },
  { name: "Natachaad", youtubeId: "i5RYoExPkPg", thumbnail: minia4 },
];

const feedbackCaptures = [
  fb1, fb2, fb3, fb4, fb5, fb6, fb7, fb8, fb9, fb10,
  fb11, fb12, fb13, fb14, fb15, fb16, fb17, fb18, fb19, fb20,
];

const SLIDE_DURATION = 3500;

const StarRating = ({ value }: { value: number }) => {
  const full = Math.floor(value);
  const half = value % 1 >= 0.5;
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full || (i === full && half);
        return (
          <svg key={i} className="w-3.5 h-3.5" viewBox="0 0 24 24"
            fill={filled ? "rgb(251,191,36)" : "none"}
            stroke="rgb(251,191,36)" strokeWidth="1.5"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      })}
    </div>
  );
};

const VideoCard = ({
  t, i, inView,
}: {
  t: (typeof videoTestimonials)[0];
  i: number;
  inView: boolean;
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative group w-full h-full"
    >
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-b from-primary/30 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />

      <div className="relative h-full rounded-2xl overflow-hidden border border-white/[0.08] bg-black/60">
        {!isPlaying ? (
          <button
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 w-full h-full"
            aria-label={`Voir le témoignage de ${t.name}`}
          >
            <img src={t.thumbnail} alt={t.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping scale-150" />
                <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping scale-125" style={{ animationDelay: "0.3s" }} />
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-9 h-9 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center"
                  style={{ boxShadow: "0 0 30px rgba(255,255,255,0.3), 0 0 60px rgba(59,130,246,0.2)" }}
                >
                  <svg className="w-3.5 h-3.5 md:w-5 md:h-5 fill-primary translate-x-0.5" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </motion.div>
              </div>
            </div>

            <div className="absolute bottom-0 inset-x-0 p-2 md:p-4">
              <div className="w-6 h-0.5 md:w-8 bg-primary mb-1.5 md:mb-2.5 group-hover:w-10 md:group-hover:w-12 transition-all duration-500" />
              <p className="font-display text-xs md:text-sm font-bold text-white">{t.name}</p>
              <p className="text-[9px] md:text-[10px] text-white/40 font-mono mt-0.5">MITrad Academy</p>
            </div>
          </button>
        ) : (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${t.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={`Témoignage ${t.name}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </motion.div>
  );
};

const FeedbackPanel = ({ inView }: { inView: boolean }) => {
  const [index, setIndex]         = useState(0);
  const [progress, setProgress]   = useState(0);
  const [paused, setPaused]       = useState(false);
  const [direction, setDirection] = useState(1);
  const total = feedbackCaptures.length;

  const goTo = useCallback((next: number, dir = 1) => {
    setDirection(dir);
    setIndex((next + total) % total);
    setProgress(0);
  }, [total]);

  const next = useCallback(() => goTo(index + 1,  1), [index, goTo]);
  const prev = useCallback(() => goTo(index - 1, -1), [index, goTo]);

  useEffect(() => {
    if (!inView || paused) return;
    const TICK  = 20;
    const STEPS = SLIDE_DURATION / TICK;
    const pt = setInterval(() => setProgress((p) => Math.min(p + 100 / STEPS, 100)), TICK);
    const st = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % total);
      setProgress(0);
    }, SLIDE_DURATION);
    return () => { clearInterval(pt); clearInterval(st); };
  }, [inView, paused, index, total]);

  const variants = {
    enter:  (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: {                   x: "0%",                         opacity: 1 },
    exit:   (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-3 w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-mono font-bold text-white/35 uppercase tracking-widest">
            Avis étudiants
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-yellow-400/20 bg-yellow-400/5">
          <StarRating value={4.7} />
          <span className="text-xs font-bold text-yellow-300">4,7</span>
          <span className="hidden sm:inline text-[10px] text-white/30 font-mono">note moyenne</span>
        </div>
      </div>

      {/* Zone image carousel */}
      <div
        className="relative rounded-2xl overflow-hidden border border-white/[0.07] bg-black/60 w-full"
        style={{ height: "340px" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-primary/10 to-transparent blur-lg pointer-events-none z-0" />

        <img
          src={feedbackCaptures[index]}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-20 pointer-events-none"
        />

        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 z-10 flex items-center justify-center p-4"
          >
            <img
              src={feedbackCaptures[index]}
              alt={`Avis étudiant ${index + 1}`}
              className="w-full h-full object-contain rounded-lg"
              draggable={false}
              style={{ maxHeight: "100%" }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Badge vérifié */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 border border-primary/30 backdrop-blur-sm">
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="rgb(59,130,246)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 12l2 2 4-4" />
            <path d="M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
          <span className="text-[9px] font-mono font-bold text-primary uppercase tracking-wider">Vérifié</span>
        </div>

        {paused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/80 border border-white/10"
          >
            <div className="flex gap-[3px]">
              <div className="w-[3px] h-3 bg-white/50 rounded-full" />
              <div className="w-[3px] h-3 bg-white/50 rounded-full" />
            </div>
            <span className="text-[9px] text-white/40 font-mono">pause</span>
          </motion.div>
        )}
      </div>

      {/* Contrôles */}
      <div className="flex items-center gap-3">
        <div className="flex gap-1.5">
          <button onClick={prev} aria-label="Précédent"
            className="w-8 h-8 rounded-full border border-white/10 bg-black/50 backdrop-blur-sm flex items-center justify-center hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
          >
            <svg className="w-3.5 h-3.5 text-white/50" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button onClick={next} aria-label="Suivant"
            className="w-8 h-8 rounded-full border border-white/10 bg-black/50 backdrop-blur-sm flex items-center justify-center hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
          >
            <svg className="w-3.5 h-3.5 text-white/50" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 relative h-[2px] bg-white/[0.08] rounded-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-primary rounded-full"
            style={{ width: `${progress}%`, transition: "none" }}
          />
        </div>

        <div className="hidden sm:flex items-center gap-1">
          {feedbackCaptures.map((_, i) => (
            <button key={i} onClick={() => goTo(i, i > index ? 1 : -1)} aria-label={`Avis ${i + 1}`}>
              <div
                className="rounded-full transition-all duration-300"
                style={{
                  width:           i === index ? 14 : 4,
                  height:          4,
                  backgroundColor: i === index ? "rgb(59,130,246)" : "rgba(255,255,255,0.12)",
                }}
              />
            </button>
          ))}
        </div>

        <span className="sm:hidden text-[10px] font-mono text-white/30">
          {index + 1}/{total}
        </span>
      </div>
    </motion.div>
  );
};

const VideoTestimonials = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonial" className="relative overflow-hidden section-padding" ref={ref}>

      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={testimonialsBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          initial={{ scale: 1.06 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 10, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-primary font-bold tracking-widest uppercase">
              Témoignages vidéo · Résultats réels
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Nos étudiants parlent{" "}
            <span className="gradient-text">mieux que nous.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Pas des acteurs. Pas des scripts. Des vraies personnes, de vrais résultats.
          </p>
        </motion.div>

        {/* Layout : vidéos en haut, carousel en bas */}
        <div className="flex flex-col gap-8">

          {/* Vidéos */}
          <div
            className="flex gap-3 md:gap-5 overflow-x-auto md:overflow-visible pb-2 md:pb-0 snap-x snap-mandatory md:snap-none scroll-px-4 justify-start md:justify-center"
            style={{ scrollbarWidth: "none" }}
          >
            {videoTestimonials.map((t, i) => (
              <div
                key={t.name}
                className="snap-start flex-shrink-0"
                style={{ width: "clamp(140px, 22vw, 220px)", aspectRatio: "9/16" }}
              >
                <VideoCard t={t} i={i} inView={inView} />
              </div>
            ))}
          </div>

          {/* Carousel feedback */}
          <div className="w-full max-w-4xl mx-auto">
            <FeedbackPanel inView={inView} />
          </div>

        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="flex items-center justify-center gap-3 mt-12"
        >
          <div className="h-px w-16 bg-white/10" />
          <span className="text-[11px] text-white/25 font-mono tracking-widest uppercase">
            Clique pour regarder
          </span>
          <div className="h-px w-16 bg-white/10" />
        </motion.div>

      </div>
    </section>
  );
};

export default VideoTestimonials;