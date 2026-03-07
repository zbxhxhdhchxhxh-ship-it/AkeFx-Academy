import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminProtectedRoute } from "@/components/AdminProtectedRoute";
import { 
  useBanners, useCreateBanner, useDeleteBanner,
  useNews, useCreateNews, useDeleteNews,
  usePartners, useCreatePartner, useDeletePartner,
  useMentors, useCreateMentor, useDeleteMentor,
  useBranches, useCreateBranch, useDeleteBranch,
  useSocials, useCreateSocial, useDeleteSocial,
  useContent, useUpdateContent,
  useEnrollments, useDeleteEnrollment
} from "@/hooks/use-content";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Trash2, Plus, LogOut, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";
import { clearAdminAuth, getCurrentAdminPassword } from "@/lib/auth-storage";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useState } from "react";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  const handleLogout = () => {
    clearAdminAuth();
    setLocation("/login");
  };

  const AdminContent = () => {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
            <h1 className="text-4xl font-display font-bold">{t.adminPanel}</h1>
            <div className="flex gap-4 flex-wrap">
              <LanguageSwitcher />
              <Link href="/"><Button variant="outline">{t.viewSite}</Button></Link>
              <Button variant="destructive" onClick={handleLogout} data-testid="button-logout">{t.logout}</Button>
            </div>
          </div>

        <Tabs defaultValue="enrollments" className="space-y-8">
          <TabsList className="bg-muted p-1 rounded-xl h-auto flex-wrap gap-2">
            <TabsTrigger value="enrollments" className="rounded-lg">{t.applications}</TabsTrigger>
            <TabsTrigger value="banners" className="rounded-lg">{t.banners}</TabsTrigger>
            <TabsTrigger value="news" className="rounded-lg">{t.news}</TabsTrigger>
            <TabsTrigger value="mentors" className="rounded-lg">Mentors</TabsTrigger>
            <TabsTrigger value="partners" className="rounded-lg">{t.partners}</TabsTrigger>
            <TabsTrigger value="branches" className="rounded-lg">Branches</TabsTrigger>
            <TabsTrigger value="socials" className="rounded-lg">{t.socials}</TabsTrigger>
            <TabsTrigger value="content" className="rounded-lg">{t.content}</TabsTrigger>
            <TabsTrigger value="password" className="rounded-lg">{t.changePassword}</TabsTrigger>
          </TabsList>

          <TabsContent value="enrollments">
            <EnrollmentsManager />
          </TabsContent>
          <TabsContent value="banners">
            <BannersManager />
          </TabsContent>
          <TabsContent value="news">
            <NewsManager />
          </TabsContent>
          <TabsContent value="mentors">
            <MentorsManager />
          </TabsContent>
          <TabsContent value="partners">
            <PartnersManager />
          </TabsContent>
          <TabsContent value="branches">
            <BranchesManager />
          </TabsContent>
          <TabsContent value="socials">
            <SocialsManager />
          </TabsContent>
          <TabsContent value="content">
            <ContentManager />
          </TabsContent>
          <TabsContent value="password">
            <PasswordManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
    );
  };

  return (
    <AdminProtectedRoute>
      <AdminContent />
    </AdminProtectedRoute>
  );
}

function EnrollmentsManager() {
  const { data: enrollments } = useEnrollments();
  const { mutate: del } = useDeleteEnrollment();
  const { toast } = useToast();

  const handleDelete = (id: number, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}'s application?`)) {
      del(id, {
        onSuccess: () => {
          toast({ title: "Deleted", description: `${name}'s application has been removed.` });
        },
        onError: () => {
          toast({ title: "Error", description: "Failed to delete enrollment.", variant: "destructive" });
        }
      });
    }
  };

  return (
    <Card>
      <CardHeader><CardTitle>Applications ({enrollments?.length || 0})</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-4">
          {enrollments?.map((e) => (
            <div key={e.id} className="p-4 border rounded-lg flex justify-between items-center gap-4">
              <div className="flex-grow">
                <h3 className="font-bold text-lg">{e.name}</h3>
                <p className="font-medium text-primary">{e.phoneNumber}</p>
                <p className="text-muted-foreground">{e.location} • {e.experienceYears} years exp.</p>
                <p className="text-xs text-muted-foreground mt-1">{new Date(e.createdAt!).toLocaleString()}</p>
              </div>
              <div className="flex gap-2 items-center">
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium uppercase">
                  {e.status}
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(e.id, e.name)}
                  className="gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
          ))}
          {enrollments?.length === 0 && <p className="text-muted-foreground text-center py-8">No applications yet.</p>}
        </div>
      </CardContent>
    </Card>
  );
}

function BannersManager() {
  const { data: banners } = useBanners();
  const { mutate: create } = useCreateBanner();
  const { mutate: del } = useDeleteBanner();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 3 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image smaller than 3MB",
          variant: "destructive"
        });
        return;
      }
      setBannerFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const compressImage = (base64: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        
        const maxWidth = 800;
        const maxHeight = 600;
        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
    });
  };

  const onSubmit = async (data: any) => {
    if (bannerFile) {
      setIsSubmitting(true);
      try {
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64 = reader.result as string;
          const compressed = await compressImage(base64);
          
          create(
            { ...data, imageUrl: compressed },
            {
              onSuccess: () => {
                reset();
                setBannerFile(null);
                setBannerPreview(null);
                toast({ title: "Created" });
                setIsSubmitting(false);
              },
              onError: (error: any) => {
                setIsSubmitting(false);
                toast({
                  title: "Error",
                  description: error?.message || "Failed to create banner",
                  variant: "destructive"
                });
              }
            }
          );
        };
        reader.readAsDataURL(bannerFile);
      } catch (error) {
        setIsSubmitting(false);
        toast({
          title: "Error",
          description: "Failed to process image",
          variant: "destructive"
        });
      }
    } else if (data.imageUrl) {
      setIsSubmitting(true);
      create(data, {
        onSuccess: () => {
          reset();
          toast({ title: "Created" });
          setIsSubmitting(false);
        },
        onError: (error: any) => {
          setIsSubmitting(false);
          toast({
            title: "Error",
            description: error?.message || "Failed to create banner",
            variant: "destructive"
          });
        }
      });
    } else {
      toast({
        title: "Error",
        description: "Please upload an image or provide a URL",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Add Banner</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Banner Image (Upload or URL)</label>
              {bannerPreview && (
                <div className="relative w-full h-32 rounded-lg overflow-hidden bg-muted mb-2">
                  <img src={bannerPreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => { setBannerFile(null); setBannerPreview(null); }}
                    className="absolute top-1 right-1 bg-destructive text-white p-1 rounded text-xs"
                    disabled={isSubmitting}
                  >
                    ✕
                  </button>
                </div>
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={handleBannerChange}
                placeholder="Upload banner image (max 3MB)"
                disabled={isSubmitting}
              />
              <p className="text-xs text-muted-foreground">or</p>
              <Input {...register("imageUrl")} placeholder="Image URL (Unsplash or hosted)" disabled={isSubmitting} />
            </div>
            <Button type="submit" disabled={isSubmitting}>
              <Plus className="w-4 h-4 mr-2" /> {isSubmitting ? "Creating..." : "Add"}
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Existing Banners</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {banners?.map(b => (
            <div key={b.id} className="flex items-center gap-4 border p-2 rounded">
              <img src={b.imageUrl} className="w-16 h-10 object-cover rounded bg-muted" alt="" />
              <div className="flex-1 truncate text-sm">{b.imageUrl.substring(0, 50)}...</div>
              <Button variant="ghost" size="icon" onClick={() => del(b.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function NewsManager() {
  const { data: news } = useNews();
  const { mutate: create } = useCreateNews();
  const { mutate: del } = useDeleteNews();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();
  const [newsFile, setNewsFile] = useState<File | null>(null);
  const [newsPreview, setNewsPreview] = useState<string | null>(null);

  const handleNewsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewsFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewsPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: any) => {
    if (newsFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        create(
          { ...data, imageUrl: reader.result as string },
          {
            onSuccess: () => {
              reset();
              setNewsFile(null);
              setNewsPreview(null);
              toast({ title: "Posted" });
            }
          }
        );
      };
      reader.readAsDataURL(newsFile);
    } else {
      create(data, { onSuccess: () => { reset(); toast({ title: "Posted" }); } });
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <Card>
        <CardHeader><CardTitle>Post News</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("title", { required: true })} placeholder="Title" />
            <div className="space-y-2">
              <label className="text-sm font-medium">Image (Upload or URL)</label>
              {newsPreview && (
                <div className="relative w-full h-32 rounded-lg overflow-hidden bg-muted mb-2">
                  <img src={newsPreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => { setNewsFile(null); setNewsPreview(null); }}
                    className="absolute top-1 right-1 bg-destructive text-white p-1 rounded text-xs"
                  >
                    ✕
                  </button>
                </div>
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={handleNewsChange}
                placeholder="Upload image"
              />
              <p className="text-xs text-muted-foreground">or</p>
              <Input {...register("imageUrl")} placeholder="Image URL" />
            </div>
            <Textarea {...register("content", { required: true })} placeholder="Content" />
            <Button type="submit">Post</Button>
          </form>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {news?.map(n => (
          <Card key={n.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <CardTitle className="text-base">{n.title}</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => del(n.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2">{n.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function MentorsManager() {
  const { data: mentors } = useMentors();
  const { mutate: create } = useCreateMentor();
  const { mutate: del } = useDeleteMentor();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image smaller than 2MB",
          variant: "destructive"
        });
        return;
      }
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const compressImage = (base64: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        
        // Resize if too large
        const maxWidth = 400;
        const maxHeight = 400;
        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        
        // Compress with quality 0.8
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
    });
  };

  const onSubmit = async (data: any) => {
    if (photoFile) {
      setIsSubmitting(true);
      try {
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64 = reader.result as string;
          const compressed = await compressImage(base64);
          
          create(
            { ...data, photoUrl: compressed },
            {
              onSuccess: () => {
                reset();
                setPhotoFile(null);
                setPhotoPreview(null);
                toast({ title: "Added Mentor" });
                setIsSubmitting(false);
              },
              onError: (error: any) => {
                setIsSubmitting(false);
                toast({
                  title: "Error",
                  description: error?.message || "Failed to add mentor",
                  variant: "destructive"
                });
              }
            }
          );
        };
        reader.readAsDataURL(photoFile);
      } catch (error) {
        setIsSubmitting(false);
        toast({
          title: "Error",
          description: "Failed to process image",
          variant: "destructive"
        });
      }
    } else if (data.photoUrl) {
      setIsSubmitting(true);
      create(data, { 
        onSuccess: () => { 
          reset(); 
          toast({ title: "Added Mentor" }); 
          setIsSubmitting(false);
        },
        onError: (error: any) => {
          setIsSubmitting(false);
          toast({
            title: "Error",
            description: error?.message || "Failed to add mentor",
            variant: "destructive"
          });
        }
      });
    } else {
      toast({
        title: "Error",
        description: "Please upload a photo or provide a URL",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <Card>
        <CardHeader><CardTitle>Add Mentor</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name", { required: true })} placeholder="Name" disabled={isSubmitting} />
            <Input {...register("bio", { required: true })} placeholder="Bio" disabled={isSubmitting} />
            <div className="space-y-2">
              <label className="text-sm font-medium">Photo (Upload or URL)</label>
              {photoPreview && (
                <div className="relative w-full h-32 rounded-lg overflow-hidden bg-muted mb-2">
                  <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => { setPhotoFile(null); setPhotoPreview(null); }}
                    className="absolute top-1 right-1 bg-destructive text-white p-1 rounded text-xs"
                    disabled={isSubmitting}
                  >
                    ✕
                  </button>
                </div>
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                placeholder="Upload photo (max 2MB)"
                disabled={isSubmitting}
              />
              <p className="text-xs text-muted-foreground">or</p>
              <Input {...register("photoUrl")} placeholder="Photo URL" disabled={isSubmitting} />
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add"}
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {mentors?.map(m => (
          <Card key={m.id} className="flex flex-row overflow-hidden">
            <img src={m.photoUrl} className="w-24 object-cover" alt="" />
            <div className="p-4 flex-1">
              <div className="flex justify-between">
                <h3 className="font-bold">{m.name}</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => del(m.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{m.bio}</p>
              <div className="flex items-center gap-1 mt-2 text-xs font-bold text-yellow-600">
                <Star className="w-3 h-3 fill-current" /> {Number(m.ratingAvg).toFixed(1)}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PartnersManager() {
  const { data: partners } = usePartners();
  const { mutate: create } = useCreatePartner();
  const { mutate: del } = useDeletePartner();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: any) => {
    if (logoFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        create(
          { ...data, logoUrl: reader.result as string },
          {
            onSuccess: () => {
              reset();
              setLogoFile(null);
              setLogoPreview(null);
              toast({ title: "Added Partner" });
            }
          }
        );
      };
      reader.readAsDataURL(logoFile);
    } else {
      create(data, { onSuccess: () => { reset(); toast({ title: "Added Partner" }); } });
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Add Partner</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name", { required: true })} placeholder="Partner Name" />
            <div className="space-y-2">
              <label className="text-sm font-medium">Logo (Upload or URL)</label>
              {logoPreview && (
                <div className="relative w-full h-20 rounded-lg overflow-hidden bg-muted mb-2 flex items-center justify-center">
                  <img src={logoPreview} alt="Preview" className="h-full object-contain" />
                  <button
                    type="button"
                    onClick={() => { setLogoFile(null); setLogoPreview(null); }}
                    className="absolute top-1 right-1 bg-destructive text-white p-1 rounded text-xs"
                  >
                    ✕
                  </button>
                </div>
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                placeholder="Upload logo"
              />
              <p className="text-xs text-muted-foreground">or</p>
              <Input {...register("logoUrl")} placeholder="Logo URL" />
            </div>
            <Button type="submit">Add</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6 space-y-2">
          {partners?.map(p => (
            <div key={p.id} className="flex items-center gap-4 border p-2 rounded">
              <img src={p.logoUrl} className="w-10 h-10 object-contain bg-white rounded p-1" alt="" />
              <div className="flex-1 font-medium">{p.name}</div>
              <Button variant="ghost" size="icon" onClick={() => del(p.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function BranchesManager() {
  const { data: branches } = useBranches();
  const { mutate: create } = useCreateBranch();
  const { mutate: del } = useDeleteBranch();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    create({ ...data, latitude: parseFloat(data.latitude), longitude: parseFloat(data.longitude) }, { 
      onSuccess: () => { reset(); toast({ title: "Added Branch" }); } 
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <Card>
        <CardHeader><CardTitle>Add Branch</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name", { required: true })} placeholder="Branch Name" />
            <div>
              <Input {...register("address", { required: true })} placeholder="Yandex Maps Link (https://yandex.uz/maps/...)" />
              <p className="text-xs text-muted-foreground mt-1">Enter the Yandex Maps link - users will open it when clicking the branch</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Input {...register("latitude", { required: true })} placeholder="Lat" type="number" step="any" />
              <Input {...register("longitude", { required: true })} placeholder="Lng" type="number" step="any" />
            </div>
            <Input {...register("adminInfo", { required: true })} placeholder="Admin Info" />
            <Button type="submit">Add</Button>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-4">
        {branches?.map(b => (
          <div key={b.id} className="border p-4 rounded-xl flex justify-between items-start">
            <div>
              <h3 className="font-bold">{b.name}</h3>
              <p className="text-sm text-muted-foreground">{b.address}</p>
              <p className="text-xs mt-1 font-mono">{b.latitude}, {b.longitude}</p>
              <p className="text-sm mt-2 text-primary">Admin: {b.adminInfo}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => del(b.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialsManager() {
  const { data: socials } = useSocials();
  const { mutate: create } = useCreateSocial();
  const { mutate: del } = useDeleteSocial();
  const { register, handleSubmit, reset, watch } = useForm({
    defaultValues: { type: "telegram" }
  });
  const { toast } = useToast();
  const selectedType = watch("type");

  const socialTypes = {
    telegram: { icon: "Send" },
    instagram: { icon: "Instagram" },
    youtube: { icon: "Youtube" },
    phone: { icon: "Phone" }
  };

  const onSubmit = (data: any) => {
    const typeConfig = socialTypes[data.type as keyof typeof socialTypes];
    
    create(
      {
        platform: data.type.charAt(0).toUpperCase() + data.type.slice(1),
        url: data.value, // Use exact value from user
        icon: typeConfig.icon,
        type: data.type
      },
      { 
        onSuccess: () => { 
          reset({ type: "telegram" }); 
          toast({ title: `${data.type} qo'shildi` }); 
        } 
      }
    );
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Ijtimoiy Tarmoq Qo'shish</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-sm font-medium block mb-2">Tarmoq Turini Tanlang</label>
              <select 
                {...register("type")} 
                className="w-full border border-input rounded-md p-2 bg-background"
              >
                <option value="telegram">📱 Telegram</option>
                <option value="instagram">📷 Instagram</option>
                <option value="youtube">🎥 YouTube</option>
                <option value="phone">☎️ Telefon Raqam</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium block mb-2">
                {selectedType === "phone" ? "Telefon Raqami yoki Tel: Link" : "Tolik URL"}
              </label>
              <Input 
                {...register("value", { required: true })} 
                placeholder={
                  selectedType === "phone" ? "+998901234567 yoki tel:+998901234567" :
                  selectedType === "telegram" ? "https://t.me/username" :
                  selectedType === "instagram" ? "https://instagram.com/username" :
                  "https://youtube.com/@channel"
                }
              />
            </div>
            
            <Button type="submit" className="w-full">Qo'shish</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Qo'shilgan Tarmoqlar</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {socials?.length === 0 ? (
            <p className="text-sm text-muted-foreground">Hali tarmoq qo'shilmagan</p>
          ) : (
            socials?.map(s => (
              <div key={s.id} className="flex items-center gap-3 border p-3 rounded-lg bg-muted/50">
                <div className="text-2xl">
                  {s.platform === "Telegram" ? "📱" :
                   s.platform === "Instagram" ? "📷" :
                   s.platform === "Youtube" ? "🎥" :
                   s.platform === "Phone" ? "☎️" : "🔗"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{s.platform}</div>
                  <div className="text-xs text-muted-foreground truncate">{s.url}</div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => del(s.id)}
                  className="hover:bg-destructive/20"
                >
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ContentManager() {
  const { data: about } = useContent("about_us");
  const { data: siteName } = useContent("site_name");
  const { data: siteLogo } = useContent("site_logo");
  const { data: heroHeading } = useContent("hero_heading");
  const { mutate } = useUpdateContent();
  const { register, handleSubmit, setValue } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    // Update hero_heading
    mutate({ key: "hero_heading", content: data.heroHeading }, {
      onSuccess: () => {
        // Update about_us
        mutate({ key: "about_us", content: data.about }, {
          onSuccess: () => {
            // Update site_name
            mutate({ key: "site_name", content: data.siteName }, {
              onSuccess: () => {
                // Update site_logo
                mutate({ key: "site_logo", content: data.siteLogo }, {
                  onSuccess: () => toast({ title: "All changes saved!" })
                });
              }
            });
          }
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Site Information</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Hero Heading (Main Title)</label>
              <Input 
                {...register("heroHeading", { required: true })} 
                placeholder="e.g., Tekhnologiya kelajagini o'zlashtiring" 
                defaultValue={heroHeading?.content || ""}
              />
              <p className="text-xs text-muted-foreground mt-1">This text appears before "Tech" in the main header</p>
            </div>
            <div>
              <label className="text-sm font-medium">Site Name</label>
              <Input 
                {...register("siteName", { required: true })} 
                placeholder="e.g., EDU.AI" 
                defaultValue={siteName?.content || "EDU.AI"}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Logo URL</label>
              <Input 
                {...register("siteLogo", { required: true })} 
                placeholder="https://example.com/logo.png" 
                defaultValue={siteLogo?.content || ""}
              />
            </div>
            <div>
              <label className="text-sm font-medium">About Us</label>
              <Textarea 
                {...register("about", { required: true })} 
                className="min-h-[200px] font-mono" 
                defaultValue={about?.content || ""} 
              />
            </div>
            <Button type="submit">Save All Changes</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function PasswordManager() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, reset, watch } = useForm({
    defaultValues: { oldPassword: "", newPassword: "", confirmPassword: "", newUsername: "" }
  });

  const newPassword = watch("newPassword");

  const onSubmit = async (data: any) => {
    setIsLoading(true);

    // Import functions
    const { getStoredAdminPassword, changeAdminPassword, changeAdminUsername, setAdminAuth, getAdminAuth } = await import("@/lib/auth-storage");
    const currentPassword = getStoredAdminPassword();
    
    // Validate old password
    if (data.oldPassword !== currentPassword) {
      toast({ title: t.passwordChangeFailed, variant: "destructive" });
      setIsLoading(false);
      return;
    }

    // Change password if new password provided
    if (data.newPassword) {
      if (data.newPassword !== data.confirmPassword) {
        toast({ title: "Passwords don't match", variant: "destructive" });
        setIsLoading(false);
        return;
      }
      if (!changeAdminPassword(data.oldPassword, data.newPassword)) {
        toast({ title: t.passwordChangeFailed, variant: "destructive" });
        setIsLoading(false);
        return;
      }
      toast({ title: t.passwordChanged });
    }

    // Change username if new username provided
    if (data.newUsername) {
      if (!changeAdminUsername(data.oldPassword, data.newUsername)) {
        toast({ title: t.usernameChangeFailed, variant: "destructive" });
        setIsLoading(false);
        return;
      }
      toast({ title: t.usernameChanged });
    }

    reset();
    setIsLoading(false);
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>{t.changePassword}</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.oldPassword}</label>
              <Input type="password" {...register("oldPassword", { required: true })} data-testid="input-old-password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.newPassword}</label>
              <Input type="password" {...register("newPassword")} data-testid="input-new-password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.confirmPassword}</label>
              <Input type="password" {...register("confirmPassword")} data-testid="input-confirm-password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.changeUsername}</label>
              <Input {...register("newUsername")} placeholder={t.newUsername} data-testid="input-new-username" />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full" data-testid="button-save-changes">
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {t.save}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
