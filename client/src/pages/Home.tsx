import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useBanners, useContent, useMentors, useNews, usePartners, useBranches, useCreateEnrollment, useRateMentor } from "@/hooks/use-content";
import { motion } from "framer-motion";
import { MapPin, Star, Calendar, ArrowRight, User, Briefcase, GraduationCap } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

// --- Sections ---

function Hero() {
  const { data: banners } = useBanners();
  const { t } = useLanguage();
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);

  return (
    <div className="relative pt-32 pb-20 px-4 min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary font-medium text-sm mb-6">
            {t.enrolling}
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 text-foreground">
            {t.masterTech} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Tech</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            {t.heroDescription}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full px-8 h-12 text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
              {t.startLearning}
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base backdrop-blur-sm bg-background/50">
              {t.viewCourses}
            </Button>
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[2.5rem] blur-xl opacity-20" />
          <div className="relative rounded-[2rem] overflow-hidden border border-border/50 shadow-2xl bg-card" ref={emblaRef}>
            <div className="flex">
              {banners?.length ? (
                banners.map((banner) => (
                  <div key={banner.id} className="flex-[0_0_100%] min-w-0 relative aspect-[4/3]">
                    {/* HTML comments for dynamic images */}
                    {/* Dynamic images from admin panel banner uploads */}
                    <img 
                      src={banner.imageUrl || "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"} 
                      alt="Banner" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))
              ) : (
                <div className="flex-[0_0_100%] min-w-0 relative aspect-[4/3] bg-muted flex items-center justify-center">
                  <p className="text-muted-foreground">No banners yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Partners() {
  const { data: partners } = usePartners();
  const { t } = useLanguage();
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [Autoplay({ delay: 2000, stopOnInteraction: false })]);

  if (!partners || partners.length === 0) return null;

  return (
    <section className="py-12 border-y border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">{t.trustedByLeaders}</p>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-12 items-center">
            {partners.map((partner) => (
              <div key={partner.id} className="flex-[0_0_auto] min-w-0 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
                {/* Dynamic partner logo */}
                <img src={partner.logoUrl} alt={partner.name} className="h-8 md:h-12 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const { data: content } = useContent("about_us");
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">{t.aboutUs}</h2>
        <GlassCard className="text-lg md:text-xl leading-relaxed text-muted-foreground">
          {content?.content || t.aboutDescription}
        </GlassCard>
      </div>
    </section>
  );
}

function Mentors() {
  const { data: mentors } = useMentors();
  const { mutate: rate } = useRateMentor();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [hoverRating, setHoverRating] = useState<Record<number, number>>({});

  return (
    <section id="mentors" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">{t.meetOurMentors}</h2>
          <p className="text-muted-foreground text-lg">{t.learnFromBest}</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentors?.map((mentor, idx) => (
            <GlassCard key={mentor.id} delay={idx * 0.1} className="flex flex-col h-full">
              <div className="aspect-square rounded-xl overflow-hidden mb-6 bg-muted">
                {/* Dynamic mentor photo */}
                <img 
                  src={mentor.photoUrl} 
                  alt={mentor.name} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold mb-2">{mentor.name}</h3>
              <p className="text-muted-foreground flex-grow mb-6">{mentor.bio}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onMouseEnter={() => setHoverRating(prev => ({ ...prev, [mentor.id]: star }))}
                      onMouseLeave={() => setHoverRating(prev => ({ ...prev, [mentor.id]: 0 }))}
                      onClick={() => {
                        rate({ id: mentor.id, rating: star }, {
                          onSuccess: () => toast({ title: "Thanks for rating!", description: "Your feedback helps us improve." })
                        });
                      }}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        className={`w-5 h-5 ${
                          star <= (hoverRating[mentor.id] || Number(mentor.ratingAvg) || 0)
                            ? "fill-yellow-400 text-yellow-400" 
                            : "text-muted-foreground/30"
                        }`} 
                      />
                    </button>
                  ))}
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {Number(mentor.ratingAvg).toFixed(1)} ({mentor.ratingCount})
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Branches() {
  const { data: branches } = useBranches();
  const { t } = useLanguage();

  return (
    <section id="branches" className="py-24 px-4 bg-black text-white relative overflow-hidden">
      {/* Abstract bg lines */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 text-center">{t.ourCampuses}</h2>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {branches?.map((branch) => (
              <div key={branch.id} className="group p-6 rounded-2xl border border-white/10 hover:bg-white/5 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{branch.name}</h3>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-4 h-4" />
                      {branch.address}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-sm text-gray-500 pt-4 border-t border-white/5">
                  Admin: {branch.adminInfo}
                </div>
              </div>
            ))}
          </div>
          
          <div className="h-[500px] rounded-2xl overflow-hidden bg-white/5 border border-white/10 relative">
            {/* Simple static map placeholder or iframe if coords existed */}
            <iframe 
              src="https://yandex.com/map-widget/v1/?ll=69.2401,41.2995&z=12" 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              className="grayscale invert contrast-125 opacity-80"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsSection() {
  const { data: news } = useNews();
  const { t } = useLanguage();

  return (
    <section id="news" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-12">{t.news}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news?.map((item, idx) => (
            <GlassCard key={item.id} delay={idx * 0.1} className="p-0 overflow-hidden group">
              {item.imageUrl && (
                <div className="h-48 overflow-hidden">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-primary mb-3">
                  <Calendar className="w-3 h-3" />
                  {new Date(item.createdAt!).toLocaleDateString()}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground line-clamp-3">{item.content}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

const enrollmentSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phoneNumber: z.string().min(9, "Phone number is required"),
  location: z.string().min(2, "Location is required"),
  experienceYears: z.string().transform(val => parseInt(val)),
});

type EnrollmentForm = z.input<typeof enrollmentSchema>;

function EnrollmentDialog() {
  const { mutate, isPending } = useCreateEnrollment();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  
  const form = useForm<EnrollmentForm>({
    resolver: zodResolver(enrollmentSchema),
  });

  const onSubmit = (data: EnrollmentForm) => {
    mutate({ ...data, experienceYears: data.experienceYears.toString() } as any, {
      onSuccess: () => {
        toast({ title: "Application Sent!", description: "We will contact you shortly." });
        setOpen(false);
        form.reset();
      },
      onError: () => {
        toast({ title: "Error", description: "Something went wrong.", variant: "destructive" });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className="fixed bottom-8 right-8 z-40">
           <Button size="lg" className="rounded-full shadow-2xl h-16 px-8 text-lg bg-primary text-primary-foreground hover:scale-105 transition-all animate-bounce">
             Apply Now
           </Button>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md glass border-white/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">Join the Course</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input {...form.register("name")} className="pl-10 rounded-xl bg-background/50" placeholder="John Doe" />
            </div>
            {form.formState.errors.name && <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Phone Number</label>
            <div className="relative">
              <div className="absolute left-3 top-3 w-4 h-4 text-muted-foreground flex items-center justify-center font-bold text-xs">+</div>
              <Input {...form.register("phoneNumber")} className="pl-10 rounded-xl bg-background/50" placeholder="998901234567" />
            </div>
            {form.formState.errors.phoneNumber && <p className="text-xs text-destructive">{form.formState.errors.phoneNumber.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input {...form.register("location")} className="pl-10 rounded-xl bg-background/50" placeholder="Tashkent, Uzbekistan" />
            </div>
            {form.formState.errors.location && <p className="text-xs text-destructive">{form.formState.errors.location.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Trading Experience</label>
            <Select onValueChange={(val) => form.setValue("experienceYears", val)}>
              <SelectTrigger className="rounded-xl bg-background/50 pl-10 relative">
                <Briefcase className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <SelectValue placeholder="Select years" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Beginner (0 years)</SelectItem>
                <SelectItem value="1">1-2 years</SelectItem>
                <SelectItem value="3">3-5 years</SelectItem>
                <SelectItem value="5">5+ years</SelectItem>
              </SelectContent>
            </Select>
            {form.formState.errors.experienceYears && <p className="text-xs text-destructive">{form.formState.errors.experienceYears.message}</p>}
          </div>

          <Button type="submit" className="w-full rounded-xl h-12 text-base" disabled={isPending}>
            {isPending ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Partners />
      <About />
      <Mentors />
      <Branches />
      <NewsSection />
      <EnrollmentDialog />
      <Footer />
    </div>
  );
}
